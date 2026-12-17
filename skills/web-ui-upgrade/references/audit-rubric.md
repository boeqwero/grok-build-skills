# Audit rubric

A consistent way to judge an existing site, gather evidence, and turn it into a prioritized upgrade plan. Score the site as it is today, not the site you would have designed.

---

## 1. Evidence rules

Every finding needs at least one of:

- A `file:line` reference in the source
- A URL + selector or element description
- A screenshot or recording at a named viewport
- A measured value with tool, page, and profile (e.g. "Lighthouse mobile, `/pricing`, 2026-12-17: LCP 4.6s, LCP element `img.hero`")
- A reproducible check ("Tab from the header: focus jumps to the footer after the third link")

Rules:

- Separate **observed** from **inferred**. If you didn't run it or read it, say so.
- One finding per problem. Group repeated instances of the same root cause under one finding with the list of occurrences.
- No "looks dated" without naming the concrete pattern and its replacement.
- Automated tool failures are leads; verify the real user impact before calling them P0/P1.

---

## 2. Severity

| Severity | Definition | Examples |
|---|---|---|
| **P0** | Blocks use, access, trust, or launch; security/privacy risk | Core flow unusable on mobile; keyboard trap; form cannot be submitted; missing labels on all inputs; `user-scalable=no`; lorem ipsum or placeholder images on a live page; exposed secrets; 8s+ LCP on the main landing page; console-breaking JS error |
| **P1** | Clearly hurts comprehension, conversion, accessibility, or quality; visible to most users | No visible focus; contrast failures on body text; no mobile navigation; dead primary CTA; generic hero copy; missing page title/description; 3–4s LCP; CLS from hero images; stacked identical card sections; hero text unreadable over image |
| **P2** | Polish, consistency, and maintainability | Inconsistent radii or spacing; hover state missing on secondary controls; suboptimal image format on below-fold media; duplicate CSS; minor copy tightening; unused dependencies |

Priority is impact × reach ÷ effort. A P1 on the main conversion path outranks a P1 on a legal page. P0s always come first.

---

## 3. Scorecard categories (0–4)

Use half-points only if genuinely between anchors. Record the strongest evidence for each score.

| Score | Meaning |
|---|---|
| **0** | Absent or actively broken |
| **1** | Present but weak; many failures |
| **2** | Adequate; works for basic cases with clear gaps |
| **3** | Good; solid craft with a few fixable gaps |
| **4** | Excellent; specific, polished, accessible, performant |

### 1. Content and trust

- 4: Hero answers what/who/why/next in five seconds; claims are specific and verifiable; real artifacts, names, prices, dates; copy has a human voice; no filler; every page has a clear action; no placeholder content.
- 0: Generic placeholder copy, lorem ipsum, fake logos/testimonials, no clear offer; or content is missing entirely.
- Check: read the hero aloud; swap test on copy; every CTA; every number's source; every image's authenticity.

### 2. Information architecture and flow

- 4: Navigation follows the user's mental model; sections ordered by the decision path; URLs descriptive; page titles unique; no orphan or duplicate pages; core flow reachable in few steps.
- 0: No coherent navigation; key pages unreachable; every page is one long undifferentiated scroll.
- Check: list routes; trace the primary conversion path; click every nav/footer link; check current-page indication, breadcrumbs, 404.

### 3. Visual direction and slop resistance

- 4: A clear, subject-specific concept with one visual anchor; coherent palette/type/layout derived from the brief; passes swap, screenshot, and one-accessory tests; no template tells.
- 2: Clean and functional but generic — could be any SaaS; template sections and default treatments present.
- 0: Default gradient/glass/card template with no relation to the subject; mixed styles; decorative noise that hurts use.
- Check: [anti-slop taxonomy](../../../shared/anti-slop.md); static audit smells; full-page screenshot review; anti-brief.

### 4. Typography

- 4: Deliberate families and roles; clear hierarchy; balanced headings; comfortable measure and line-height; consistent scale; good numerals/tabular data; fonts load cleanly with fallbacks.
- 2: One default family everywhere or inconsistent sizes; headings wrap poorly; line lengths too long; tiny uppercase labels; some hierarchy missing.
- 0: Unstyled or unreadable text; broken wrapping; more than 3 families with no roles; text over images without contrast.
- Check: heading outline; computed sizes/line-heights at 375 and 1440; line length; 200% zoom; font files/network.

### 5. Color and theming

- 4: Role-based palette from the subject; neutral tint coherent; contrast passes in all themes; accent restrained; states distinguishable; dark mode designed if present.
- 2: Default palette (indigo/purple or bootstrap blue) with poor semantic naming; some contrast failures; dark mode partial.
- 0: Unreadable contrast on core text or buttons; color alone conveys meaning; palette visually incoherent.
- Check: contrast calculations for body/muted/button/error/focus in each theme; grep for raw hex vs tokens; screenshot in light/dark/prefers-contrast.

### 6. Layout and responsiveness

- 4: Intentional grid and rhythm; layout carries hierarchy; no horizontal scroll at 320px; fluid type/spacing; components adapt via breakpoints/container queries; tables/code handle small screens; hero not clipped on mobile.
- 2: Works on desktop, cramped or awkward on mobile; uniform card grid; some overflow or awkward wrapping; no deliberate composition.
- 0: Broken on phones; horizontal scrolling; overlapping content; hidden key actions.
- Check: screenshots at 320/375/414/768/1024/1280/1440/1920; 200% zoom; landscape phone; check `h-screen`, fixed heights, tables, long strings.

### 7. Interaction and states

- 4: Every control works; hover/focus-visible/active/disabled/loading/empty/error/success designed; forms validate with helpful errors; dialogs/popovers behave natively; no dead links or fake controls.
- 2: Happy path works; some states missing (no loading/empty/error); minor dead links or hover-only actions.
- 0: Primary controls don't work; forms unusable; no feedback on actions.
- Check: click every button/link; submit forms empty/invalid/valid; open every overlay; keyboard; slow network; empty data.

### 8. Accessibility (WCAG 2.2 AA)

- 4: No automated violations; keyboard pass clean; focus visible and not obscured; contrast passes; zoom/reflow passes; landmarks/headings/labels correct; reduced-motion respected; screen-reader spot-check passes.
- 2: Automated checks mostly pass but keyboard/focus/labels/contrast gaps exist; some ARIA misuse.
- 0: Core flows keyboard-inaccessible; missing alt/labels; unreadable contrast; zoom blocked; focus removed.
- Check: Lighthouse/axe; keyboard-only; 200% zoom + 320 reflow; accessibility tree; `prefers-reduced-motion`, `forced-colors`; see [quality-floor](../../../shared/quality-floor.md).

### 9. Performance

- 4: Mobile Lighthouse Performance 90+ on representative pages; LCP ≤ 2.5s lab on throttled mobile; CLS ≤ 0.1; INP/TBT low; images/fonts/JS within budgets; no blocking third parties.
- 2: Performance 50–89; LCP 2.5–4s; some oversized images/fonts/JS; CLS noticeable.
- 0: Performance < 50; LCP > 4s; multi-MB hero images; client-rendered content with long blank screen; layout jumps.
- Check: Lighthouse mobile + desktop for 2–3 key templates; LCP element and discovery; CLS sources; transferred JS/CSS/images/fonts; third-party requests.

### 10. SEO and metadata

- 4: Unique titles/descriptions; correct headings; crawlable HTML; canonical; OG/Twitter image; sitemap/robots; structured data where relevant; clean URLs; no broken internal links.
- 2: Titles exist but generic/duplicated; description missing on some pages; no OG image; structured data absent.
- 0: No titles/descriptions, `noindex` accidentally, blocked crawl, content only client-rendered, or broken canonical strategy.
- Check: view source (not DOM only) for titles/meta/canonical/JSON-LD; `robots.txt`; `sitemap.xml`; status codes of key URLs; OG preview if possible.

### 11. Code, design system, and maintainability

- 4: Tokens in one place; small reusable primitives; flat specificity; no dead CSS; consistent formatting; dependencies current and minimal; build passes; tests where valuable.
- 2: Some duplication or inconsistent styling; ad-hoc classes; minor dead code; okay build.
- 0: Copy-pasted sections, conflicting overrides, unmaintainable CSS, broken build/typecheck, deprecated packages with vulnerabilities.
- Check: inspect CSS architecture and component reuse; `npm ls` / outdated / audit; grep for magic numbers, raw hex, duplicate section markup; run tests/build.

**Overall reading:** any 0 in Accessibility, Performance, or Content → P0/P1 work regardless of the average. A 3–4 in Visual direction with a 1 in Accessibility is a polished but unusable site; a 4 in Accessibility with a 1 in Visual direction is usable but forgettable. The upgrade plan addresses both.

---

## 4. Audit procedure and commands

Run what your environment supports; mark unavailable tools explicitly.

### Static

```bash
# From the grok-build-skills bundle root:
node scripts/audit-site.mjs <project-dir>

# Repo hygiene
git status --short
# package.json scripts, dependencies (read, don't blindly update)
# find routes/pages and CSS entry points
```

### Rendered (when a browser tool or local browser is available)

1. Start the dev server (or open the built HTML).
2. Capture full-page screenshots at 375, 768, 1440px; first viewport at 320 and 1920px.
3. Lighthouse:
   `npx lighthouse <url> --preset=desktop --view` and mobile default; or browser tool audit. Save reports under a temp/audit folder.
4. Console: log errors/warnings; network failures; large transfers.
5. Keyboard pass: Tab from load to end on the primary page and the primary form flow; note focus order, visibility, traps, hidden content.
6. Zoom/reflow: browser zoom 400% at 1280px; text size 200%; check no clipping/two-dimensional page scroll.
7. Preferences: emulate `prefers-reduced-motion: reduce`, dark scheme, `forced-colors: active` if available.
8. Interaction state pass: submit forms empty/invalid/valid; trigger loading; open menus/dialogs; resize while open; check empty lists.

### Content and direction

- Hero five-second test; copy read-aloud; list every claim and its evidence.
- Compare full-page screenshot to the anti-slop taxonomy; classify each tell.
- List what is genuinely good and should be preserved. Do not skip this — upgrades that erase a working brand signal are regressions.

---

## 5. Turning findings into a plan

1. Sort P0 → P1 → P2.
2. Group by root cause (e.g. "no design tokens" explains ten color/spacing findings).
3. Map each group to a batch (Quick wins, Foundation, Direction/Layout, Modernize/Performance, Polish).
4. For each batch state: findings covered, expected impact, risk, verification step, and whether user sign-off is needed.
5. Choose the mode(s) from [redesign-playbook.md](redesign-playbook.md).
6. Re-check: does the plan preserve the "what to preserve" list? If a batch would remove a preserved element, flag it for approval.

---

## 6. Before/after measurement sheet

Use the same pages, tool, and profile for both runs.

| Check | Command / tool | Baseline | Final |
|---|---|---|---|
| Static audit errors/smells | `node scripts/audit-site.mjs <project>` | | |
| Lighthouse mobile Perf/A11y/BP/SEO | Lighthouse or browser tool | | |
| Lighthouse desktop Perf/A11y/BP/SEO | Lighthouse or browser tool | | |
| Lab LCP / CLS / TBT | Lighthouse mobile | | |
| Initial JS transferred | DevTools network / build output | | |
| Largest image + total image weight | DevTools network | | |
| Console errors | DevTools console | | |
| Keyboard walkthrough | manual | | |
| Contrast failures | manual/axe | | |
| 320px overflow | manual | | |
| Dead controls/links | static + manual | | |
| `audit-site` after fixes | script | | |
