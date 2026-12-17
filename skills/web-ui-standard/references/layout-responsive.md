# Layout and responsive design

Layout is the strongest hierarchy tool on a page. Before reaching for a card grid, decide what each section must make obvious.

---

## 1. Start from the content skeleton

1. Write the section list and the single job of each section (inform, prove, compare, reassure, convert).
2. For each section, choose the **format that fits the content**, not the default component:
   - Sequence over time → timeline or numbered steps (numbering is justified here)
   - Comparison → table or side-by-side specimen rows
   - Set of peers → list/grid, only boxed if items need boundaries
   - One strong claim → large statement type, pull quote, or full-bleed image
   - Place → map, floor plan, photo, address block with hours
   - Product → real screenshot with callouts or an interactive demo
   - Numbers → big figure + unit + context/source, or chart with axis and annotation
   - Process / system → diagram
   - Catalog → index with filters, dense rows, images at consistent ratio
3. Vary density and width: not every section spans the same grid or uses the same padding.

---

## 2. Grids and composition

### Core structure

- Use a 12-column grid for editorial/marketing layouts, 6 columns for compact layouts, or a simple two-track definition for split pages. CSS Grid handles all of these with `minmax()` and named areas.
- Set **content max widths per content type** rather than one global wrapper:

```css
:root {
  --measure: 65ch;        /* prose */
  --width-prose: 44rem;
  --width-editorial: 78rem;
  --width-wide: 90rem;
  --gutter: clamp(1rem, 4vw, 3rem);
}

.wrap {
  inline-size: min(100% - 2 * var(--gutter), var(--width-editorial));
  margin-inline: auto;
}

.full-bleed {
  inline-size: 100vw;
  margin-inline: calc(50% - 50vw);
}
```

- Prefer `inline-size`/`margin-inline` logical properties for components that may be reused in RTL contexts.
- Use named grid lines or areas when the composition is asymmetric; avoid positional `grid-column: 3 / span 7` scattered without comments.

### Composition devices (use one or two as the signature)

- **Asymmetric split:** e.g. 5/7 or 4/8 columns, with display type on the narrower side and artifact/evidence on the wider side.
- **Editorial overlap:** type or caption slightly overlapping an image plate, with spacing that keeps both readable.
- **Sticky rail:** a narrow column (section index, title, summary) stays while the wide column scrolls through detail. Disable sticky on short viewports if it clips.
- **Full-bleed plate:** edge-to-edge image or color field between inset text sections. Creates rhythm and emphasis.
- **Specimen rows:** each item is a row with name, facts, image, action — denser and more distinctive than identical cards.
- **Index/catalog:** filterable list or table for many items; details on demand.
- **Bento:** only when items genuinely differ in size and importance; make the grid reflect that hierarchy instead of equal boxes with arbitrary spans.
- **Horizontal sequence:** for genuinely sequential media. Ensure keyboard access, scroll snap, visible controls, and no hover-only navigation; never hide the only path to content in a horizontal scroller without alternative.

### Section rhythm

- Alternate wide/inset, light/dark-enough-to-separate, dense/airy. You don't need a background change per section; spacing and width alone create rhythm.
- Do not give every section the same `padding-block` and the same heading + eyebrow + three cards structure.
- Let the hero be the loudest moment; quiet the sections around it. A mid-page section can be the loud one instead if the story calls for it (e.g. a product demo).
- End with the next action in context — a CTA band, a form, or a direct link — not a generic final card.

### When to use a card

Use a card when the item is (a) interactive as a whole, (b) repeated and comparable, or (c) needs separation from a noisy background. Otherwise use space, alignment, and rules. If you use cards, vary the internal layout by content type and limit radius/border/shadow combinations.

---

## 3. Hero and first viewport

The first viewport must answer: **what is it, who is it for, why should I care, what do I do next?**

Hero options, choose from the subject:

- **Statement hero:** a strong headline + one sentence + primary action, with a real artifact beside or below it (screenshot, data, product image).
- **Object hero:** the product, place, or work dominates; type sits in a clear, high-contrast area.
- **Editorial hero:** publication-like masthead with date/issue/context, lead story, secondary links.
- **Utility hero:** a working input/search/query/calculator is the hero (for tools and APIs).
- **Specimen/list hero:** for catalogs, menus, or marketplaces: show the actual items immediately.

Avoid by default: centered heading with a pill badge, two gradient buttons, and an abstract 3D illustration. Avoid `h-screen`; use `min-height: min(100svh, …)` or let content decide. If the hero fills the viewport, make sure the next section peeks or a scroll cue is present without hiding content.

---

## 4. Responsive strategy

### Principles

- **Mobile-first CSS.** Base styles for the narrow layout, then `@media (min-width: …)`.
- **Breakpoints follow content**, not devices. Useful starting points: `36rem` (576px), `48rem` (768px), `64rem` (1024px), `80rem` (1280px). Add one only when the layout actually breaks.
- **Fluid before breakpoints:** `clamp()` for type and spacing, `min()`/`max()` for widths, `repeat(auto-fit, minmax(min(100%, 18rem), 1fr))` for grids, `flex-wrap`.
- **Container queries for components** so the same component works in a sidebar, a modal, or a wide page:

```css
.card-list { container-type: inline-size; }

@container (min-width: 40rem) {
  .card { grid-template-columns: 12rem 1fr; }
}
```

- **Viewport height:** use `svh` for stable mobile height, `dvh` when content should track dynamic toolbars. Avoid `100vh` for full-screen sections on mobile.
- **Text scaling:** don't lock containers to pixel heights. Use `min-height` instead of `height`. Test 200% zoom and long translations.
- **Touch targets:** 44×44 CSS px where practical; at minimum 24×24 with spacing (WCAG 2.5.8).
- **Safe areas:** use `env(safe-area-inset-bottom)` for sticky bottom bars and fixed controls on notched devices.
- **Overflow:** long unbroken strings (URLs, emails, code) need `overflow-wrap: anywhere` or `word-break: break-word` constrained to their container. Wide tables/code live in `overflow-x: auto` regions with `tabindex="0"` and an accessible name.
- **Images:** `display: block; max-inline-size: 100%; block-size: auto;` and explicit `aspect-ratio`; use `srcset`/`sizes` for resolution switching and `<picture>` for art-direction crops.

### Tables and data on small screens

Choose deliberately:

1. **Scroll region** with a sticky first column when comparison across rows still matters.
2. **Stacked record cards** below a container breakpoint, using `data-label` or a definition-list layout.
3. **Priority columns**: hide secondary columns below a breakpoint and expose them in an expandable row.

Never let a table force the whole page to scroll horizontally. Never convert dense financial data into unreadable cards without labels.

### Navigation

- Desktop: visible links or a compact menu; current page indicated with `aria-current="page"` and a visual mark. Don't hide all navigation in a hamburger on wide screens.
- Mobile: a menu button with `aria-expanded`, `aria-controls`; focus moves into the menu, Escape closes it, focus returns to the button; background scroll is locked without shifting layout (`scrollbar-gutter: stable` or padding compensation).
- Sticky headers: keep them short; use `scroll-padding-top` on `html` to match so anchor targets are not hidden.
- Headers with few links don't need a drawer at all — let links wrap or show a compact row.
- Footer: practical structure (contact, location, legal, sitemap groups), not four columns of filler links.

---

## 5. App and dashboard layouts

- Lead with the primary task and the data needed for it. Resist walls of equal KPI cards; show a hierarchy: primary metric with context/trend, secondary metrics smaller, with units and comparison periods.
- Navigation: sidebar for many sections, top bar for few; collapse to a drawer on narrow screens with focus management. Keep keyboard shortcuts as an enhancement, never the only path.
- Tables: sticky headers, sortable columns with `aria-sort`, filters that show active state and a clear-all, pagination or virtualization for large sets (preserve scroll and focus), row selection with a clear bulk-action bar.
- Empty states explain what will appear and how to create the first item. Error states say what failed and offer retry. Loading uses layout-stable skeletons or progress, not endless spinners.
- Density: use a spacing scale with a compact mode only if power users need it. 12–16px cell padding, tabular numerals, right-aligned numbers.
- Dialogs for focused tasks, drawers for details, inline expansion for quick edits. Don't nest modals.
- Charts have titles, axes, units, legends, and text alternatives; color is never the only series encoding.

---

## 6. Stacking and overflow

- Tokenize z-index. Avoid `z-index: 9999`.
- `isolation: isolate` on sections that create stacking contexts for overlays or blend effects.
- `overflow: clip` can prevent accidental scrollbars from decorative overflow; `overflow: hidden` creates a scroll container that can clip focus rings and popovers — prefer clip or fix the overflow source.
- Test dropdowns/popovers near viewport edges; use native popover + anchor positioning with fallback where appropriate (see modern skill).

---

## 7. Responsive verification

For each page, capture and inspect these widths: **320, 375, 414, 768, 1024, 1280, 1440, 1920** px, plus browser zoom 200% at 1280px (equivalent to a 640px reflow viewport). Check:

- [ ] No horizontal scroll of the page at 320px.
- [ ] Headline wrapping is sensible (no single-word orphan lines, no clipped descenders).
- [ ] Tap targets, sticky bars, and drawers work at 320–414px.
- [ ] Navigation and focus order remain logical; skip link works.
- [ ] Images crop/fit intentionally at each breakpoint.
- [ ] Tables, code blocks, and long strings scroll inside their containers.
- [ ] Dark mode, reduced motion, forced colors still hold.

---

## 8. Layout anti-patterns to catch in review

- Every section wrapped in the same `max-width` with the same vertical padding.
- Three-column card grids used for unrelated content types.
- A bento grid with no size hierarchy (every tile is equal in importance).
- Centered hero with badge + gradient + two equal CTAs, repeated on every page.
- Sidebar-based dashboard where a single-column task view would be clearer.
- `h-screen` sections; fixed pixel heights on text containers.
- Decorative overflow that creates an accidental horizontal scrollbar.
- Cards inside cards; radii inside radii with mismatched geometry.
- Hover-only navigation or controls on touch devices.
