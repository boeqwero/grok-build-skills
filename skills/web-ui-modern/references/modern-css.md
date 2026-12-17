# Modern CSS

A practical guide to the CSS features that are ready to use in December 2026, how to structure them, and how to keep a fallback where the Baseline tier demands it. Tier statuses come from [../../../shared/browser-baseline.md](../../../shared/browser-baseline.md) — check there first, and re-check at `webstatus.dev` for anything not listed.

> Markdown links in this file are relative to this `references/` folder. Shared bundle files live three levels up (`../../../shared/…`).

---

## 1. Foundation: cascade layers

`@layer` is Baseline Widely available and makes specificity predictable. Declare the order once at the top of the stylesheet; later layers win regardless of selector specificity.

```css
@layer reset, tokens, base, layout, components, utilities;

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
}

@layer base {
  body { font-family: var(--font-body); color: var(--ink); background: var(--canvas); }
}

@layer components {
  .btn { /* overrides base link styles without !important */ }
}
```

Guidance:

- Keep the layer list short (5–6). Put third-party CSS in its own early layer (`@layer vendor`) so your styles win without `!important`.
- Unlayered styles beat every layer. Avoid unlayered page CSS except for deliberate one-off overrides; it recreates the specificity problem.
- `!important` reverses layer order (earlier layers win). Don't use it as a design tool; if you find yourself writing it, fix the layer or component boundary.
- Nested `@layer` (e.g. `@layer components.forms`) is supported; use sparingly.

---

## 2. Custom properties and `@property`

Custom properties (Widely) are the token layer. Register typed properties with `@property` (Newly, 2024-07-09) to get inheritance control, type checking, and smooth interpolation — provide a fallback value.

```css
@property --card-tilt {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
```

- Benefits: typed validation (`syntax`), defaults (`initial-value`), animating gradients/lengths/colors, preventing accidental inheritance (`inherits: false`).
- Fallback: unregistered custom properties still work for static values; any animation relying on `@property` interpolation simply jumps or does nothing. Never make content visibility depend on it.
- Useful for animating `--angle` in conic-gradient borders, `--progress` bars, or `--x/--y` pointer effects — keep those effects optional.

---

## 3. Selectors: `:is()`, `:where()`, `:has()`, nesting

All four are Baseline Widely available (as of 2026).

### `:is()` and `:where()`

- `:is(a, button)` matches any; specificity is that of the most specific argument.
- `:where(...)` has **zero specificity** — ideal for resets and base styles that should be trivially overridden by components.

```css
@layer base {
  :where(h1, h2, h3, h4) { text-wrap: balance; margin-block: 0; }
}
```

### `:has()` — parent/previous-sibling state styling

`:has()` lets you style based on descendants or following siblings. Use it to replace JavaScript state classes:

```css
.field:has(input:user-invalid) { --field-border: var(--danger); }
.field:has(input:focus-visible) { outline: 2px solid var(--focus); outline-offset: 2px; }
.card:has(> img) { grid-template-rows: auto 1fr; }
body:has(dialog[open]) { overflow: hidden; }
.tabs:has(input:checked) { /* state-dependent layout */ }
```

Reliability notes:

- `:has()` cannot be nested inside another `:has()` and pseudo-elements inside `:has()` are not allowed.
- Avoid very expensive `:has()` selectors on large dynamic DOMs (the `:has(* *)` kind); keep the scope tight (`.field:has(input:invalid)`).
- Always pair `:has()` styling with semantics that work without it where the state matters to accessibility (e.g. real `aria-invalid` too).

### Nesting

Nesting is Widely available; keep it shallow (2 levels) and readable.

```css
.card {
  padding: var(--space-6);

  & h3 { margin-block-end: var(--space-2); }

  &:hover { border-color: var(--line-strong); }

  @media (width >= 48rem) {
    grid-template-columns: 12rem 1fr;
  }
}
```

- Use `&` explicitly for clarity; nesting selectors starting with an element name work but are easy to misread.
- Avoid nesting more than 3 levels; if the selector gets complicated, the component probably should be split or the child should get a class.

---

## 4. Color: OKLCH, `color-mix()`, `light-dark()`, relative colors

### OKLCH / Oklab (Widely)

Define tokens in OKLCH for perceptually even lightness and predictable mixing. See [visual-system.md](../../web-ui-standard/references/visual-system.md) for building a palette.

```css
:root {
  --canvas: oklch(0.985 0.008 85);
  --ink: oklch(0.22 0.02 85);
  --primary: oklch(0.48 0.14 255);
  --primary-hover: oklch(0.42 0.14 255); /* explicit: works everywhere */
}

/* Relative color (Newly) can derive it instead — derive at use time or in an @supports block */
@supports (color: oklch(from red l c h)) {
  :root { --primary-hover: oklch(from var(--primary) calc(l - 0.06) c h); }
}
```

### `color-mix()` (Widely)

Use for tints, hovers, overlays without inventing new hex values:

```css
.btn-primary:hover { background: color-mix(in oklch, var(--primary) 88%, black); }
.badge { background: color-mix(in oklch, var(--accent) 14%, var(--canvas)); color: var(--ink); }
.scrim { background: color-mix(in oklab, var(--ink) 55%, transparent); }
```

### `light-dark()` and `color-scheme` (Widely)

```css
:root {
  color-scheme: light dark;
  --canvas: light-dark(oklch(0.985 0.008 85), oklch(0.16 0.012 85));
  --ink: light-dark(oklch(0.22 0.02 85), oklch(0.95 0.01 85));
}
```

- `color-scheme` makes form controls, scrollbars, and default UI match the theme. Set `meta name="color-scheme" content="light dark"` to avoid a white flash.
- Manual theme toggle: set `data-theme` on `<html>` and scope token overrides (`[data-theme="dark"] { color-scheme: dark; … }`) or use a small script that sets `color-scheme` and the tokens. Persist the choice; default to system.
- `light-dark()` requires the used color-scheme to be set; if you use `[data-theme]` overrides, you can use `light-dark()` inside the scoped rules or plain values.

### Relative color syntax (Newly, 2024-09-16)

`oklch(from var(--primary) …)`, `hsl(from …)` derive colors from existing ones. Use for small derivations; fall back to `color-mix()` (Widely) in tokens that carry meaning:

```css
/* Safe foundation */
--primary-soft: color-mix(in oklch, var(--primary) 20%, var(--canvas));

/* Enhancement */
@supports (color: oklch(from red l c h)) {
  .focus-ring { --focus: oklch(from var(--primary) l c h / 0.9); }
}
```

### `contrast-color()` (Newly, 2026-04-10)

Picks black or white text for a given background. Don't rely on it for brand colors where a tinted ink is better; compute accessible `--primary-ink` in tokens and use `contrast-color()` as an enhancement if desired.

### Contrast rules

None of these functions check contrast. Compute and verify pairs in both themes (4.5:1 body, 3:1 large/UI/focus). New color functions make it easier to *generate* palettes, not to skip checking them.

---

## 5. Typography with modern CSS

- **Fluid type:** `clamp(min, preferred, max)` with `rem` bounds and a `vw` middle term. Keep body text at ≥ 16px at all widths. Example scale in [visual-system.md](../../web-ui-standard/references/visual-system.md).
- **`text-wrap: balance`** (Widely) for headings and short blocks (browsers limit it to a small number of lines, so it won't affect long paragraphs).
- **`text-wrap: pretty`** (Limited — enhancement only) for body copy: prevents orphans where supported; normal wrapping elsewhere. Don't put it in a `@supports` block; just apply it and accept normal wrapping.
- **`text-box-trim` / `text-box`** (Newly, 2026-08-18): trims the leading above cap height and below baseline for optical alignment of display type. Enhancement only; fallback is normal line box.
- **`font-size-adjust`** (Newly, 2024-07-25): aligns fallback font x-height to the web font to reduce CLS and make swaps less jarring; fallback is normal font sizing.
- **`hyphens: auto`** (Widely): only with correct `lang`, on narrow columns; never on headings.
- **`font-variant-numeric: tabular-nums`** for tables, prices, counters.
- **Variable fonts:** use `font-variation-settings` or `font-weight` ranges; `font-optical-sizing: auto`.
- **`@font-face` `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`** to metric-match fallbacks. Pair with `font-display: swap`/`optional`.
- **Logical properties:** `margin-inline`, `padding-block`, `inset-inline-start`, `text-align: start`. Works for RTL with minimal overrides.
- **`::first-letter` / `::first-line`** for editorial touches; don't overuse.

---

## 6. Layout: container queries, subgrid, units

### Container queries (size queries: Widely; style queries & name-only: Newly)

Size container queries are the core tool for component-level responsiveness. Components declare a container and respond to their own width, not the viewport.

```css
.card-list { container: cards / inline-size; }

@container cards (min-width: 38rem) {
  .card { grid-template-columns: 10rem 1fr; }
}
```

- Use `container-type: inline-size` (establishes inline-size containment; avoids issues with block-size). Don't put `container-type` on an element whose height must be measured differently or that relies on intrinsic block size in the same axis; test layout.
- Named containers (`container-name` / `container: name / inline-size`) are useful with nested containers; the shorthand with a name is Widely available. **Name-only container queries** (`@container card { … }` with no size/style condition — matches when any ancestor container with that name exists) are Newly (2026-05-07). Fallback: use a class/data attribute on the container, or add an always-true condition such as `@container card (inline-size > 0px)` (Widely) when the container is a size container.
- **Container style queries** (`@container style(--variant: compact)` — Newly, 2026-05-19): style based on custom property values. Fallback: a class or `data-*` attribute variant. Use classes as the primary mechanism; style queries are an enhancement.
- **Container scroll-state queries** (`@container scroll-state(stuck: top)` etc.) are Limited — progressive enhancement only.

### Subgrid (Widely)

Align children across sibling cards/tracks:

```css
.card-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); }
.card { display: grid; grid-template-rows: subgrid; grid-row: span 3; }
```

Use for cards with aligned headers/footers, form field groups, and table-like rows.

### Fluid grids and intrinsic sizing

```css
.grid-auto { display: grid; gap: var(--space-6); grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); }
.split { display: grid; gap: var(--space-8); grid-template-columns: minmax(0, 1fr); }
@media (width >= 56rem) { .split { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); } }
```

- Always wrap grid children in `minmax(0, 1fr)` or set `min-inline-size: 0` where long content (code, URLs) could otherwise blow out the track.
- Use `aspect-ratio` (Widely) to reserve media space.
- `gap` supersedes margin hacks.

### Viewport units

- `svh` (smallest viewport height), `lvh`, `dvh` are Widely available. Use `min-height: 100svh` for stable full-height heroes; `100dvh` for app shells that track browser chrome.
- For fixed bottom bars on notched devices: `padding-block-end: env(safe-area-inset-bottom)`.
- Avoid `height: 100vh` on mobile content sections.

### Scroll behavior

- `scroll-padding-top` on `html` equal to sticky header height fixes anchor/focus obscuring (WCAG 2.4.11).
- `scroll-margin-top` on headings/targets as an alternative for specific anchors.
- `scrollbar-gutter: stable` (Newly, 2024-12-11) prevents layout shift when scrollbars appear/disappear (useful when locking scroll for modals). Fallback: small padding compensation or accept the shift.
- `scrollbar-width` / `scrollbar-color` (Newly, 2024-12-11 / 2025-12-12) — style scrollbars subtly; don't rely on them for critical affordance. Fallback: default scrollbars.
- CSS scroll snap (Widely): `scroll-snap-type: x mandatory` + `scroll-snap-align: start`; always keep native scrolling and keyboard access; add visible prev/next buttons when a carousel needs them (see [modern-components.md](modern-components.md)).

### `content-visibility` (Newly, 2025-09-15)

`content-visibility: auto` skips rendering work for off-screen sections. Pair with `contain-intrinsic-size` (e.g. `auto 600px`) to estimate size. Use only below the fold; beware: find-in-page, tab order, anchor scrolling, and accessibility tools can be affected in some browsers — test them. Fallback: content renders normally.

---

## 7. Scoping: `@scope` (Newly, 2026-03-24)

`@scope` limits selectors to a subtree and can define a scope "donut" with a lower boundary.

```css
@scope (.prose) to (.callout) {
  p { margin-block: 1em; }
  a { text-decoration-thickness: 0.08em; }
}
```

Use for CMS/markdown rich text where you can't add classes, or for component-owned descendant styling. Fallback: plain descendant selectors scoped by a class (`.prose p`). Write those as the base and let `@scope` be the enhancement — an unsupported browser ignores the `@scope` block and uses the base rules.

```css
/* Base: works everywhere */
.prose p { margin-block: 1em; }
.prose :where(a) { text-decoration-thickness: 0.08em; }

/* Enhancement: confined scope that stops at .callout */
@scope (.prose) to (.callout) {
  :where(p) { margin-block: 1em; }
  :where(a) { text-decoration-thickness: 0.08em; }
}
```

Keep the base and scoped rules in sync when the difference is cosmetic (the scoped `:where()` rules add nothing where the base already matches). If the donut exclusion is essential to the layout, use `@supports at-rule(@scope)` (the `at-rule()` supports syntax is itself new — see the spec) or, more safely, avoid relying on the exclusion: add a class to `.callout` and override its children directly.

---

## 8. Native animated keywords: `interpolate-size` / `calc-size()` (Limited)

Allows animating between `auto` and fixed lengths (e.g. accordion, details, popover height).

```css
@supports (interpolate-size: allow-keywords) {
  :root { interpolate-size: allow-keywords; }
  .panel { transition: height 240ms var(--ease-out); }
}
```

- Always Optional: the content must be fully visible/usable with instant open/close. Never hide content behind the transition.
- Prefer `grid-template-rows: 0fr → 1fr` transitions or the `::details-content` interpolation pattern only as enhancement; test with support disabled.

---

## 9. Other features and their tiers

| Feature | Tier | Use |
|---|---|---|
| `aspect-ratio`, `gap`, logical properties | Widely | Everywhere |
| `:focus-visible`, `:user-invalid`, `:user-valid` | Widely | Forms and focus |
| `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`, `prefers-color-scheme` | Widely | Required media queries |
| `@starting-style` | Newly | Entry animations for popover/dialog/drawer; fallback = instant show |
| View Transitions (same-document) | Newly | Route/state transitions; fallback = direct DOM update |
| Scroll-driven animations (`animation-timeline`) | Newly | Optional reveal/progress; content visible without |
| Anchor positioning (`anchor-name`, `position-anchor`, `position-area`) | Newly | Popover/tooltip positioning; fallback = static/absolute placement |
| `field-sizing: content` | Newly | Auto-growing inputs; fallback = fixed min-height |
| `::details-content`, `details name` | Newly | Styling/animation of disclosure; fallback = default reveal, multiple open |
| `corner-shape` | Limited | Decorative corners only; `border-radius` fallback |
| CSS masonry / grid lanes | Limited | Not for core layout; use grid/subgrid/columns |
| `reading-flow` | Limited | Tab/DOM order stays logical without it |
| Interest invokers (`interestfor`) | Limited | Hover previews need click/focus path |
| `::scroll-button()`, scroll markers | Limited | Carousels need real buttons/native scrollbars |
| `appearance: base-select` | Limited | Enhancement behind `@supports`; native select default |
| `popover="hint"` | Limited | Tooltip-style hints need accessible alternative |
| `shape()` | Newly | `clip-path` shapes with fallbacks (`polygon()`/`path()`) |
| `progress()` | Newly | Value functions; static fallback |
| `scroll-initial-target` | Limited | Enhancement only |
| `text-wrap: pretty` | Limited | Apply directly; normal wrap fallback |
| `scrollbar-color`/`width`, `scrollbar-gutter` | Newly | Cosmetic/layout polish; default scrollbars fine |

---

## 10. Feature-query patterns

Prefer resilient CSS (the base rule works everywhere) over stacks of `@supports`. Add `@supports` only when the feature changes layout/behavior materially.

```css
/* 1. Progressive enhancement: base works, modern rule adds value */
.panel { transition: height 240ms var(--ease-out); }
@supports (interpolate-size: allow-keywords) {
  :root { interpolate-size: allow-keywords; }
}

/* 2. Fallback-first for major upgrades */
.trigger { position: relative; }
.tip { position: absolute; inset-block-start: calc(100% + 0.5rem); inset-inline-start: 50%; translate: -50% 0; }

@supports (position-area: block-end) {
  .trigger { anchor-name: --tip-anchor; }
  .tip {
    position-anchor: --tip-anchor;
    position-area: block-end;
    inset: auto;            /* let position-area place it */
    translate: none;
    margin-block-start: 0.5rem;
  }
}

/* 3. Runtime detection for JS APIs */
if ('startViewTransition' in document) {
  document.startViewTransition(() => update());
} else {
  update();
}
```

Test each feature with the enhancement removed. Report the matrix in the handoff.

---

## 11. CSS review checklist

- [ ] `@layer` order declared; no `!important` arms race; no stray unlayered overrides
- [ ] Tokens in one place, semantic roles; no scattered raw colors
- [ ] Components respond to their container, not just the viewport
- [ ] `:focus-visible` present and ≥ 3:1; forms styled with `:user-invalid`/`:user-valid`
- [ ] Scroll padding matches sticky headers; anchor targets visible
- [ ] No horizontal overflow at 320px; grid/flex children can shrink (`minmax(0, 1fr)`, `min-inline-size: 0`)
- [ ] Reduced motion, forced colors, dark mode handled
- [ ] Each Newly/Limited feature has a fallback and was tested without it
- [ ] No duplicated CSS blocks; no dead rules; no `h-screen`; no unexplained `z-index: 9999`
- [ ] `text-wrap`, fluid type, tabular numerals, logical properties applied where they help
