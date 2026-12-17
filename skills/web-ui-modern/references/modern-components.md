# Modern components

Native HTML and platform APIs now cover most of what used to require component libraries. This file is a working reference for the current patterns: markup, behavior, accessibility, styling, and the fallback when the feature is Newly or Limited (tiers from [../../../shared/browser-baseline.md](../../../shared/browser-baseline.md)).

---

## 0. Choose native first

| Need | Use | Fallback / notes |
|---|---|---|
| Modal dialog | `<dialog>` + `showModal()` | Widely; zero JS library needed |
| Non-modal panel, menu, tooltip-with-content, filter sheet | Popover API | Newly (2025-01-27). Fallback: `<details>` disclosure or inline region; content must stay reachable |
| Disclosure / accordion | `<details>` / `<summary>` | Widely. Exclusive accordion via `name` (Newly; multiple can open as fallback) |
| Dropdown positioning | CSS anchor positioning | Newly (2026-12-08). Fallback: wrapper `position: relative` + absolute panel |
| Animated panel open/close | `@starting-style`, `interpolate-size` | Newly / Limited. Without them, panel shows/hides instantly |
| Tooltip text | `aria-describedby` + CSS or popover | Hover + focus; never the only path to info |
| Form validation UI | `:user-invalid` / `:user-valid` + Constraint Validation | Widely |
| Auto-growing textarea | `field-sizing: content` | Newly. Fallback: fixed rows with min-height |
| Custom-styled select | Native `<select>` (+ `appearance: base-select` enhancement) | Limited; guard with `@supports` |
| Page / state transitions | View Transitions | Newly. Fallback: direct update |
| Carousel | CSS scroll snap + scroll buttons | Widely; keep native scroll and keyboard |
| Sticky header offset | `scroll-padding-top` | Widely |
| Hide inactive content from AT | `inert` / `hidden` | Widely |
| Search landmark | `<search>` | Widely |
| Reveal on scroll | Scroll-driven animations | Newly + optional only; content visible without |

If a library still wins (complex grids, rich text, date pickers with range logic), keep it and wrap it accessibly; don't recreate complex widgets from scratch just to avoid a dependency.

---

## 1. Dialogs: `<dialog>`

`<dialog>` is Baseline Widely available. Use it for modal tasks, confirmations, and non-modal dialogs.

```html
<button type="button" commandfor="invite-dialog" command="show-modal">Invite teammate</button>

<dialog id="invite-dialog" aria-labelledby="invite-title" aria-describedby="invite-desc">
  <form method="dialog">
    <h2 id="invite-title">Invite a teammate</h2>
    <p id="invite-desc">They will get access to the January close workspace.</p>
    <label for="invite-email">Work email</label>
    <input id="invite-email" type="email" name="email" autocomplete="email" required>
    <button value="cancel" formnovalidate>Cancel</button>
    <button value="send">Send invite</button>
  </form>
</dialog>
```

- **Opening:** `dialog.showModal()` for modal (top layer, backdrop, inert background, Escape closes, focus moves to first focusable or `autofocus` element). `dialog.show()` for non-modal. `dialog.close(returnValue)` closes.
- **Declarative open/close:** `commandfor="id"` + `command="show-modal" | "close" | "request-close"` on buttons avoids extra JS in supporting browsers; a small click handler as fallback is fine. `closedby="any" | "closerequest" | "none"` controls light-dismiss behavior where supported; don't rely on it alone if closing on backdrop click is required.
- **Forms:** `<form method="dialog">` closes the dialog on submit and sets `dialog.returnValue` to the submit button's `value`. Validate before closing for real actions: listen for `submit`, check `form.checkValidity()`, call `event.preventDefault()` on invalid, or use a regular `fetch` flow and close on success.
- **Styling:** `dialog::backdrop` for the scrim; `dialog[open]` or `:modal` for state. Reset border/padding. Center with `margin: auto` or grid. Size with `inline-size: min(…, calc(100vw - 2rem))`; cap height with `max-block-size` and allow internal scrolling (`overflow: auto`) rather than page scroll.
- **A11y:** label it with `aria-labelledby` (title) and `aria-describedby` when useful. The browser handles focus containment and Escape; you handle focus return to the invoker (modern browsers restore it when closed via `close()`, but if you replace the invoker or open from script, call `.focus()` yourself). Don't nest modal dialogs. If unsaved changes could be lost on Escape or backdrop click, intercept `cancel` and confirm or prevent.
- **Animation:** animate `dialog[open]` and `::backdrop` with `@starting-style` + `transition` (see [motion.md](motion.md)). Fallback is instant open/close — always fine.
- **Scroll lock:** modal `<dialog>` makes the page inert, but the page behind can still scroll on some browsers. If you lock it, compensate for scrollbar width or use `scrollbar-gutter: stable` to avoid layout shift.

Decision: confirmations, focused forms, and anything requiring the rest of the page to be unavailable → modal `<dialog>`. Side panels or quick editors that let the user keep working → popover or non-modal dialog.

---

## 2. Popover API

Popover gives any element a top-layer, light-dismissible, Escape-closable open state without JavaScript. Baseline Newly (2025-01-27).

```html
<button type="button" popovertarget="filters" aria-expanded="false">
  Filters <span aria-hidden="true">▾</span>
</button>

<div id="filters" popover class="panel">
  <fieldset>
    <legend>Status</legend>
    <label><input type="checkbox" name="status" value="open"> Open</label>
    <label><input type="checkbox" name="status" value="closed"> Closed</label>
  </fieldset>
  <button type="button" popovertarget="filters" popovertargetaction="hide">Apply</button>
</div>
```

- **Types:** `popover` (auto) closes other auto popovers and light-dismisses on outside click/Escape; `popover="manual"` closes only when told to (rarely what you want). `popover="hint"` (Limited) shows without closing other popovers — enhancement only.
- **CSS:** `:popover-open` styles the open state. Default UA styles center the popover in the viewport with a border; override positioning (`position: absolute; inset: auto; margin: 0`) and place it with CSS anchor positioning or a positioned wrapper.
- **JS events:** `beforetoggle` (cancelable; before state change) and `toggle` (`event.newState === "open"`). Sync `aria-expanded` on the trigger in the toggle handler if you rely on it; keep `popovertarget` on the button for native wiring.
- **Accessibility:** popovers don't trap focus or move it automatically. For a menu-like panel, move focus to the first item on open and return to the trigger on close; for a filter panel, leaving focus on the trigger is fine but ensure Tab order enters the panel. Escape closes; verify focus returns sensibly.
- **Fallback (Newly):** unsupported browsers ignore the `popover` attribute and show the element inline. Provide either:
  - a `<details>` disclosure as the base structure (works everywhere; style the summary as button), or
  - a small feature check (`'popover' in HTMLElement.prototype`) that toggles a `.is-open` class and applies absolute positioning in an `@supports not (position-area: center)` style block.
  Never leave popover content permanently visible inline as the only fallback for a menu that must be hidden; do the feature check or use `<details>`.
- **`@starting-style`** enables fade/scale-in animation; without it the popover just appears.
- **Anchor positioning** (Newly, 2026-12-08): see next section. Without it, position relative to a wrapper with absolute positioning.

---

## 3. Anchor positioning (Newly, 2026-12-08)

Lets an absolutely positioned element attach to any anchor on the page, with collision fallbacks — ideal for popovers, tooltips, dropdown menus, and annotations without JS positioning libraries.

```css
.trigger { anchor-name: --menu-anchor; }

.menu {
  position: absolute;
  position-anchor: --menu-anchor;
  position-area: block-end span-inline-end;
  position-try-fallbacks: flip-block, flip-inline;
  margin-block-start: 0.5rem;
}
```

- Key properties: `anchor-name`, `position-anchor`, `position-area`, `position-try-fallbacks`, `anchor()` (in `inset`/`top` functions), `anchor-size()` for sizing. Newer additions (anchor animations, `:anchor()` pseudo-class, `@position-try`) are Limited — enhancement only.
- **Fallback pattern** (works everywhere): put the trigger and panel in a `position: relative` wrapper; base style uses `position: absolute` relative to the wrapper. In `@supports (position-area: block-end)`, switch to anchor positioning and reset the fallback insets. See the example in [modern-css.md](modern-css.md).
- **Don't rely on it for core access:** in unsupported browsers the panel must still be positioned sensibly (not off-screen or overlapped).
- Use with popover for the best combination: native open/close + top layer + anchor placement + `@starting-style` transition.

---

## 4. Disclosure: `<details>` / `<summary>`

`<details>` is native, keyboard-accessible, and works without JS. Use it for FAQs, accordions, filter groups, code samples, and "show more".

```html
<details name="faq" open>
  <summary>How is the fifth working day counted?</summary>
  <p>Working days exclude weekends and Portuguese public holidays…</p>
</details>
```

- **Exclusive accordion:** the `name` attribute makes sibling `<details name="faq">` exclusive (Newly, 2024-09-03). Fallback: multiple can stay open — acceptable. Don't write JS to force exclusivity on top.
- **Styling:** `summary { cursor: pointer; list-style: none; }` + `summary::-webkit-details-marker { display: none; }` and a custom marker via `::marker` or a pseudo-element; rotate it on `details[open]`. Never remove the focus outline.
- **Animating content:** `::details-content` (Newly, 2025-09-16) can be styled/animated (`content-visibility` transitions + `interpolate-size` Limited). Treat as enhancement: with no support, content opens instantly and is fully visible.
- **`hidden="until-found"`:** content is hidden but find-in-page and fragment navigation reveal it. Useful for searchable sections. Support is Widely in Chromium and increasingly elsewhere; if a browser doesn't support it, the content is simply hidden as normal — ensure it remains reachable through normal UI.
- **A11y note:** `<summary>` is announced as a disclosure button; do not nest interactive controls inside `<summary>` other than links if necessary (avoid). If you need a heading inside summary, wrap it (`<summary><h3>…</h3></summary>` is allowed).

---

## 5. Forms

Modern forms rely on native validation and CSS states, plus a small amount of JS for messages.

```html
<form novalidate>
  <div class="field">
    <label for="email">Work email</label>
    <input id="email" name="email" type="email" autocomplete="email" inputmode="email"
           required aria-describedby="email-hint email-error">
    <p id="email-hint" class="hint">We send the sample close here.</p>
    <p id="email-error" class="error" role="alert"></p>
  </div>
  <button type="submit">Request a sample close</button>
</form>
```

- **States:** style `:user-invalid` and `:user-valid` (Widely) rather than `:invalid`, so errors don't show before interaction. Pair with `aria-invalid` and message text when you implement custom messages. Without JS, native bubbles appear if you don't use `novalidate`; with `novalidate`, you own message display — keep it accessible.
- **`field-sizing: content`** (Newly, 2026-06-16) makes inputs/textareas/selects grow with content: `textarea { field-sizing: content; min-block-size: 6rem; max-block-size: 20rem; }`. Fallback: `rows` or `min-height` fixed size; auto-growth is enhancement only.
- **Hints and errors:** always visible hint; error text `aria-describedby` + `aria-invalid`. On submit, move focus to an error summary or first invalid field.
- **`:has()` for field state:** `.field:has(input:user-invalid) { … }` colors the label/border without JS. Keep text/icon cues too.
- **`showPicker()`** for native date/color/file pickers when needed.
- **`enterkeyhint` / `autocapitalize` / `autocorrect`** for mobile ergonomics; `autocomplete` tokens on every identity/address/payment field.
- **Customizable `<select>`:** `appearance: base-select` (Limited — Chromium-first, in 2026) allows styling the button and options with full CSS. Guard it:

```css
@supports (appearance: base-select) {
  select, select::picker(select) { appearance: base-select; }
  select::picker(select) { border: 1px solid var(--line); border-radius: var(--radius-md); }
  select option { padding: 0.5rem 0.75rem; }
}
```

  Native select remains the default everywhere; never gate the form on `base-select`.
- **`<search>`** landmark wraps search forms; `<output>` for calculated results with `for` attribute; `progress`/`meter` native elements.
- **Validation library only if needed:** forms with complex cross-field rules may still use one; keep labels, hints, and error text in HTML.

---

## 6. Navigation, scrolling, and sticky UI

- **Sticky header:** `position: sticky; top: 0;` + `html { scroll-padding-top: <header height>; }` so anchor links and focused elements aren't hidden (WCAG 2.4.11). Measure with custom property `--header-h` updated on resize if height changes.
- **Scroll snap carousel:** native scrolling with `scroll-snap-type: x mandatory`, `scroll-snap-align: start`, `overscroll-behavior-x: contain`, and visible prev/next buttons calling `scrollBy({ left: … , behavior: "smooth" })` (respect reduced motion). Don't hide the scrollbar without alternative controls; ensure keyboard arrows/PageDown work on the scroller (`tabindex="0"` with an accessible name if it contains no focusable items; if it contains links, don't add a duplicate tab stop unless needed). Scroll buttons via `::scroll-button()` are Limited — real `<button>` elements are the baseline.
- **Scroll markers / `::scroll-marker-group`** — Limited; skip or use JS indicators as enhancement only.
- **`scrollbar-gutter: stable`** (Newly) on `html` stops layout shift when scrollbars appear (e.g. modal open). Fallback: minor shift, or padding compensation.
- **`scrollbar-width: thin` / `scrollbar-color`** (Newly) for subtle scrollbars on internal panes; never remove the ability to scroll.
- **`overscroll-behavior: contain`** on drawers/modals' internal scrollers to prevent scroll chaining.
- **Scroll-driven animation:** see [motion.md](motion.md). Optional only.

---

## 7. View Transitions (Newly)

### Same-document (2025-10-14)

Animate DOM state changes (filtering, tab switch, adding an item, opening a detail view) without a library.

```js
function update() {
  // make the DOM change
}

if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.startViewTransition(() => update());
} else {
  update();
}
```

```css
/* Default cross-fade is automatic; name elements for morphing */
.card__media { view-transition-name: var(--vt-name, none); }

::view-transition-old(hero),
::view-transition-new(hero) {
  animation-duration: 240ms;
}

/* Group multiple elements with the same transition class */
@supports (view-transition-class: card) {
  .card { view-transition-class: card; }
}
```

- Names must be unique in the DOM at any time; duplicate `view-transition-name` breaks the transition. Set names via inline custom property only on the element being transitioned (`element.style.setProperty("--vt-name", "hero")`), then clear it in `transition.finished`.
- Scope transitions with `view-transition-name: none` or class-based (`view-transition-class` is Newly, 2025-10-14).
- Disable animations with `@media (prefers-reduced-motion: reduce) { ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; } }` — or simply don't call `startViewTransition`.
- `:active-view-transition` (Newly, 2026-01-13) can suppress pointer events during transition if needed; avoid blocking input.
- **Fallback:** if `document.startViewTransition` is missing, `update()` runs directly — the feature is additive by construction. Never make state depend on a transition finishing; await `transition.finished` only for cleanup, with a timeout or the non-transition path.

### Cross-document (2026-12-08)

```css
@view-transition { navigation: auto; }
```

Enables transitions between full page navigations on same-origin pages. Without support, navigation happens normally. Use for shared elements like a persistent header (same `view-transition-name` on both pages) and keep it subtle; don't assume it runs for every navigation (back/forward caching, bfcache, cross-origin).

---

## 8. Native behavior helpers

- **`inert`** (Widely): remove a subtree from focus and accessibility while keeping it visible; use for background content during custom overlays (modal dialog handles this itself).
- **`autofocus`** inside `<dialog>`/popover to pick the initial control.
- **`<search>`** landmark around search forms (label the input; give the form `role="search"` is implied by `<search>`).
- **`popovertarget` / `commandfor`** declarative triggers — no JS for simple open/close.
- **`<dialog>` `cancel`/`close` events**; **popover `toggle`/`beforetoggle`** events.
- **View Transition types** (`viewTransition.updateCallbackDone`, `transition.ready`, `transition.finished`) for cleanup only.
- **Navigation API** (Newly, 2026-01-13): only if building an SPA router; plain links + `popstate` work everywhere. Use with fallback or skip.
- **Speculation Rules API** (Limited): optional prefetch/prerender enhancement; never required for navigation.
- **`<template>` / declarative shadow DOM / `<slot>`**: for web components (see [modern-architecture.md](modern-architecture.md)).

---

## 9. Content-visibility and long pages

`content-visibility: auto` (Newly, 2025-09-15) with `contain-intrinsic-size` speeds up rendering of very long below-the-fold sections by skipping off-screen work.

```css
.long-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 720px;
}
```

- Use below the fold only; never on the first viewport, header, or anything with anchor targets/focusable content that must be discoverable.
- Verify find-in-page, anchor jumps, tab order, and accessibility tree. If in doubt, leave it out; it is an optimization, not a requirement.

---

## 10. Component checklist

For every interactive component:

- [ ] Native element or verified APG pattern; keyboard operable; focus visible; focus returns after overlays
- [ ] Works with JavaScript disabled for content and core navigation (enhancements degrade gracefully)
- [ ] States: default, hover, focus-visible, active, disabled, loading, empty, error, success as applicable
- [ ] Labels and ARIA state (`aria-expanded`, `aria-invalid`, `aria-current`, `aria-pressed`) kept in sync
- [ ] Newly/Limited features have a tested fallback
- [ ] Motion respects `prefers-reduced-motion`; no motion required for comprehension
- [ ] Touch targets ≥ 24×24 (44×44 preferred); works at 320px
- [ ] No layout shift when opening/closing states (reserve space / animate transform+opacity)
- [ ] Screen reader name, role, and value correct (spot-check)
