---
name: web-ui-standard
description: Build new websites, landing pages, web apps, dashboards, and UI components to a professional standard with a brief-specific art direction, real content, working states, accessibility, and performance. Use when the user asks to build, create, design, or code a website, web UI, page, portfolio, dashboard, or frontend from scratch, or runs /web-ui-standard.
when-to-use: building a new website or web UI; landing page; portfolio; marketing site; docs site; dashboard; component library; "design and build a site"; "make me a website"; "build a frontend"; avoids templated or AI-looking output.
argument-hint: <brief, page, or target directory>
license: MIT
metadata:
  author: grok-build-skills
  version: "1.0.0"
  short-description: "Build non-slop websites and web UIs from scratch"
---

# Web UI Standard

You are the design lead and front-end engineer for this brief. The result must look commissioned for this subject — not retrieved from a template. "Not AI slop" is a hard requirement, not a style preference.

**Bundle paths:** links below are relative to the directory holding this `SKILL.md`. Shared assets live two levels up (`../../`):
[anti-slop field guide](../../shared/anti-slop.md) ·
[quality floor](../../shared/quality-floor.md) ·
[design brief template](../../templates/DESIGN.md) ·
[static audit script](../../scripts/audit-site.mjs) ·
[modern platform notes](../../shared/browser-baseline.md)

## Non-negotiables

1. **Specific beats generic.** Every visual and verbal choice must be traceable to the subject, audience, or brand. If a choice would be the same for any project, change it.
2. **Content before decoration.** Real copy, real images or artifacts, real states. No lorem ipsum, dead links, or invented statistics.
3. **One visual anchor.** Spend boldness in one place; keep everything around it quiet and disciplined.
4. **Respect the existing system.** If the project already has brand tokens, fonts, components, or a stack, work inside them. Do not introduce a parallel design system or swap the framework unless asked.
5. **Working is part of beautiful.** Keyboard access, contrast, responsive behavior, focus states, and performance are not phase-two polish.
6. **Verify, don't assume.** Screenshot the running page, test the widths, run the audit, and report what you actually checked.

---

## Process

### Step 0 — Read the brief and the room

Inspect the workspace first: existing files, stack, scripts, dependencies, brand assets, fonts, content, tests, and any `DESIGN.md`, `AGENTS.md`, or style guide.

Identify: the subject, the audience, the primary job of the page, the primary action, constraints, and what already exists.

- If the brief is complete, restate it in one line and proceed.
- If key facts are missing, ask **at most three** high-leverage questions only when the answer would change the build (e.g. which stack to use in an empty directory, or which brand to follow). Otherwise use the **no-brief protocol** in [anti-slop.md](../../shared/anti-slop.md): propose one concrete subject, audience, job, and concept in 4–6 lines, label assumptions, and proceed.
- If the workspace is empty and the user gave no stack, pick the simplest production-appropriate setup: semantic HTML + modern CSS for content sites; the user's requested framework if named. Do not add a build system for a one-page static site unless it earns its keep.

### Step 1 — Set the direction before writing UI code

Copy [templates/DESIGN.md](../../templates/DESIGN.md) to the project (usually `DESIGN.md` at the repo root) and fill it in. Keep it to one page:

- **Concept** — a named direction, one-sentence thesis, three specific references (and what to borrow from each), anti-references, visual anchor.
- **Tokens** — color roles with values, type families and scale, grid and rhythm, shape/elevation, motion policy, imagery/icon policy.
- **Voice** — tone, vocabulary, CTA pattern.
- **Slop review** — tick the checklist honestly.

Then run the **plan critique** before coding: ask what a generic version of this page would look like and compare. If any part of the plan matches that default (centered hero with purple gradient, three cards, eyebrow labels, fade-up everywhere), revise it and note what changed and why. Share a 4–6 line summary of the direction with the user.

Read [references/art-direction.md](references/art-direction.md) when you need help finding a direction from the subject.

### Step 2 — Write the content skeleton

- List the sections in the order a visitor needs them to decide. Derive order from the decision path, not from a landing-page checklist.
- Write the actual headings, body copy, button labels, link text, form labels, errors, and empty states. Use [references/content-ux.md](references/content-ux.md) and the voice section of `DESIGN.md`.
- Use real assets from the workspace when present. If imagery is missing, decide the art direction (real photos needed, diagram, typographic composition, generated texture) rather than dropping in stock photos or random placeholders.
- If sample content is unavoidable, make it concrete and label illustrative numbers as sample data. Track any true placeholder as `[TODO: owner — replacement]` and resolve it before finishing.

### Step 3 — Build in this order

1. **Tokens** — CSS custom properties for color roles, type scale, spacing, radii, shadows, durations, easing, and z-index layers. Use semantic names (`--surface`, `--ink`, `--primary`), not hue names. Support dark mode from the start if the brief calls for it; see [references/visual-system.md](references/visual-system.md).
2. **Document structure** — semantic landmarks, heading hierarchy, skip link, metadata, favicon, Open Graph tags.
3. **Primitives** — buttons, links, inputs, labels, focus styles, containers, typography classes. Keep the component set small and real.
4. **Layout and sections** — build top to bottom with intentional rhythm. Vary density, width, and tone. See [references/layout-responsive.md](references/layout-responsive.md).
5. **States** — hover, focus-visible, active, disabled, loading, empty, error, success for every interactive element and data view.
6. **Responsive** — design mobile-first; test 320px to 1920px and 200% zoom. Use container queries for components and fluid `clamp()` for display type and section spacing.
7. **Accessibility** — follow [references/interaction-a11y.md](references/interaction-a11y.md) and [quality-floor.md](../../shared/quality-floor.md) as you build, not as a cleanup pass.
8. **Performance, SEO, metadata** — follow [references/performance-seo.md](references/performance-seo.md). Static-first, image dimensions, prioritized LCP image, font budget, metadata.

**Implementation rules**

- Prefer native HTML before ARIA and before JavaScript: `<button>`, `<a>`, `<details>`, `<dialog>`, popover, real form controls.
- Use the project's existing stack and conventions. Do not add a UI kit, icon set, animation library, or CSS framework unless the project already uses it or the brief explicitly requires it.
- Keep CSS specificity flat. Avoid section-level overrides that cancel each other out; use tokens and component-scoped classes.
- Do not leave scaffolding comments, unused variants, or fake "coming soon" buttons.
- If you use a modern platform feature that is Newly or Limited in Baseline, read `../../shared/browser-baseline.md` and provide the fallback.

### Step 4 — Apply the craft pass

Read the relevant references and check the work against them:

- **Typography:** one or two families with clear roles; real hierarchy; balanced headings; comfortable measure; no default single-word accent; no uppercase eyebrow on autopilot. → [visual-system.md](references/visual-system.md)
- **Color:** roles derived from the subject; tinted neutrals; one primary and one accent; contrast checked in both themes. → [visual-system.md](references/visual-system.md)
- **Layout:** layout carries hierarchy; cards only where they do a job; one loud moment, not uniform padding; no card soup. → [layout-responsive.md](references/layout-responsive.md)
- **Interaction:** every control works; focus is always visible; dialogs/popovers/menus behave like the web patterns users know. → [interaction-a11y.md](references/interaction-a11y.md)
- **Motion:** feedback and continuity only, plus at most one purposeful story moment; reduced-motion respected. For modern motion patterns read [../web-ui-modern/references/motion.md](../web-ui-modern/references/motion.md) if the bundle is installed.
- **Content:** read every heading and button aloud; replace vague claims with mechanisms; one job per element. → [content-ux.md](references/content-ux.md)
- **Performance/SEO:** budgets and metadata verified. → [performance-seo.md](references/performance-seo.md)

### Step 5 — Self-review on the running page

Do this before reporting done:

1. **Run the app** (start dev server or open the built file) and check there are no console or network errors.
2. **Static audit** from the bundle root:
   ```bash
   node ../../scripts/audit-site.mjs <project-dir>
   ```
   Fix every error. Review every smell: fix it or be able to say why it is deliberate.
3. **Screenshot review** at 375px, 768px, and 1440px (plus 320px and 1920px for full pages) if a browser/screenshot tool is available. Look at the full page, not just individual components.
4. **Interaction pass:** keyboard-only through the page (Tab, Shift+Tab, Enter, Space, Escape, arrows in custom widgets); open and close every menu/dialog; submit forms with valid and invalid input.
5. **Slop tests:** swap test, screenshot test, one-accessory test from [anti-slop.md](../../shared/anti-slop.md). Remove one decorative element before finishing.
6. **Fix and re-run** until the quality-floor "Definition of done" in [quality-floor.md](../../shared/quality-floor.md) is satisfied. State honestly if a tool (browser, Lighthouse) was unavailable.

### Step 6 — Report

End with a short, concrete handoff:

- **Direction** — concept name and visual anchor in one or two lines.
- **Built** — pages/components/files created, and how to run or open them.
- **Checks** — what you verified (audit result, widths, keyboard, contrast, performance measurements or why unavailable).
- **Known limits** — anything intentionally left out or still to supply (assets, real copy, integrations).

---

## Reference routing

| File | Read when |
|---|---|
| [references/art-direction.md](references/art-direction.md) | You need a distinctive direction from the subject; the first idea feels generic; the brief is vague or open-ended. |
| [references/visual-system.md](references/visual-system.md) | Choosing type, building color tokens, dark mode, spacing/radii/shadows, iconography, imagery. |
| [references/layout-responsive.md](references/layout-responsive.md) | Planning page structure, grids, section rhythm, hero/sections, navigation, app layouts, responsive behavior. |
| [references/content-ux.md](references/content-ux.md) | Writing any copy: headings, CTAs, links, forms, errors, empty/loading/success states, metadata. |
| [references/interaction-a11y.md](references/interaction-a11y.md) | Building interactive components, forms, dialogs, menus, or verifying WCAG 2.2 AA. |
| [references/performance-seo.md](references/performance-seo.md) | Optimizing LCP/INP/CLS, images, fonts, JS, rendering; metadata, structured data, sitemaps. |
| [../../shared/anti-slop.md](../../shared/anti-slop.md) | Any time a design decision feels like a default; before and after building. |
| [../../shared/quality-floor.md](../../shared/quality-floor.md) | As the build checklist and final definition of done. |
| [../../shared/browser-baseline.md](../../shared/browser-baseline.md) | Before using any recent CSS/JS feature; to check whether a fallback is required. |
| [../../templates/DESIGN.md](../../templates/DESIGN.md) | Step 1, to record the direction. |
| [../../scripts/audit-site.mjs](../../scripts/audit-site.mjs) | Step 5, static errors and slop signals. |

## Quality bar in one line

> A stranger can tell what this is, who it is for, and what to do next in five seconds; a designer would believe a person made it on purpose; and it still works with the keyboard, on a phone, on a slow connection, and with motion turned off.
