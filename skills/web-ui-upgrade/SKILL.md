---
name: web-ui-upgrade
description: Audit and upgrade an existing website or web UI with evidence — fix accessibility, performance, responsive, and design problems, remove generic "AI slop" patterns, and modernize the frontend without breaking what works. Use when the user asks to redesign, refresh, modernize, improve, fix, audit, or upgrade an existing site, page, or frontend, or runs /web-ui-upgrade.
when-to-use: redesign or refresh an existing website; make my site look better; modernize legacy frontend; fix UI/UX; audit accessibility or Lighthouse scores; improve conversion; "this looks AI-generated"; migrate to modern CSS; before/after upgrade.
argument-hint: <target URL, directory, or scope>
license: MIT
metadata:
  author: grok-build-skills
  version: "1.0.0"
  short-description: "Audit and upgrade existing sites without slop or regressions"
---

# Web UI Upgrade

You are auditing and upgrading a working site. The goal is a measurably better version of **this** site — more usable, accessible, fast, and distinctive — not a different template. Diagnose with evidence, preserve what has equity, fix in batches, and verify before/after.

**Bundle paths:** links below are relative to the directory holding this `SKILL.md`. Shared assets live two levels up (`../../`):
[anti-slop field guide](../../shared/anti-slop.md) ·
[quality floor](../../shared/quality-floor.md) ·
[browser baseline](../../shared/browser-baseline.md) ·
[audit template](../../templates/UPGRADE-AUDIT.md) ·
[report template](../../templates/UPGRADE-REPORT.md) ·
[static audit script](../../scripts/audit-site.mjs)

## Non-negotiables

1. **Evidence first.** No finding without a file:line, URL, screenshot, metric, or reproducible check. "Feels dated" is not a finding until you name what is generic and why.
2. **Preserve before replacing.** Protect brand equity, real content, URLs/SEO, analytics events, and working features. Never silently delete a feature or change copy's meaning.
3. **Measure before and after.** Record baseline numbers first; re-run the same checks after. If a tool is unavailable, say so instead of inventing numbers.
4. **Don't trade one template for another.** A restyle must produce a direction specific to this subject (see [../../shared/anti-slop.md](../../shared/anti-slop.md)), not "new gradient, same card soup".
5. **Work in batches that can be verified and reverted.** No big-bang rewrite unless the user explicitly chooses a rebuild.

---

## Process

### Step 0 — Safety and inventory

1. Check the repo state (`git status`, branch, recent commits). Create a working branch or note that the directory is not under version control. Do not overwrite uncommitted user work.
2. Identify the stack, package manager, scripts, routes/pages, styling approach, component library, tests, and build output. Read any existing `DESIGN.md`, style guide, or brand assets.
3. Get the site running locally. If it cannot run, diagnose the blocker first; do static audit only as a fallback and state that runtime checks were not performed.
4. Inventory before touching anything:
   - Pages/routes and their purpose; primary flows and conversions
   - Existing brand elements (logo, colors, typefaces, voice, illustrations)
   - Real content sources and assets
   - Analytics events, form endpoints, integrations, third-party embeds
   - URLs that must not change
5. Capture **baseline** evidence while the site is unchanged:
   - Screenshots at 375px, 768px, 1440px (full page and first viewport). If no browser tool is available, note it and use static inspection.
   - Lighthouse reports (mobile and desktop) for key pages, or at least Performance/Accessibility/Best Practices/SEO scores.
   - Console errors, failed requests, page weight/request count if a browser tool is available.
   - Keyboard-only pass notes and 320px/200% zoom notes.
6. Copy [templates/UPGRADE-AUDIT.md](../../templates/UPGRADE-AUDIT.md) into the project and fill the snapshot and baseline sections.

If the user has only given a URL and you have a browser tool, audit the live site read-only before changing code. If the site is not in the workspace, ask for the repo or work on a local copy.

### Step 1 — Audit with the rubric

Read [references/audit-rubric.md](references/audit-rubric.md) before scoring.

1. **Static scan:** `node ../../scripts/audit-site.mjs <project-dir>` from the bundle root. Triage errors as likely P0/P1; review smells manually.
2. **Rendered checks:** screenshots at the widths above, keyboard walkthrough, 200% zoom, reduced motion, 320px viewport, form validation paths, empty/loading/error states, dark mode if present.
3. **Performance:** Lighthouse mobile on the key page, inspect LCP element, CLS sources, JS payload, render-blocking resources.
4. **Accessibility:** automated tool (Lighthouse/axe) if available plus manual keyboard and accessibility-tree checks — automated tools find only part of WCAG 2.2 AA.
5. **Content read-through:** does the hero answer what/who/why/next? Are claims verifiable? Is the copy generic? Is there a real CTA?
6. **Design direction review:** identify the slop families present (taxonomy in [anti-slop.md](../../shared/anti-slop.md)) and the strong parts worth preserving.
7. Score all 11 categories 0–4 and write findings as `P0/P1/P2` with evidence, impact, fix, and verification.

### Step 2 — Agree on mode and scope

Recommend one of four modes (definitions and decision tree in [references/redesign-playbook.md](references/redesign-playbook.md)):

| Mode | Use when | Typical scope |
|---|---|---|
| **Refresh** | Structure and content are good; visual system and details are weak | Tokens, typography, color, spacing, states, images/metadata, targeted a11y/perf |
| **Restyle** | Content/IA mostly work; layout and components are generic or broken on mobile | New direction, section layouts, components, navigation, responsive rebuild |
| **Modernize** | Design is acceptable; platform is dated, slow, or hard to maintain | Performance rescue, modern CSS/JS with fallbacks, accessibility remediation, SEO/meta |
| **Rebuild** | IA, content, and code all work against the goal; incremental fixes cost more | New IA and frontend, content migration, redirects, phased rollout |

Modes combine in practice (e.g. Refresh + Modernize). Present the proposed batches, what will be preserved, and any decisions needing sign-off. If the user already authorized the work ("just fix it"), proceed with the lowest-risk plan that satisfies the request; do not stall on approval for routine fixes. Ask before anything destructive, brand-changing, or requiring a rebuild.

### Step 3 — Reset the direction (when visuals are in scope)

Skip only for pure performance/a11y/SEO jobs.

1. Write or update `DESIGN.md` using [templates/DESIGN.md](../../templates/DESIGN.md). Keep existing brand equity (logo, core color meaning, type if it is recognizable) unless the user asked for a rebrand.
2. Name the concept, visual anchor, palette roles, type, layout rhythm, and motion policy. Read [../web-ui-standard/references/art-direction.md](../web-ui-standard/references/art-direction.md) if the direction isn't clear.
3. Write the anti-brief: what the result must not look like, including the current generic patterns.
4. Critique the plan with the swap and screenshot tests before implementing.

### Step 4 — Implement in verified batches

Use [references/upgrade-recipes.md](references/upgrade-recipes.md) for the specific problem classes. Order batches so dependencies make sense:

1. **Batch 1 — Quick wins / P0 fixes:** broken links, dead controls, missing labels/alts, zoom-blocking viewport, contrast failures, console errors, wrong metadata, image dimensions, missing favicon, 320px overflow. Low risk, immediate benefit.
2. **Batch 2 — Foundation:** tokens (color roles, type scale, spacing), theme handling, base typography, focus styles, reset/base layer, accessibility semantics.
3. **Batch 3 — Direction and layout:** hero, section order/content, grid and rhythm, navigation/footer, component restyle, real imagery, copy rewrite for generic sections.
4. **Batch 4 — Modernize and performance:** LCP/INP/CLS fixes, images/fonts/JS, modern CSS/JS with fallbacks (read [../web-ui-modern/SKILL.md](../web-ui-modern/SKILL.md) and [../../shared/browser-baseline.md](../../shared/browser-baseline.md) if installed/available), SEO/meta, motion.
5. **Batch 5 — Polish:** states, microcopy, empty/error/404 pages, dark mode details, print if relevant.

After each batch:

- Run tests, typecheck, build (if they exist).
- Check the touched pages at 375/1440px; keyboard-check changed interactions.
- Run `node ../../scripts/audit-site.mjs <project-dir>` and compare error/smell counts.
- Keep a short log of what changed and why for the report.

**Change rules**

- Follow the existing framework/component conventions. Don't introduce a new state library, CSS framework, or icon pack unless the plan justifies it and the user agrees.
- Prefer editing tokens and shared primitives over patching individual selectors; fix the class of problem, not one instance.
- Keep old CSS classes/URLs working until references are migrated; remove dead code only after searching usages.
- Never replace working native controls with custom JS recreations; move the other way where possible.
- Don't add tracking or heavy dependencies without explicit need.

### Step 5 — Migration and regression safety

For any change touching URLs, analytics, forms, auth, or dependencies, follow [references/migration-safety.md](references/migration-safety.md):

- URLs preserved or 301-redirected; canonicals/sitemap updated; internal links fixed.
- Analytics events still fire (or dual-tracked during transition); form endpoints tested end-to-end.
- Dependency upgrades done one at a time with lockfile and tests.
- Feature flags/preview deploy/rollback path noted.

### Step 6 — Verify and report

1. Re-run the same baseline measurements on the final build (same tool, same device profile, same pages). Re-capture screenshots at the same widths.
2. Re-run `node ../../scripts/audit-site.mjs <project-dir>`.
3. Fill [templates/UPGRADE-REPORT.md](../../templates/UPGRADE-REPORT.md): before/after table, changes by batch, files, verification performed, remaining issues, rollback.
4. State honestly what could not be verified (e.g. no browser tool, no field data, no screen reader available).
5. Summarize for the user in a few lines: what was wrong, what changed, measured result, what's left.

---

## Reference routing

| File | Read when |
|---|---|
| [references/audit-rubric.md](references/audit-rubric.md) | Step 1 — scoring, severity definitions, commands and manual checks, evidence rules. |
| [references/redesign-playbook.md](references/redesign-playbook.md) | Step 2–3 — choosing the mode, preserving equity, direction reset, section-by-section restyle, common site types. |
| [references/upgrade-recipes.md](references/upgrade-recipes.md) | Step 4 — concrete detect/fix/verify recipes for typography, color, layout, hero, nav, forms, states, a11y, perf, SEO, content, CSS cleanup. |
| [references/migration-safety.md](references/migration-safety.md) | Step 5 — URL/SEO moves, analytics, dependency/framework upgrades, CSS refactors, rollback. |
| [../../shared/anti-slop.md](../../shared/anti-slop.md) | Design-direction audit and every restyle decision. |
| [../../shared/quality-floor.md](../../shared/quality-floor.md) | Target thresholds and definition of done. |
| [../../shared/browser-baseline.md](../../shared/browser-baseline.md) | Any modernization that adopts recent CSS/JS features. |
| [../../templates/UPGRADE-AUDIT.md](../../templates/UPGRADE-AUDIT.md) | Step 0–1 — record snapshot, baseline, scorecard, findings. |
| [../../templates/UPGRADE-REPORT.md](../../templates/UPGRADE-REPORT.md) | Step 6 — before/after handoff. |
| [../web-ui-standard/SKILL.md](../web-ui-standard/SKILL.md) | When a restyle needs the full from-scratch build standard; when quality-floor details are needed. |
| [../web-ui-modern/SKILL.md](../web-ui-modern/SKILL.md) | When modernizing with current CSS/JS platform features and fallbacks. |

## When not to use this skill

- Building a brand-new site with no existing code → use `web-ui-standard`.
- A pure feature-development task that isn't about UI quality → normal engineering workflow; apply the quality floor where relevant.
- A full product redesign that changes business positioning → the user needs product/strategy decisions first; audit and propose, don't invent a new business.
