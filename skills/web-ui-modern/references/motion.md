# Motion

Motion is a design material: it explains what changed, confirms what the visitor did, and carries continuity between states. Most modern sites use too much of it, on the wrong properties, for no reason. This file covers the decision framework, the CSS/JS techniques and their Baseline fallbacks, and the tests to run before shipping.

Tiers come from [../../../shared/browser-baseline.md](../../../shared/browser-baseline.md).

---

## 1. What motion is for

Use motion for one of three jobs:

1. **Feedback** — the control responded. Hover, press, toggle, focus, copy, save. Fast: 100–200ms.
2. **Continuity** — something moved, expanded, appeared, or was replaced, and the visitor should understand where it came from or went. Overlays, drawers, accordions, route changes, shared-element transitions, drag-and-drop reordering. 180–400ms.
3. **A story moment** — one deliberate, subject-specific moment that makes the page memorable and communicates an idea (a ledger line drawing itself, a roast curve plotting, a map zooming to a location, a product assembling). At most one per page, never blocking content, always dismissible/skippable by `prefers-reduced-motion`.

If an animation doesn't do one of these three jobs, cut it.

### Slop motion — do not ship by default

- Fade-and-slide-up on every section as it scrolls into view.
- Hover scale/translate/lift on every card and button.
- Infinite logo marquees, animated gradient blobs, aurora backgrounds.
- Cursor-follow spotlight/glow effects on cards.
- Preloader with a percentage counter; typewriter headlines; counters ticking up; text that reveals word-by-word on every heading.
- Parallax on every image; scroll-jacking; horizontal hijacks.
- Animated grain, flickering neon, infinite shimmer skeletons that never resolve.
- Motion as a substitute for hierarchy or content.

These are the current default AI/portfolio look. If a brief genuinely calls for one of them (e.g. a launch site for a motion studio), make it the story moment, tie it to a real idea, and make it performant and accessible.

---

## 2. Tokens

```css
:root {
  --dur-fast: 120ms;   /* hover, press, focus */
  --dur-base: 200ms;   /* toggles, small reveals */
  --dur-slow: 320ms;   /* overlays, drawers, view transitions */

  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);      /* enter */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* move / morph */
  --ease-spring: linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1); /* optional, subtle */
}
```

- Elastic/spring easings only for small playful elements; they feel wrong on functional overlays. Default to ease-out on entry, ease-in on exit, ease-in-out for morphs.
- Exit animations should be faster than entries (about 60–70% of the duration).
- Keep durations tokenized so the whole site feels coherent.

---

## 3. CSS transitions (the default tool)

```css
.btn {
  transition:
    background-color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out),
    transform var(--dur-fast) var(--ease-out);
}
.btn:active { transform: scale(0.98); }

@media (prefers-reduced-motion: reduce) {
  .btn { transition-property: background-color, border-color, color; }
  .btn:active { transform: none; }
}
```

- Animate **`transform` and `opacity`** (compositor-friendly). `color`, `background-color`, `border-color`, `box-shadow`, `filter` are acceptable in small areas. `clip-path` and `mask` are okay for reveals; avoid animating `width`, `height`, `top`, `left`, `margin`, `padding`, `font-size` (layout cost) except tiny, non-critical cases.
- Don't put `transition: all`. List properties explicitly so unrelated state changes don't animate by accident.
- Hover transitions only under `@media (hover: hover) and (pointer: fine)` when the effect would stick on touch devices.
- `will-change: transform` only on elements that are about to animate, and remove after; don't blanket it across lists.
- Prefer transitioning to/from a real state (`[data-state="open"]`, `:popover-open`, `[open]`) rather than JS-driven style toggles.

---

## 4. `@starting-style` — entry animations for top-layer and `display` changes (Newly, 2024-08-06)

`@starting-style` defines the values an element starts from when it first becomes rendered (including when it goes from `display: none` to visible, or enters the top layer as a popover/dialog). Without it, those elements can't transition in.

```css
/* Dialog: fade + slight scale in; backdrop fades */
dialog {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition:
    opacity var(--dur-base) var(--ease-out),
    transform var(--dur-base) var(--ease-out),
    overlay var(--dur-base) allow-discrete,
    display var(--dur-base) allow-discrete;
}
dialog:not([open]) { opacity: 0; transform: translateY(0.5rem) scale(0.98); }

@starting-style {
  dialog[open] { opacity: 0; transform: translateY(0.5rem) scale(0.98); }
}

dialog::backdrop {
  background: rgb(0 0 0 / 0);
  transition:
    background-color var(--dur-base) var(--ease-out),
    overlay var(--dur-base) allow-discrete,
    display var(--dur-base) allow-discrete;
}
dialog[open]::backdrop { background: rgb(0 0 0 / 0.5); }
@starting-style {
  dialog[open]::backdrop { background: rgb(0 0 0 / 0); }
}
```

- `allow-discrete` lets `display` and `overlay` (top-layer) animate so exit transitions actually run before the element disappears.
- **Popover version:** `.panel:popover-open { … }` with `@starting-style { .panel:popover-open { … } }`.
- **Fallback:** unsupported browsers ignore `@starting-style`; the element appears/disappears instantly. That is a complete experience. Never delay `display`/visibility or hide content waiting for an animation.
- Keep distances small (4–12px) and durations ≤ 320ms; top-layer animations should feel immediate, not theatrical.
- A reusable pattern: only animate `opacity` and `transform`; apply `prefers-reduced-motion` by reducing to opacity-only or none.

---

## 5. View Transitions (Newly)

Covered with markup in [modern-components.md](modern-components.md#7-view-transitions-newly). Motion guidance:

- **Same-document:** `document.startViewTransition(update)`. Default is a cross-fade; name shared elements for morphing. Keep durations 200–350ms. For directional transitions (list → detail), set `view-transition-name` only on the transitioning element and clear it when finished.
- **Customize:** `::view-transition-old(name)` / `::view-transition-new(name)` (animations), `::view-transition-group(name)` (position/size), `::view-transition-image-pair(name)` (isolation). Use `animation-duration` and easing tokens.
- **Cross-document:** `@view-transition { navigation: auto; }` plus matching `view-transition-name` on persistent elements. Test with slow navigation; disable on `prefers-reduced-motion`.
- **Reduced motion:** either skip calling `startViewTransition` or set `::view-transition-*` animations to `none` in a media query. The DOM update happens either way.
- **Never** wait on `transition.finished` to enable controls or save state; cleanup only, with a `try/finally` or timeout.
- Keep only a few named elements; too many concurrent morphs look chaotic and increase cost.

---

## 6. Scroll-driven animations (Newly, 2026-10-27)

CSS scroll-driven animations tie keyframes to scroll progress (`scroll()`) or an element's position in the viewport (`view()`) without JavaScript or scroll listeners. **Enhancement only**: the page must be complete, readable, and functional when the animation doesn't run.

### Progress indicators (safe, useful)

```css
@supports (animation-timeline: scroll()) {
  .reading-progress {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
    block-size: 3px;
    background: var(--accent);
    transform-origin: 0 50%;
    scale: 0 1;
    animation: progress linear both;
    animation-timeline: scroll(root block);
  }

  @keyframes progress { to { scale: 1 1; } }
}
```

### Reveal on view (optional; content visible without it)

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 35%;
    }
    @keyframes reveal {
      from { opacity: 0; transform: translateY(1.5rem); }
      to   { opacity: 1; transform: none; }
    }
  }
}
```

- **Critical rule:** base styles must leave `.reveal` at `opacity: 1; transform: none`. The animation lives only inside `@supports (animation-timeline: view())` + `prefers-reduced-motion: no-preference`, so unsupported or reduced-motion environments show content normally. Never write `.reveal { opacity: 0 }` in base CSS and rely on scroll to reveal it.
- Don't use reveals on more than one or two element types; repeat the same modest reveal per section is exactly the wallpaper pattern to avoid. Consider reveals only for one story section or a sequence of media plates.
- Scrub-linked effects (`animation-timeline: scroll()` with `animation-range`) are good for header condensing, progress bars, and diagram annotations; keep them subtle and test CPU.
- Scrolling must never be hijacked: don't use JS to pin/translate the page; use native scroll.
- Debug with Chrome DevTools' Animations panel (scroll-driven section).

---

## 7. JavaScript animation

- Prefer CSS for state transitions; reach for JS for orchestration CSS can't express (measuring FLIP, sequencing with data, canvas/WebGL).
- Web Animations API (`element.animate(keyframes, options)`) is built in; no library needed for simple imperative animation. Use `fill: "both"` carefully and clean up with `.cancel()`/`.finished`.
- If using an animation library (Motion, GSAP, etc.), only when the project already has it or the story moment justifies the weight. Import only what is used; respect `prefers-reduced-motion` at the top.
- Use `requestAnimationFrame` for visual updates; never animate in scroll/resize handlers without rAF; passive listeners for scroll/touch.
- Keep tap/click feedback instant: show pressed state synchronously before expensive work (INP).

---

## 8. Reduced motion, contrast, and vestibular safety

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
  /* Keep small color/opacity transitions where they aid comprehension */
}
```

- The blanket rule above is a safety net, but the **preferred approach** is per-component: replace large transforms/parallax/scroll-linked movement with opacity-only or instant changes; remove autoplay, marquees, and smooth scrolling entirely.
- `scroll-behavior: smooth` must be inside `@media (prefers-reduced-motion: no-preference)`.
- No flashing more than 3 times per second; no zooming/vibrating effects that can't be stopped. Any motion lasting over 5 seconds that starts automatically must have pause/stop (WCAG 2.2.2).
- No content hidden until animation runs; no animation that blocks input or delays the primary action.
- Respect `prefers-contrast: more` and `forced-colors: active` — don't rely on subtle motion-only state cues; ensure the static states are distinct.

---

## 9. Performance

- Target 60 fps on a mid-range phone; animate `transform` and `opacity`; promoted layers are fine in small numbers, not for every list item.
- Monitor INP: transitions shouldn't compete with input handlers; avoid long tasks on load while hero animations run.
- Test with 4× CPU throttle; scroll-driven and view-transition effects are the most likely to jank.
- Avoid animating large blurred layers (`filter: blur`) and big `backdrop-filter` areas; they are expensive on mobile.
- `content-visibility: auto` can host animations in off-screen sections, but don't animate hidden content and expect it to be in sync.
- Measure before and after with DevTools Performance; report what was checked.

---

## 10. Motion review checklist

- [ ] Every animation has one of the three jobs (feedback / continuity / one story moment)
- [ ] No fade-up-on-scroll on every section; no infinite marquees/blobs/cursor glow/preloader/typewriter unless it is a deliberate, brief-specific moment
- [ ] Durations and easings come from tokens; exits are fast
- [ ] Hover motion only under `hover: hover`; pressed state immediate
- [ ] Top-layer animations use `@starting-style`; fallback is instant show/hide
- [ ] View transitions correct: unique names, cleanup, fallback = direct DOM update, no control depends on `finished`
- [ ] Scroll-driven rules live inside `@supports (animation-timeline: …)` and `prefers-reduced-motion: no-preference`; content is visible without them
- [ ] `prefers-reduced-motion: reduce` verified: no parallax, transforms, autoplay, or smooth scroll
- [ ] No flash > 3Hz; auto-playing motion > 5s can be paused/stopped
- [ ] No layout-property animation on large elements; INP and scroll performance checked
- [ ] JavaScript animation only where CSS can't do it; libraries justified
- [ ] Animation never hides content, blocks input, or delays the primary action
