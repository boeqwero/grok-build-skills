#!/usr/bin/env node
/**
 * grok-build-skills · static site audit
 *
 * Zero-dependency scanner for baseline quality failures (errors) and
 * AI-slop design signals (smells) in HTML, CSS, and component source.
 *
 * Usage:
 *   node scripts/audit-site.mjs [paths...] [options]
 *
 * Options:
 *   --json            machine-readable output
 *   --fail-on-error   exit 1 when errors are found
 *   --strict          exit 1 when errors OR smells are found
 *   --max-files <n>   cap the number of files scanned (default 500)
 *   --help            show this help
 *   --version         print version
 *
 * Smells are heuristics, not verdicts. A deliberate design choice is allowed
 * to trip them. See shared/anti-slop.md for the reasoning.
 */

import fs from 'node:fs';
import path from 'node:path';

const VERSION = '1.0.0';

const SKIP_DIRS = new Set([
  'node_modules', '.git', '.hg', '.svn', 'dist', 'build', 'out', '.next', '.nuxt',
  '.output', '.svelte-kit', '.astro', '.vercel', '.netlify', '.turbo', '.cache',
  'coverage', 'vendor', 'target', '.idea', '.vscode', 'storybook-static', 'public/build',
]);

const SCAN_EXT = new Set([
  '.html', '.htm', '.css', '.scss', '.sass', '.less', '.jsx', '.tsx', '.js', '.mjs',
  '.cjs', '.vue', '.svelte', '.astro', '.php', '.erb', '.liquid', '.njk', '.hbs', '.twig',
]);

const HTML_EXT = new Set([
  '.html', '.htm', '.php', '.erb', '.liquid', '.njk', '.hbs', '.twig', '.vue', '.svelte', '.astro',
  '.jsx', '.tsx',
]);

const MAX_FILE_BYTES = 1_500_000;

const SLOP_COPY = [
  [/\belevate (?:your|the)\b/gi, 'elevate your/the'],
  [/\bunlock (?:the )?(?:power|potential)\b/gi, 'unlock the power/potential'],
  [/\bseamless(?:ly)?\b/gi, 'seamless/seamlessly'],
  [/\ball[- ]in[- ]one\b/gi, 'all-in-one'],
  [/\btrusted by (?:teams|thousands|the world|companies|brands|millions|businesses)\b/gi, 'trusted by teams/thousands'],
  [/\bempower(?:ing|s|ed)?\b/gi, 'empower'],
  [/\brevolutioni[sz]e\b/gi, 'revolutionize'],
  [/\bcutting[- ]edge\b/gi, 'cutting-edge'],
  [/\bgame[- ]changer\b/gi, 'game-changer'],
  [/\bsupercharge\b/gi, 'supercharge'],
  [/\bnext[- ]level\b/gi, 'next-level'],
  [/\bbuilt for modern teams\b/gi, 'built for modern teams'],
  [/\bship faster\b/gi, 'ship faster'],
  [/\bin today'?s fast[- ]paced\b/gi, 'in today’s fast-paced world'],
  [/\bnot just .{0,35}? but\b/gi, 'not just X but Y'],
  [/\bmore than just\b/gi, 'more than just'],
  [/\bunleash\b/gi, 'unleash'],
  [/\beffortless(?:ly)?\b/gi, 'effortless'],
  [/\bstreamlin(?:e|ing|ed)\b/gi, 'streamline'],
  [/\bstate[- ]of[- ]the[- ]art\b/gi, 'state-of-the-art'],
  [/\bbest[- ]in[- ]class\b/gi, 'best-in-class'],
  [/\bworld[- ]class\b/gi, 'world-class'],
  [/\bat the forefront\b/gi, 'at the forefront'],
  [/\ba testament to\b/gi, 'a testament to'],
  [/\btransformative\b/gi, 'transformative'],
  [/\binnovative\b/gi, 'innovative'],
  [/\brobust\b/gi, 'robust'],
  [/\bdelve\b/gi, 'delve'],
  [/\bharness\b/gi, 'harness'],
];

const PLACEHOLDER_COPY = [
  [/\byour (?:headline|tagline|title|subtitle) here\b/gi, 'your headline here'],
  [/\badd a compelling\b/gi, 'add a compelling…'],
  [/\binsert (?:your|a) \w+/gi, 'insert your …'],
  [/\bcoming soon\b/gi, 'coming soon'],
  [/\bTBD\b/g, 'TBD'],
];

const GENERIC_NAMES = /\b(Acme|Globex|Initech|Nexus|Lumina|Aurora Labs|Vertex Labs|Nimbus|Zenith|Synergy|Aether|Lumen)\b/gi;
const PLACEHOLDER_IMAGE = /(?:placehold\.(?:co|it)|via\.placeholder\.com|picsum\.photos|source\.unsplash\.com|unsplash\.it\/|loremflickr|dummyimage\.com)/i;

const AI_FONTS = /\b(Inter|Poppins|Montserrat|Space Grotesk|DM Sans|Plus Jakarta Sans|Manrope|Sora|Outfit|Nunito|Raleway|Urbanist|Quicksand)\b/;

const HELP = `grok-build-skills static audit v${VERSION}

Usage:
  node scripts/audit-site.mjs [paths...] [options]

Arguments:
  paths             Files or directories to scan (default: current directory)

Options:
  --json            Print JSON instead of text
  --fail-on-error   Exit 1 if any error-level finding exists (default: exit 0)
  --strict          Exit 1 if any error or smell exists
  --max-files <n>   Maximum files to scan (default: 500)
  --help            Show this help
  --version         Print version

Exit codes: 0 = completed, 1 = threshold failed, 2 = usage or IO error.
`;

function parseArgs(argv) {
  const opts = { paths: [], json: false, failOnError: false, strict: false, maxFiles: 500 };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--json') opts.json = true;
    else if (arg === '--fail-on-error') opts.failOnError = true;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg === '--version' || arg === '-v') opts.version = true;
    else if (arg === '--max-files') {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n < 1) throw new Error('--max-files needs a positive number');
      opts.maxFiles = Math.floor(n);
    } else if (arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    else opts.paths.push(arg);
  }
  if (opts.paths.length === 0) opts.paths.push('.');
  return opts;
}

function collectFiles(inputs, maxFiles) {
  const files = [];
  const errors = [];
  const seen = new Set();
  let truncated = false;

  function walk(target) {
    if (files.length >= maxFiles) { truncated = true; return; }
    let stat;
    try { stat = fs.statSync(target); } catch (err) { errors.push(`Cannot read ${target}: ${err.code || err.message}`); return; }
    if (stat.isDirectory()) {
      let entries;
      try { entries = fs.readdirSync(target, { withFileTypes: true }); } catch (err) { errors.push(`Cannot list ${target}: ${err.code || err.message}`); return; }
      entries.sort((a, b) => a.name.localeCompare(b.name));
      for (const entry of entries) {
        if (files.length >= maxFiles) { truncated = true; break; }
        if (entry.isDirectory()) {
          if (!SKIP_DIRS.has(entry.name)) walk(path.join(target, entry.name));
        } else if (entry.isFile() || entry.isSymbolicLink()) {
          addFile(path.join(target, entry.name));
        }
      }
    } else {
      addFile(target);
    }
  }

  function addFile(file) {
    const ext = path.extname(file).toLowerCase();
    if (!SCAN_EXT.has(ext) || file.endsWith('.min.js') || file.endsWith('.min.css') || file.endsWith('.d.ts')) return;
    if (files.length >= maxFiles) { truncated = true; return; }
    let real;
    try { real = fs.realpathSync(file); } catch { return; }
    if (seen.has(real)) return;
    seen.add(real);
    files.push(file);
  }

  for (const input of inputs) walk(input);
  return { files, errors, truncated };
}

function makeLineIndex(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 10) starts.push(i + 1);
  return (index) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= index) lo = mid; else hi = mid - 1;
    }
    return lo + 1;
  };
}

function clip(str, max = 110) {
  const s = String(str).replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function lineSnippet(text, index, length = 140) {
  const start = Math.max(0, index - 30);
  return clip(text.slice(start, start + length));
}

function scanFile(file, cwd) {
  const findings = [];
  const rel = path.relative(cwd, file) || file;
  const raw = fs.readFileSync(file, 'utf8');
  const text = raw.replace(/\r\n?/g, '\n');
  if (text.length > MAX_FILE_BYTES) return { findings, skipped: 'too large' };
  const ext = path.extname(file).toLowerCase();
  const lineAt = makeLineIndex(text);
  const lines = text.split('\n');
  const isHtmlDoc = /<html[\s>]/i.test(text) && (ext === '.html' || ext === '.htm' || /^\s*<!doctype html>/i.test(text));
  const isMarkup = HTML_EXT.has(ext) || isHtmlDoc;
  const perRule = new Map();

  function add(severity, rule, line, message, excerpt = '') {
    const key = `${rule}`;
    const count = perRule.get(key) || 0;
    if (count >= 8) return;
    perRule.set(key, count + 1);
    findings.push({ severity, rule, file: rel, line, message, excerpt });
  }
  function addAt(severity, rule, index, message, length = 100) {
    add(severity, rule, lineAt(index), message, lineSnippet(text, index, length));
  }
  function each(re, severity, rule, message, { group = 0, filter } = {}) {
    const rx = new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`);
    let m;
    while ((m = rx.exec(text)) !== null) {
      if (m[0].length === 0) { rx.lastIndex++; continue; }
      if (filter && !filter(m, text)) continue;
      const msg = typeof message === 'function' ? message(m) : message;
      addAt(severity, rule, m.index, msg, Math.min(160, m[0].length + 40));
    }
  }

  // ---------------------------------------------------------------- page-level
  if (isHtmlDoc) {
    if (!/^\s*<!doctype html>/i.test(text)) add('error', 'doctype', 1, 'Missing <!DOCTYPE html> — add it as the first line.');
    const htmlTag = text.match(/<html\b[^>]*>/i);
    if (htmlTag && !/\blang\s*=\s*["'][^"']+["']/i.test(htmlTag[0])) {
      add('error', 'html-lang', lineAt(htmlTag.index), '<html> has no lang attribute — screen readers need the page language.', clip(htmlTag[0]));
    }
    const title = text.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    if (!title || !title[1].trim()) add('error', 'title', 2, 'Missing or empty <title> element.');
    else if (title[1].trim().length > 70) add('smell', 'title-length', lineAt(title.index), `Title is ${title[1].trim().length} characters — keep it under ~60 for search results.`, clip(title[0]));

    const metas = [...text.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
    const metaByName = (name) => metas.find((tag) => new RegExp(`\\bname\\s*=\\s*["']${name}["']`, 'i').test(tag));
    const metaByProp = (prop) => metas.find((tag) => new RegExp(`\\bproperty\\s*=\\s*["']${prop}["']`, 'i').test(tag));
    const desc = metaByName('description');
    if (!desc || !/\bcontent\s*=\s*["'][^"']{10,}["']/i.test(desc)) add('error', 'meta-description', 2, 'Missing meta description — add a specific 120–155 character summary.');
    const viewport = metaByName('viewport');
    if (!viewport) add('error', 'viewport', 2, 'Missing viewport meta — add <meta name="viewport" content="width=device-width, initial-scale=1">.');
    else if (/\b(?:user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*(?:1(?:\.0+)?|0\.\d+))\b/i.test(viewport)) {
      const idx = text.indexOf(viewport);
      addAt('error', 'viewport-zoom-blocked', idx, 'Viewport blocks zoom (user-scalable=no or maximum-scale≤1) — fails WCAG 1.4.4.', 160);
    }
    if (!metaByProp('og:title') && !metaByProp('og:image')) add('smell', 'social-meta', 2, 'No Open Graph tags — shared links will show a blank preview.');
    if (!/<link\b[^>]*\brel\s*=\s*["'][^"']*icon[^"']*["']/i.test(text)) add('smell', 'favicon', 2, 'No favicon link found.');

    const h1s = [...text.matchAll(/<h1\b/gi)];
    if (h1s.length === 0) add('error', 'h1', 2, 'No <h1> on the page — the main heading is missing.');
    if (h1s.length > 1) add('smell', 'multiple-h1', lineAt(h1s[1].index), `${h1s.length} <h1> elements found — keep one per page.`);
    if (!/<main\b/i.test(text)) add('smell', 'main-landmark', 2, 'No <main> landmark — add one around the primary content.');
    if (!/<a\b[^>]*href\s*=\s*["']#[^"']+["'][^>]*>[^<]{0,80}skip[^<]{0,80}<\/a>/i.test(text)) {
      add('smell', 'skip-link', 2, 'No skip link found — add a "Skip to content" link as the first focusable element.');
    }

    // Images
    for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
      const tag = m[0];
      if (!/\balt\s*=/i.test(tag)) addAt('error', 'img-alt', m.index, '<img> without an alt attribute — add meaningful alt text or alt="" if decorative.', 160);
      const hasDims = (/\bwidth\s*=/i.test(tag) && /\bheight\s*=/i.test(tag)) || /\baspect-ratio\s*:/i.test(tag) || /\bclass\s*=\s*["'][^"']*\baspect-/i.test(tag);
      if (!hasDims && !/\bwidth\s*=\s*["']1["']/i.test(tag)) addAt('smell', 'img-dimensions', m.index, '<img> has no width/height or aspect-ratio — reserve space to avoid layout shift.', 160);
    }

    // Forms
    const ids = new Set([...text.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]));
    for (const m of text.matchAll(/<(input|select|textarea)\b[^>]*>/gi)) {
      const tag = m[0];
      const type = (tag.match(/\btype\s*=\s*["']([^"']+)["']/i) || [])[1]?.toLowerCase();
      if (m[1].toLowerCase() === 'input' && ['hidden', 'submit', 'button', 'reset', 'image'].includes(type)) continue;
      const hasAria = /\b(?:aria-label|aria-labelledby|title)\s*=\s*["'][^"']+["']/i.test(tag);
      const id = (tag.match(/\bid\s*=\s*["']([^"']+)["']/i) || [])[1];
      const hasLabel = id && new RegExp(`<label\\b[^>]*\\bfor\\s*=\\s*["']${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i').test(text);
      if (!hasAria && !hasLabel) addAt('error', 'form-label', m.index, `Form control has no programmatic label — associate a <label for> or aria-label.`, 140);
    }

    // Links and media
    for (const m of text.matchAll(/<a\b[^>]*>/gi)) {
      const tag = m[0];
      if (/\bhref\s*=\s*["'](?:#|javascript:void(?:\(0\))?;?|)["']/i.test(tag)) {
        addAt('error', 'dead-link', m.index, 'Dead link (href="#" or empty) — point it at a real destination or use a <button>.', 160);
      }
      if (/\btarget\s*=\s*["']_blank["']/i.test(tag) && !/\brel\s*=\s*["'][^"']*(?:noopener|noreferrer)/i.test(tag)) {
        addAt('smell', 'blank-rel', m.index, 'target="_blank" without rel="noopener noreferrer".', 160);
      }
    }
    each(/\son(?:click|load|error|mouseover|mouseout|focus|blur|submit)\s*=\s*["'][^"']*["']/i, 'smell', 'inline-handler', 'Inline event handler — move behavior into a script and bind listeners.');
    each(/<(?:video|audio)\b[^>]*\bautoplay\b[^>]*>/i, 'smell', 'autoplay-media', 'Autoplaying media — let the visitor start it or provide an obvious pause control.');

    // CTA repetition
    const ctaRe = />\s*(get started|learn more|sign up free|try it free|submit)\s*</gi;
    const ctas = [...text.matchAll(ctaRe)];
    if (ctas.length >= 3) addAt('smell', 'generic-cta', ctas[0].index, `${ctas.length} generic CTA labels (Get Started / Learn More) — name the action and outcome.`);

    // Sequential numbers and middle-dot meta strings in visible text
    const numericMarkers = [...text.matchAll(/>\s*0[1-9]\s*</g)];
    if (numericMarkers.length >= 3) addAt('smell', 'number-markers', numericMarkers[0].index, `${numericMarkers.length} numeric markers (01/02/03) — use only if the content is truly a sequence.`);
    const stripped = text.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ');
    const middleDots = [...stripped.matchAll(/[\p{L}\d)]\s*[·•]\s*[\p{L}\d(]/gu)];
    if (middleDots.length >= 2) add('smell', 'middle-dot-meta', 1, `${middleDots.length} middle-dot meta strings ("A · B · C") in copy — a common generated-page tell.`);

    const lorem = stripped.match(/\blorem ipsum\b/i);
    if (lorem) add('error', 'lorem', 1, 'Lorem ipsum found in visible page text.');
  }

  // ------------------------------------------------------------ markup-common
  if (isMarkup) {
    each(/<(?:h[1-6]|button|a|summary|li|span)\b[^>]*>(?:(?!<\/).){0,160}\p{Extended_Pictographic}/gu, 'smell', 'emoji-ui', 'Emoji used inside UI text — use one icon family or no icon.');
    each(/<(?:img|source)\b[^>]*\bsrc(?:set)?\s*=\s*["'][^"']*(?:placehold\.(?:co|it)|via\.placeholder\.com|picsum\.photos|source\.unsplash\.com|unsplash\.it\/|loremflickr|dummyimage\.com)[^"']*["']/gi, 'smell', 'placeholder-image', 'Placeholder image service in use — replace with real imagery or a designed fallback.');
  }

  // ------------------------------------------------------------------ fonts
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!/(font|family|googleapis|typeface)/i.test(line)) continue;
    const m = line.match(AI_FONTS);
    if (m) add('smell', 'default-ai-font', i + 1, `Default-looking typeface "${m[1]}" — confirm it is a deliberate choice for this brief.`, clip(line));
  }

  // --------------------------------------------------------------- gradients
  each(
    /(?:linear|radial|conic)-gradient\([^;\n]{0,220}?(?:#(?:6366f1|818cf8|4f46e5|4338ca|8b5cf6|a855f7|7c3aed|6d28d9|c084fc|9333ea|d946ef)|(?:indigo|violet|purple|fuchsia)(?:-\d{2,3})?\b)/gi,
    'smell', 'purple-blue-gradient', 'Purple/indigo gradient — the default AI-startup palette. Use only if it comes from the brief.'
  );
  each(
    /\bbg-gradient-to-[a-z]+\s+[^"'`]{0,90}?(?:from|via|to)-(?:indigo|purple|violet|fuchsia)-\d{2,3}\b/gi,
    'smell', 'purple-blue-gradient', 'Tailwind purple/indigo gradient — confirm it is a brief-specific choice.'
  );
  each(/(?:-webkit-)?background-clip\s*:\s*text\b|\bbg-clip-text\b/gi, 'smell', 'gradient-text', 'Gradient text — a common generated-page tell; prefer a solid ink color.');
  each(/backdrop-filter\s*:\s*[^;\n}]*(?:blur|saturate)|backdrop-blur(?:-(?:sm|md|lg|xl|2xl|3xl))?\b/gi, 'smell', 'glass', 'Glassmorphism (backdrop blur) — make sure it serves legibility or the concept.');
  each(/filter\s*:\s*blur\(\s*(?:[2-9]\d|\d{3,})px\s*\)|blur-(?:2xl|3xl)\b/gi, 'smell', 'blur-blob', 'Large blur — likely a decorative glow blob; confirm it is not generic filler.');
  each(/\bfrom-(?:indigo|purple|violet|fuchsia)-\d{2,3}\b/gi, 'smell', 'purple-blue-gradient', 'Tailwind purple/indigo gradient stop — confirm intent.');

  // -------------------------------------------------------------- typography
  each(
    /text-transform\s*:\s*uppercase(?:(?!\}).){0,180}?letter-spacing\s*:\s*(?:0?\.(?:0[89]|[1-9]\d?)|[1-9](?:\.\d+)?)(?:em|rem)?/gs,
    'smell', 'eyebrow-caps', 'Tracked uppercase label — the ubiquitous "eyebrow". Keep only if it encodes real structure or brand voice.'
  );
  each(
    /letter-spacing\s*:\s*(?:0?\.(?:0[89]|[1-9]\d?)|[1-9](?:\.\d+)?)(?:em|rem)?(?:(?!\}).){0,180}?text-transform\s*:\s*uppercase/gs,
    'smell', 'eyebrow-caps', 'Tracked uppercase label — keep only if it encodes real structure or brand voice.'
  );
  each(/\buppercase\b[^"'`<>\n]{0,70}\btracking-(?:wide|wider|widest|\[[^\]]+\])/gi, 'smell', 'eyebrow-caps', 'Tracked uppercase utility classes — avoid the default eyebrow treatment.');
  each(/\btracking-(?:wide|wider|widest|\[[^\]]+\])[^"'`<>\n]{0,70}\buppercase\b/gi, 'smell', 'eyebrow-caps', 'Tracked uppercase utility classes — avoid the default eyebrow treatment.');

  // ------------------------------------------------------------------- motion
  each(/@keyframes\s+[\w-]*(?:fade|slide)[\w-]*\s*\{[\s\S]{0,600}?translateY/gs, 'smell', 'fade-up', 'Fade/slide-up keyframes — entrance animation everywhere is a generated-page default. Use one purposeful moment at most.');
  each(/@keyframes\s+(?:reveal|appear|enter)[\w-]*\s*\{[\s\S]{0,600}?translateY/gs, 'smell', 'fade-up', 'Fade/slide-up keyframes — entrance animation everywhere is a generated-page default. Use one purposeful moment at most.');
  each(/\banimate-(?:fade|slide|float)(?:-[\w[\].]+)?\b|\bopacity-0\s+translate-y-/gi, 'smell', 'fade-up', 'Fade-up utility classes — confirm this entrance animation is purposeful and sparse.');

  // ------------------------------------------------------------------- layout
  each(/\bh-screen\b/gi, 'smell', 'h-screen', 'h-screen — use min-height: 100svh / 100dvh so mobile browser chrome does not clip content.');
  const rounded = [...text.matchAll(/\brounded-(?:xl|2xl|3xl)\b/gi)];
  if (rounded.length >= 6) addAt('smell', 'uniform-radius', rounded[0].index, `${rounded.length} large rounded utilities in one file — uniform big radii on everything is a card-soup tell.`);
  const cssRounded = [...text.matchAll(/border-radius\s*:\s*(?:1[4-9]px|2\dpx|1\.[2-9]\d?rem|2rem)\b/gi)];
  if (cssRounded.length >= 6) addAt('smell', 'uniform-radius', cssRounded[0].index, `${cssRounded.length} large border-radius values in one file — vary radii by hierarchy or remove cards.`);

  // ---------------------------------------------------------------- focus/a11y
  each(/outline\s*:\s*(?:none|0)\b/gi, 'smell', 'outline-removed', 'outline removed — verify a visible :focus-visible style replaces it.');
  each(/\bfocus:outline-none\b(?![\s"'`]{0,30}focus-visible:)/gi, 'smell', 'outline-removed', 'focus:outline-none without a focus-visible replacement.');

  // --------------------------------------------------------------------- copy
  for (const [re, label] of SLOP_COPY) {
    each(re, 'smell', 'slop-copy', (m) => `Filler phrase "${clip(m[0], 48)}" (${label}) — replace with a specific, verifiable claim.`);
  }
  for (const [re, label] of PLACEHOLDER_COPY) {
    each(re, 'info', 'placeholder-copy', `Placeholder-like copy "${label}" — confirm it is intentional.`);
  }
  each(GENERIC_NAMES, 'info', 'generic-name', (m) => `Generic name "${m[1]}" — replace with the real or a specific fictional name.`);
  each(/\bTODO\b|\bFIXME\b/g, 'info', 'todo-marker', 'TODO/FIXME marker in source — resolve before shipping.');

  return { findings, skipped: null };
}

function summarize(findings) {
  const counts = { error: 0, smell: 0, info: 0 };
  for (const f of findings) counts[f.severity] = (counts[f.severity] || 0) + 1;
  return counts;
}

function formatText(result) {
  const { findings, scanned, filesScanned, truncated, errors } = result;
  const counts = summarize(findings);
  const out = [];
  out.push(`grok-build-skills static audit v${VERSION}`);
  out.push(`Scanned ${filesScanned} file${filesScanned === 1 ? '' : 's'}${truncated ? ' (file cap reached)' : ''}`);
  if (errors.length) { out.push(''); out.push('IO errors:'); for (const e of errors) out.push(`  ! ${e}`); }

  const sections = [
    ['error', `ERRORS — fix before shipping (${counts.error})`],
    ['smell', `SMELLS — review intent (${counts.smell})`],
    ['info', `INFO (${counts.info})`],
  ];
  for (const [sev, heading] of sections) {
    const list = findings.filter((f) => f.severity === sev);
    if (!list.length) continue;
    out.push('');
    out.push(heading);
    const sorted = [...list].sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
    for (const f of sorted) {
      out.push(`  ${f.file}:${f.line}  [${f.rule}]  ${f.message}`);
      if (f.excerpt) out.push(`      ${f.excerpt}`);
    }
  }
  out.push('');
  const filesFlagged = new Set(findings.map((f) => f.file)).size;
  if (findings.length === 0) {
    out.push('Clean: no errors or smell signals found.');
    out.push('This scanner is a first pass — rendered visual review, keyboard testing, and manual accessibility checks still apply.');
  } else {
    out.push(`Summary: ${counts.error} error${counts.error === 1 ? '' : 's'}, ${counts.smell} smell${counts.smell === 1 ? '' : 's'}, ${counts.info} info across ${filesFlagged} file${filesFlagged === 1 ? '' : 's'}.`);
    out.push('Design signals are heuristics, not verdicts. See shared/anti-slop.md.');
  }
  return out.join('\n');
}

function main() {
  let opts;
  try { opts = parseArgs(process.argv.slice(2)); } catch (err) {
    console.error(`audit-site: ${err.message}\n\n${HELP}`);
    process.exit(2);
  }
  if (opts.help) { process.stdout.write(HELP); return; }
  if (opts.version) { process.stdout.write(`${VERSION}\n`); return; }

  const cwd = process.cwd();
  const { files, errors, truncated } = collectFiles(opts.paths, opts.maxFiles);
  const findings = [];
  let filesScanned = 0;
  for (const file of files) {
    try {
      const res = scanFile(file, cwd);
      if (res.skipped) continue;
      filesScanned++;
      findings.push(...res.findings);
    } catch (err) {
      errors.push(`Failed to scan ${file}: ${err.message}`);
    }
  }
  const counts = summarize(findings);
  const result = {
    tool: 'grok-build-skills/audit-site',
    version: VERSION,
    cwd,
    filesScanned,
    truncated,
    counts,
    findings,
    errors,
  };

  if (opts.json) process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  else process.stdout.write(`${formatText(result)}\n`);

  if (errors.length && filesScanned === 0) process.exit(2);
  if (opts.strict && (counts.error > 0 || counts.smell > 0)) process.exit(1);
  if (opts.failOnError && counts.error > 0) process.exit(1);
}

main();
