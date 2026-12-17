# Interaction and accessibility

Accessibility is not a final audit; it is the set of decisions that make every interaction work for keyboard, screen reader, touch, zoom, and motion-sensitive users. Build it in from the first component. Thresholds and the full release checklist live in [../../../shared/quality-floor.md](../../../shared/quality-floor.md).

---

## 1. Semantic HTML first

- **Landmarks:** `<header>`, `<nav aria-label="Primary">` (name navigation if there is more than one), `<main id="main">`, `<aside>` for complementary content, `<footer>`. Wrap sections in `<section aria-labelledby="…">` when they have a heading worth navigating to.
- **Headings:** one `<h1>` per page; descend in order (`h2` → `h3`); never pick a heading level for its size — style it with classes.
- **Buttons vs links:** `<button type="button">` performs an action (open dialog, toggle, submit); `<a href="…">` navigates to a URL. Never put a button inside a link, or make a `div` clickable.
- **Lists and tables:** navigation and repeated items are lists; tabular data uses `<table>` with `<caption>`, `<th scope>`, and proper headers. Don't use tables for layout.
- **Forms:** every control has a `<label for>`; groups use `<fieldset>`/`<legend>`; use real `<input type>`; wrap in `<form>` so Enter submits and autofill works.
- **Native widgets first:** `button`, `details`/`summary`, `dialog`, popover, `select`, `input`. Only build a custom widget when native cannot meet the design need, and then follow the ARIA Authoring Practices pattern exactly.

---

## 2. Keyboard and focus

### Baseline

- Every interactive element is reachable with Tab in visual reading order. Use DOM order, not positive `tabindex`.
- Visible focus indicator on all interactive elements via `:focus-visible` (not `:focus` alone, so mouse clicks don't show rings). Style it with a 2px+ outline and offset, using a color that reaches ≥ 3:1 against the adjacent background:

```css
:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 3px;
  border-radius: 2px; /* only if needed to avoid clipping */
}
```

- Do not remove outlines without a stronger replacement. If a component clips outlines (overflow hidden), use `outline-offset` negative or an inset box-shadow focus ring.
- `scroll-padding-top` on `html` equal to the sticky header height, so focused elements and anchor targets are not hidden behind sticky headers (WCAG 2.4.11).
- No keyboard traps. If a widget traps focus (dialog, menu), Escape closes it and focus returns to the trigger.
- Disabled controls are skipped by Tab; prefer `aria-disabled="true"` when the control must stay discoverable, and explain why it is disabled.

### Keyboard patterns to implement

| Widget | Keys |
|---|---|
| Button / link | Enter (and Space for buttons) activates |
| Disclosure (`details`/`summary` or button + region) | Enter/Space toggles; `aria-expanded` kept in sync |
| Modal dialog (`<dialog>.showModal()`) | Focus moves inside; Tab cycles within; Escape closes; focus returns to invoker |
| Non-modal popover | Button opens/closes; Escape closes; focus moves sensibly; light-dismiss does not lose unsaved work |
| Menu button | Enter/Space/ArrowDown opens; ArrowUp/Down moves; Home/End; Enter activates; Escape closes and returns focus |
| Tabs | Left/Right arrows move, Home/End; active tab `aria-selected`; panel `role="tabpanel"` labelled by the tab; only active tab in tab order |
| Tooltip | Appears on hover **and** focus; dismissible with Escape; stays while hovered; not the only place critical info exists |
| Combobox / autocomplete | Follow the APG combobox pattern; announce result counts; don't steal focus |
| Custom slider / drag | Provide keyboard equivalents (arrows, PageUp/Down, Home/End) and a click/tap alternative (WCAG 2.5.7) |

If time is short, the native `<dialog>` and popover API cover most overlay needs with built-in focus and Escape handling.

---

## 3. Forms

- Persistent visible `<label>`; placeholder is an example, never the label. Existing text never disappears on focus.
- `autocomplete` tokens on identity, address, contact, and payment fields (`name`, `email`, `tel`, `street-address`, `postal-code`, `country`, `cc-number`, `cc-exp`, `cc-csc`, `username`, `current-password`, `new-password`, `one-time-code`). Use `inputmode` for numeric or telephone entry.
- Required/optional: mark consistently; if most fields are required, mark the optional ones instead. Explain the convention before the form when it is not obvious.
- Constraints: use native attributes (`required`, `type`, `minlength`, `pattern`, `min`, `max`, `step`) for instant feedback, plus `:user-invalid` / `:user-valid` styling so errors don't appear before interaction. Always validate on the server as well.
- `novalidate` only when you implement equally good or better accessible validation yourself.
- Error handling:
  - Identify the field in text, say what is wrong, and suggest how to fix it.
  - Show a summary at the top of the form on submit, with links to each invalid field; move focus to the summary.
  - Set `aria-invalid="true"` and `aria-describedby` pointing to the message; the message should be near the field.
  - Preserve all entered values; never reset the form on error.
  - Do not rely on red borders or red text alone.
- Do not time out users silently. If a session expires, warn and allow extension (WCAG 2.2.1).
- Confirm before destructive or costly submissions; show progress and prevent duplicate submits.
- After success, move focus to a confirmation heading or announce it via `role="status"` so screen reader users know the outcome.

---

## 4. Dialogs, popovers, menus, and overlays

- **Modal dialog:** use the native `<dialog>` with `showModal()`. It provides focus containment, Escape, backdrop, and top-layer rendering. Label it with `aria-labelledby` (title) and optionally `aria-describedby`. Put `autofocus` on the most useful initial control (not the close button unless it is the only control). Return focus to the invoker on close. Do not nest dialogs.
- **Popover:** use the popover API for non-modal menus, filter panels, and tooltips-with-content. Light dismiss and Escape come for free. Style `:popover-open`; use anchor positioning as a progressive enhancement (see modern skill).
- **Menus:** use `role="menu"` only for application-style command menus, not for site navigation or forms. Site nav lists are ordinary lists of links.
- **Tooltips:** appear on hover and focus, dismiss on Escape, remain while the pointer is over them, and are not the sole carrier of essential information. On touch, provide another way.
- **Backdrop click:** for modal dialogs, don't close on backdrop click if unsaved input would be lost; confirm or disable.
- **Scroll locking:** when opening a modal/drawer, lock background scroll without layout shift; restore scroll position on close.
- **Status messages:** toasts use `role="status"` (polite) or `role="alert"` only for urgent errors. They should not steal focus. Make sure they remain long enough to read; provide a way to dismiss.

---

## 5. ARIA rules

1. **No ARIA is better than bad ARIA.** Prefer native elements.
2. Don't add redundant roles (`role="button"` on `<button>`, `role="navigation"` on `<nav>`).
3. Keep state in sync: `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-checked`, `aria-current`, `aria-invalid`, `aria-disabled`.
4. Use `aria-controls` only when the controlled element exists and the relationship is meaningful.
5. Accessible names come from visible text where possible. Icon-only controls need `aria-label` or visually hidden text.
6. Hide decorative SVGs from assistive tech (`aria-hidden="true" focusable="false"`), or provide `<title>` and `role="img"` when they carry meaning.
7. Never use `aria-hidden="true"` on focusable elements or on content the user needs.
8. Live regions must exist in the DOM before text is inserted; otherwise updates may not be announced.
9. `aria-label` on a `<div>` does nothing; use proper roles or native landmarks.

---

## 6. Visual accessibility

- Contrast ratios: 4.5:1 normal text, 3:1 large text and UI boundaries/focus (see [quality-floor.md](../../../shared/quality-floor.md)).
- Do not lock zoom; test at 200% text zoom and 400% page zoom (320px reflow). Use relative units for type and spacing.
- Ensure text spacing overrides (1.5 line-height, 2× paragraph spacing, 0.12em letter-spacing, 0.16em word-spacing) don't clip labels or headings.
- Support `prefers-contrast: more` by strengthening muted text and borders where feasible.
- Support `forced-colors: active`: don't remove borders or outlines that define controls; use `CanvasText`, `ButtonText`, `Highlight`, `GrayText` system colors where appropriate; test with browser forced-colors emulation.
- Color must never be the only signal (links in body text need underline or a clear non-color cue; errors need text/icon; chart series need patterns/labels or direct annotation).
- Respect `prefers-reduced-motion: reduce`: remove parallax, large transforms, autoplay, smooth-scrolling, and scroll-driven movement. Opacity-only fades or instant changes are fine. Never make content's visibility depend on an animation.
- Avoid flashing more than three times per second; avoid rapid zoom or spinning that cannot be stopped.

---

## 7. Images, media, and data visualization

- `alt` describes purpose in context. Decorative images: `alt=""`. Images of text are avoided; if unavoidable, the text is also in the accessible name or nearby.
- Charts: provide a short text summary, a data table or downloadable CSV, and direct labels where possible. Don't encode categories by color alone.
- Video with audio: captions (WCAG 1.2.2 AA), audio description where visuals carry information; transcripts for audio-only content. No autoplay with sound. Custom players need keyboard support and visible controls.
- Animated GIFs and looping video need pause controls if they run longer than five seconds and move alongside content.

---

## 8. Touch, pointer, and target sizes

- Targets ≥ 24×24 CSS px minimum; 44×44 recommended for touch. Increase hit area with padding or a pseudo-element rather than only enlarging the visual.
- Space targets when they are small so a finger cannot hit two at once.
- Do not rely on hover to reveal essential actions; provide focus/tap equivalents.
- Support both `pointer: coarse` and `pointer: fine`; don't disable tap highlight or `touch-action` without an alternative.
- Drag actions (sliders, sortable lists, carousels) need a click/keyboard alternative.

---

## 9. Testing procedure

Automated tools catch only a subset. Do the manual pass.

1. **Static:** run `node ../../scripts/audit-site.mjs <project>` for missing alt/labels/lang/title/viewport issues.
2. **Automated runtime:** Lighthouse Accessibility or axe DevTools if available; treat violations as leads, not a complete audit. A 100 score is not conformance.
3. **Keyboard-only:** unplug the mouse. Tab from page load to the end: skip link, nav, main content, forms, footer. Activate every control. Open/close every overlay. Check focus is always visible and never lost behind sticky UI. Check focus returns after closing overlays.
4. **Screen reader spot-check:** VoiceOver (Safari/macOS) or NVDA (Firefox/Windows) or Orca if available. Confirm page title, landmarks, heading outline, form labels, error announcements, dialog name, and one full core flow.
5. **Zoom/reflow:** 200% text and 400% page zoom at 1280px; check 320px layout, no clipping, no two-dimensional scrolling except data tables.
6. **Preferences:** emulate `prefers-reduced-motion: reduce`, `forced-colors: active`, dark theme, and 200% text spacing.
7. **Content:** run the copy pass in [content-ux.md](content-ux.md), including errors, empty states, and alt text.
8. **Record** what you checked and any remaining failures in the handoff. Do not claim WCAG conformance from a single tool score.
