# Browser baseline — December 2026

Snapshot of [Baseline](https://web-platform-dx.github.io/web-features/) status pulled from the [Web Platform Dashboard API](https://api.webstatus.dev/v1/features) on **2026-12-17**. Baseline statuses move: re-check a feature at `https://webstatus.dev` or on MDN before making a launch decision on it.

## How to use the tiers

| Baseline status | Meaning | Rule for this bundle |
|---|---|---|
| **Widely available** | Supported by all major engines for at least 30 months | Use freely as a foundation. |
| **Newly available** | All major engines ship it, but support is younger than 30 months | Use with a graceful fallback. It must not be the only route to content or a core action. |
| **Limited availability** | Not yet available across all major engines | Progressive enhancement only, behind `@supports` or runtime feature detection. |

"Graceful fallback" means the page still works, content is visible, and the layout does not break if the feature is missing — not merely that no JavaScript exception is thrown.

---

## Widely available (safe foundation)

| Area | Feature | Baseline since |
|---|---|---|
| Cascade | Cascade layers (`@layer`) | 2022-03-14 |
| Selectors | `:has()` | 2023-12-19 |
| CSS syntax | Nesting | 2023-12-11 |
| Layout | Container queries (size) | 2023-02-14 |
| Layout | Subgrid | 2023-09-15 |
| Layout | Aspect ratio, scroll snap, logical properties | ≥ 2021 |
| Units | `svh`, `lvh`, `dvh` and other viewport unit variants | 2022-12-05 |
| Color | Oklab and OkLCh | 2023-05-09 |
| Color | `color-mix()` | 2023-05-09 |
| Color | `light-dark()` | 2024-05-13 |
| Color | `color-scheme`, `prefers-color-scheme` | 2020–2022 |
| Typography | `text-wrap: balance` | 2024-05-13 |
| Typography | Hyphenation (`hyphens`) | 2023-09-18 |
| Typography | `font-display`, font loading | 2020-01-15 |
| Components | `<dialog>` | 2022-03-14 |
| Forms | `:user-valid` / `:user-invalid` | 2023-11-02 |
| Accessibility | `:focus-visible` | 2022-03-14 |
| Preferences | `prefers-reduced-motion`, `prefers-contrast`, `forced-colors` | 2020–2022 |
| Media | Lazy-loading images/iframes, AVIF, `image-set()` | 2023–2024 |
| JS modules | Import maps, declarative shadow DOM | 2023–2024 |

## Newly available (use, with fallback)

| Area | Feature | Became Baseline | Fallback / guard |
|---|---|---|---|
| Scoping | `@scope` | 2026-03-24 | Plain class/descendant selectors in an `@supports` block |
| Components | Popover API | 2025-01-27 | `<details>` or a dialog; popover content must still be reachable |
| Components | `@starting-style` | 2024-08-06 | Transitions become instant; never gate visibility on animation |
| Components | `::details-content` | 2025-09-16 | Style the inner wrapper; content still shows without it |
| Components | Mutually exclusive `<details name="…">` | 2024-09-03 | Multiple sections may open; acceptable |
| Forms | `field-sizing: content` | 2026-06-16 | Fixed min-height/size; auto-growth is enhancement |
| Typography | `text-box` (`text-box-trim`) | 2026-08-18 | Normal line box metrics remain |
| Containment | `content-visibility` | 2025-09-15 | Content renders normally; pair with `contain-intrinsic-size` |
| Scrolling | `scrollbar-gutter`, `scrollbar-width`, `scrollbar-color` | 2024-12-11 to 2025-12-12 | Layout still shifts/uses default scrollbars gracefully |
| Color | Registered custom properties (`@property`) | 2024-07-09 | Values fall back to unregistered custom properties |
| Color | Relative color syntax | 2024-09-16 | Use `color-mix()` (Widely) instead |
| Color | `contrast-color()` | 2026-04-10 | Compute accessible text color in tokens/build step |
| Color | `backdrop-filter` | 2024-09-16 | Provide opaque background fallback |
| Container queries | Style queries | 2026-05-19 | Class/data-attribute variants |
| Container queries | Container name queries | 2026-05-07 | Size-based `@container` rules |
| Layout | Anchor positioning | 2026-12-08 | Absolutely positioned/static fallback; do not rely on it for core access |
| Motion | View Transitions (same-document) | 2025-10-14 | Update DOM directly if `document.startViewTransition` is missing |
| Motion | Cross-document view transitions | 2026-12-08 | Normal navigation; opt in with `@view-transition` |
| Motion | Scroll-driven animations | 2026-10-27 | Content fully visible without the animation; wrap in `@supports` |
| Motion | `view-transition-class`, `:active-view-transition` | 2025-10-14 to 2026-01-13 | Style by `view-transition-name` or skip |
| JS APIs | Navigation API | 2026-01-13 | Ordinary links and `popstate`/`hashchange` |
| JS APIs | JSON modules, multiple import maps | 2025-04-29 to 2026-12-08 | Standard module imports / single import map |
| JS APIs | Scoped custom element registries | 2026-10-27 | Global `customElements.define` |
| CSS values | `font-size-adjust`, `shape()`, `progress()` | 2024-07-25 to 2026-09-01 | Static values / path fallbacks |

## Limited availability (progressive enhancement only)

Do not let these carry core layout, navigation, or content. Feature-detect, and accept the fallback as a complete experience.

- `text-wrap: pretty` — use `balance` for headings and normal wrapping for body; `pretty` is an enhancement.
- `interpolate-size: allow-keywords` and `calc-size()` — height auto animations; content must be visible without them.
- `corner-shape` — decorative shape; plain `border-radius` fallback.
- CSS masonry / grid lanes — use subgrid, columns, or a flex/grid layout that works today.
- `reading-flow` — tab/DOM order must remain logical without it.
- Interest invokers (`interestfor`) — hover previews need a click/focus path.
- `::scroll-button()` and scroll markers — carousels need visible buttons/native scrollbars.
- Container scroll-state queries — sticky/scroll effects need a non-query fallback.
- Customizable `<select>` (`appearance: base-select`) — use `@supports (appearance: base-select)`; native select is the default.
- Element-scoped view transitions, anchor-positioning animations, `popover="hint"`.
- Speculation Rules API — Chromium-only navigation prefetch/prerender; ordinary links work unchanged.
- CSS module scripts, WebGPU, `color-contrast()`, `scroll-initial-target`.

---

## Feature selection rule

1. Write the user problem first ("the pricing table overflows on phones"), not the feature ("use container queries").
2. Check the feature's tier in this file. If it is Limited, pick a Widely available solution or treat the feature as optional polish.
3. For Newly/Limited features, write down the fallback and test the page with the feature disabled (delete the rule, toggle via `@supports`, or use a browser that lacks it).
4. Add `@supports` only where the base experience would otherwise break. Everywhere else, resilient CSS (progressive enhancement by default) is cleaner than a stack of guards.
5. Report the modern features you actually adopted, their tier, and their fallback.
