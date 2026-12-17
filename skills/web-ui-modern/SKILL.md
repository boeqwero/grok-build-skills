---
name: web-ui-modern
description: Build or modernize web UIs using current web-platform features — modern CSS (cascade layers, nesting, container queries, :has(), color mixing, view transitions, anchor positioning, scroll-driven animation), native HTML components (dialog, popover, details, field-sizing), and a modern architecture — with correct Baseline fallbacks and a contemporary art direction that avoids generic AI aesthetics. Use when the user asks for a modern, cutting-edge, or 2026-era website/UI, wants modern CSS/JS techniques, or runs /web-ui-modern.
when-to-use: modern website; modern CSS; modern frontend; cutting-edge UI; 2026 design; use container queries; view transitions; popover; anchor positioning; scroll-driven animations; cascade layers; modernize to current web platform; modern design style; contemporary redesign; baseline features.
argument-hint: <brief, target, or feature request>
license: MIT
metadata:
  author: grok-build-skills
  version: "1.0.0"
  short-description: "Modern platform-native UI with Baseline fallbacks and current art direction"
---

# Web UI Modern

You are building or modernizing a UI so it uses today's web platform the way it is meant to be used: less JavaScript, fewer dependencies, native components, fluid responsive design, and motion that explains change. "Modern" means **current and durable**, not fashionable-and-broken: every recent feature has a fallback, every page still passes the quality floor, and the visual direction is contemporary without borrowing the latest generated-page clichés.

**Bundle paths:** links below are relative to the directory holding this `SKILL.md`. Shared assets live two levels up (`../../`):
[anti-slop field guide](../../shared/anti-slop.md) ·
[quality floor](../../shared/quality-floor.md) ·
[browser baseline (Dec 2026)](../../shared/browser-baseline.md) ·
[design brief template](../../templates/DESIGN.md) ·
[static audit script](../../scripts/audit-site.mjs)

## Non-negotiables

1. **Baseline discipline.** Check every recent feature against [../../shared/browser-baseline.md](../../shared/browser-baseline.md) (or `webstatus.dev` / MDN if the feature isn't listed). **Widely** = use freely. **Newly** = use with real fallback. **Limited** = progressive enhancement behind `@supports` or runtime detection. Never gate content, layout, or a core action on a Newly or Limited feature.
2. **Modern is not an excuse for slop.** Dark glass cards with gradient borders and scroll-reveal everywhere are not modern; they are the current default AI look. Read [../../shared/anti-slop.md](../../shared/anti-slop.md) and [references/modern-art-direction.md](references/modern-art-direction.md). The concept still comes from the subject.
3. **Platform before library.** Use HTML/CSS capabilities before adding a package: `<dialog>` before a modal library, popover + CSS anchor positioning before a tooltip/positioning library, container queries before JS resize observers, `details` before accordion JS, view transitions before an animation library, CSS scroll snap before carousel JS, `field-sizing`/`:user-invalid` before form validation libraries.
4. **Progressive enhancement by construction.** The page renders and works without JavaScript for content and primary actions where feasible; enhancements layer on. The fallback must be a complete experience, not an error page.
5. **Respect the existing stack.** In an existing project, modernize incrementally in its conventions. Don't rewrite the framework to adopt a CSS feature. If asked to build modern from scratch, prefer semantic HTML + modern CSS + minimal vanilla JS unless the user names a framework.
6. **Quality floor still applies.** Accessibility (WCAG 2.2 AA), performance budgets, states, metadata, and responsive testing from [../../shared/quality-floor.md](../../shared/quality-floor.md) are mandatory. A modern feature that fails them is removed or fixed.
7. **Verify in a real browser with the feature disabled, too.** For each Newly/Limited feature you adopt, confirm the fallback works (delete the rule, toggle `@supports`, or test in an engine without it).

---

## Process

### Step 0 — Understand scope and mode

Determine which mode applies:

- **Build modern from scratch** — follow Steps 1–6 like `web-ui-standard`, with modern platform choices as the default toolkit.
- **Modernize an existing UI** — run the audit flow of `web-ui-upgrade` (if installed) or a lightweight version: inventory, baseline, findings, batches. Focus on platform modernization, performance, accessibility, and (if in scope) a contemporary visual direction. Preserve URLs, content, analytics, and working behavior ([../web-ui-upgrade/references/migration-safety.md](../web-ui-upgrade/references/migration-safety.md) if installed).
- **Adopt a specific modern technique** — the user names a feature or effect (e.g. "use view transitions", "add scroll-driven animation", "make the nav a popover"). Read the relevant reference, check Baseline status, design the fallback, implement, test with the feature off, and report.

Read the workspace first: stack, CSS approach, browser targets, existing tokens/components, brand assets, content. Restate the task in one line. If the subject is missing, use the no-brief protocol in [anti-slop.md](../../shared/anti-slop.md).

### Step 1 — Set the direction (when visuals are in scope)

Read [references/modern-art-direction.md](references/modern-art-direction.md) and copy [templates/DESIGN.md](../../templates/DESIGN.md) into the project. Decide:

- **Concept and visual anchor** from the subject — not from "what modern sites look like".
- **Which contemporary idioms genuinely fit** (fluid editorial type, bento only with real hierarchy, native popover UIs, view-transition continuity, data-dense app surfaces, tactile materials, etc.). Use two or three; don't checklist all of them.
- **What "modern" means here** in one sentence (e.g. "reads like a 2026 technical journal: variable serif, tight mono labels, live data, instant native-feeling transitions").
- **Motion policy** — read [references/motion.md](references/motion.md). Modern motion is feedback + continuity + at most one story moment, implemented with CSS where possible and reduced-motion safe.
- **Baseline plan** — list every Newly/Limited feature you plan to use and its fallback. If a feature's fallback is complex and its value is small, drop the feature.

### Step 2 — Choose the architecture

Read [references/modern-architecture.md](references/modern-architecture.md) if you are starting a project, choosing a rendering strategy, or deciding how much JavaScript to use.

Defaults:

- Static or server-rendered HTML for content; islands/interactivity only where needed; zero JS for pages native HTML can handle.
- CSS: `@layer` structure, custom properties, logical properties, nesting (shallow), container queries for components, `clamp()` fluid scales, OKLCH tokens.
- JavaScript: ES modules, `<script type="module">`, progressive enhancement, native APIs (View Transitions, Navigation API with fallback, `dialog.showModal()`, popover, `Popover`/`ToggleEvent`, `:state()`/custom elements only when a component genuinely needs behavior). No framework unless the project uses one or the brief needs it.
- Build tool: none or the project's existing one. A static site doesn't need a bundler to use modern CSS; use native ESM and plain CSS. Add a bundler only for real needs (dependencies, JSX, TypeScript, image pipelines).

### Step 3 — Build the modern CSS foundation

Read [references/modern-css.md](references/modern-css.md). Establish in order:

1. `@layer reset, tokens, base, layout, components, utilities;`
2. Tokens: OKLCH color roles with `light-dark()` or theme selectors, fluid type scale with `clamp()`, spacing scale, radii, motion tokens, container tokens.
3. Reset/base: modern reset (`box-sizing`, media defaults, `text-wrap`, `:focus-visible` rules, `prefers-reduced-motion`, `forced-colors`).
4. Layout primitives: content wrapper, grid (`auto-fit`/`minmax`/subgrid), stack/flow spacing, cluster; container queries on components.
5. Component styles using nesting sparingly, `:is()`/`:where()` for low specificity, `:has()` for state-dependent styling, `color-mix()` for tints/states, `@starting-style` for entry animations with fallback.

### Step 4 — Use native components and modern patterns

Read [references/modern-components.md](references/modern-components.md) for correct usage, markup, keyboard behavior, and fallbacks of:

- `<dialog>` (modal and non-modal), popover API (+ `@starting-style`, anchor positioning as enhancement)
- `<details name>` exclusive accordions, `::details-content`, `<summary>` styling
- Forms: `:user-invalid`/`:user-valid`, `field-sizing: content`, `autocomplete`, `inputmode`, `:has()` for field state
- Customizable `<select>` (`appearance: base-select`) — Limited; enhancement only
- Scroll snap, sticky headers with `scroll-padding-top`, scrollbars (`scrollbar-gutter`, `scrollbar-width`, `scrollbar-color`)
- View transitions (same-document and cross-document, with fallback), `view-transition-class`
- Anchor positioning & CSS anchor positioning fallback
- `@scope`, container style queries, `content-visibility` (careful with a11y and find-in-page)
- `<search>`, `inert`, `autocapitalize`, `enterkeyhint`, `hidden="until-found"`, `loading="lazy"`, `fetchpriority`
- Custom elements / web components only where they earn their place

### Step 5 — Add motion with restraint

Read [references/motion.md](references/motion.md).

- Default: CSS transitions on `transform`, `opacity`, `color`, `background-color`, small `box-shadow`. No entrance animation on every section.
- State transitions: `@starting-style` for popovers/dialogs/drawers; view transitions for route and shared-element continuity; scroll-driven animations only as enhancement for content that is already visible without them.
- Always: `prefers-reduced-motion: reduce` fallback; no motion that blocks input; no animation of layout properties (use `transform`/`grid-template-rows` with care or `interpolate-size` only as enhancement); test INP.
- One story moment per page max, tied to the subject.

### Step 6 — Modernize performance and delivery

- Ship less JavaScript; rely on native features that replace libraries.
- Modern images (AVIF/WebP, `srcset`, `fetchpriority`), fonts (variable, subset, preload only critical, `font-display`), CSS (single blocking sheet or critical inline, no `@import` chains).
- Measure LCP/INP/CLS before/after. Use `content-visibility: auto` only below the fold and verify find-in-page, anchor targets, accessibility.
- Speculation Rules / `prefetch` only as progressive enhancement if at all; ordinary links must work.

### Step 7 — Verify

1. **Run** the page; no console errors.
2. **Static audit:** `node ../../scripts/audit-site.mjs <project-dir>` from the bundle root. Fix errors; review smells against the modern art direction (modern clichés count as slop).
3. **Rendered check** at 320, 375, 768, 1024, 1440, 1920 px and 200% zoom; screenshot hero and full page at mobile and desktop if a browser tool is available.
4. **Fallback check** for every Newly/Limited feature: disable the rule or `@supports` block (or test in an engine without the feature) and confirm content, layout, and actions still work. For per-feature fallbacks listed in the reference files, simulate the most realistic one (e.g. remove `view-transition-name`, comment out the `@supports (animation-timeline: …)` block, remove `position-area`).
5. **Keyboard & preferences:** Tab through, open dialogs/popovers, check focus return, test `prefers-reduced-motion: reduce`, dark mode, `forced-colors: active`.
6. **Performance:** LCP/INP/CLS on throttled mobile (Lighthouse or browser tool); report what was actually measured.
7. **Fallback and feature matrix:** prepare the report table:

| Feature | Baseline tier | Where used | Fallback verified |
|---|---|---|---|
| e.g. `@scope` | Newly (2026-03-24) | settings panel | without rule: plain selectors still match (checked) |

### Step 8 — Report

- **Direction** (if visual) and what "modern" means here.
- **Modern features adopted** with the Baseline tier/fallback table.
- **Built/modified files** and how to run.
- **Checks performed**, including which fallbacks were actually tested and which tools were unavailable.
- **Known limits** and any feature deliberately not used due to Baseline/fallback cost.

---

## Reference routing

| File | Read when |
|---|---|
| [references/modern-css.md](references/modern-css.md) | Writing CSS: layers, nesting, `:has()`, container queries, OKLCH/`color-mix()`/`light-dark()`, fluid type, `text-wrap`, viewport units, subgrid, `@scope`, `@property`, `field-sizing`, relative color, `contrast-color()`, cascade details, fallbacks. |
| [references/modern-components.md](references/modern-components.md) | Building dialogs, popovers, menus, anchor-positioned UI, details/accordions, forms, selects, view transitions, scroll snap, scrollbars, native `inert`/`<search>`, custom elements. |
| [references/motion.md](references/motion.md) | Any motion decision: transitions, `@starting-style`, view transitions, scroll-driven animation, `prefers-reduced-motion`, performance, choreography, anti-cliché rules. |
| [references/modern-architecture.md](references/modern-architecture.md) | Project setup: rendering strategy, islands, zero-JS, CSS architecture, JS modules/import maps, web components, build tools, progressive enhancement, performance budgets. |
| [references/modern-art-direction.md](references/modern-art-direction.md) | Choosing a contemporary visual direction that is not generic "AI modern": 2026-era idioms, typography, color, layout, what is actually dated now, how to use modern capabilities expressively. |
| [../../shared/browser-baseline.md](../../shared/browser-baseline.md) | Before adopting any feature whose support you haven't checked; tier table and fallback rules. |
| [../../shared/anti-slop.md](../../shared/anti-slop.md) | Every visual decision; also the current list of modern-looking slop tells. |
| [../../shared/quality-floor.md](../../shared/quality-floor.md) | Universal acceptance criteria and definition of done. |
| [../../templates/DESIGN.md](../../templates/DESIGN.md) | Recording the direction and baseline plan. |
| [../../scripts/audit-site.mjs](../../scripts/audit-site.mjs) | Static errors and slop signals. |
| [../web-ui-standard/SKILL.md](../web-ui-standard/SKILL.md) | Full from-scratch build process and detailed craft references. |
| [../web-ui-upgrade/SKILL.md](../web-ui-upgrade/SKILL.md) | When modernizing an existing site with audit, batch, and before/after reporting. |

## Modern in one sentence

> Use the platform's newest stable capabilities where they remove code and improve the experience, always with a fallback that still works — and spend the savings on a specific, crafted design rather than more effects.
