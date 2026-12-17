# Upgrade recipes

Concrete "detect → fix → verify" playbooks for the problems audits find most often. Each recipe is small enough to apply in a batch and verify in isolation. Deep standards live in [../../../shared/quality-floor.md](../../../shared/quality-floor.md) and [../../../shared/anti-slop.md](../../../shared/anti-slop.md).

---

## 1. Typography upgrade

**Detect:** default-looking font (Inter/Poppins/Space Grotesk/etc.) with no rationale; one flat scale; 80–120ch lines; headings wrap to orphans; tiny uppercase labels; 6+ font weights; faux bold; all caps everywhere.

**Fix**

- Pick 1–2 families for the subject (see [../../web-ui-standard/references/visual-system.md](../../web-ui-standard/references/visual-system.md)). Keep a brand face if it is distinctive and licensed.
- Define a fluid scale with `clamp()`: body 16–18px, 3–5 heading steps, one ratio. Limit weights to 2–3.
- Set body `line-height: 1.55`–`1.65` (serif slightly more), `max-inline-size: 65ch`, left-aligned.
- Headings: `line-height` 1.0–1.15, letter-spacing −0.01 to −0.03em for display sizes, `text-wrap: balance`.
- Replace tracked uppercase eyebrows with plain labels or remove them; if all-caps comes from the brand, keep it to nav/labels with sufficient size and spacing.
- Tables, prices, counters: `font-variant-numeric: tabular-nums`.

**Verify:** screenshot 375/1440 before/after; check wrapping at 320 and 200% zoom; no font file over budget; no layout shift on font swap.

---

## 2. Color and theme upgrade

**Detect:** purple/indigo gradients, slate + indigo defaults, pure black/white, five accents, unreadable muted text, dark mode that inverts only background, raw hex scattered everywhere.

**Fix**

- Build role tokens (`canvas`, `surface`, `ink`, `ink-muted`, `line`, `primary`, `primary-ink`, `accent`, semantic states, `focus`) in OKLCH; neutrals tinted toward the concept hue.
- Replace component-level hex with tokens. Use `color-mix(in oklch, …)` for tints/hover states.
- Check every text/background pair: body ≥ 4.5:1, large text ≥ 3:1, UI boundaries and focus ≥ 3:1. Fix by adjusting tokens, not one-off overrides.
- Dark theme: separate role values, elevated surfaces lighter, reduced chroma, weaker shadows; `color-scheme: light dark` + `light-dark()` or `[data-theme]` tokens. Persist manual toggle; respect system default.
- Remove decorative gradients unless brief-specific; if kept, ensure text over them has a solid scrim or sits outside.

**Verify:** contrast checker for all pairs in both themes; screenshot light/dark; no flash of wrong theme; focus ring visible on every surface.

---

## 3. Spacing, rhythm, and section padding

**Detect:** every section same padding; crowded cards with 12px gaps; arbitrary margins (`mt-[37px]`); sections touching or floating with no clear grouping; layout that feels like a stack of boxes.

**Fix**

- Introduce spacing tokens (4/8 scale) and `--section-y: clamp(3.5rem, 8vw, 8rem)`.
- Vary section rhythm by purpose: hero larger, proof tight, CTA focused. Alternate inset and full-bleed widths.
- Group related content with proximity; separate sections with space or a rule, not another box.
- Replace per-element margins with flex/grid `gap`; remove margin collapse hacks.

**Verify:** screenshot full page; check 320/768/1440; no single section overwhelmingly taller due to gaps; no override wars.

---

## 4. Hero and section order

**Detect:** centered hero with pill badge + gradient + two equal CTAs; hero does not say what the product is; generic section checklist; three feature cards; fake logo cloud; CTA bands repeated; FAQ filler.

**Fix**

- Rewrite the hero to answer what/who/why/next with real content. Choose a hero form from [../../web-ui-standard/references/layout-responsive.md](../../web-ui-standard/references/layout-responsive.md): statement + real artifact, object, editorial, utility, specimen list.
- Make the primary CTA specific and single; secondary is a text link.
- Reorder sections by the visitor's decision path; cut repeated arguments and filler.
- Replace feature cards with the content's best format: annotated screenshot/demo, comparison table, specimen rows, process sequence, data.
- Ensure the LCP element (hero image or headline) is in server HTML with priority.

**Verify:** five-second stranger test; keyboard path to hero CTA; mobile first viewport shows offer + action; before/after LCP.

---

## 5. Card soup to intentional layout

**Detect:** every block is a rounded bordered shadowed card; three-column grid for unrelated content; uniform 16–24px radius; icon + title + two lines repeated; cards inside cards.

**Fix**

- Inventory each "card" by its job. Convert non-interactive content to editorial blocks, lists, rows, or plain sections separated by space/rules.
- Keep cards for repeated comparable items or interactive objects. Vary internal layout by content type.
- Reduce radii to 1–3 tokens; remove shadows unless floating; border only when needed.
- Break the three-column habit: use 5/7 splits, staggered grids, tables, timelines, or full-bleed media for the sections that deserve it.

**Verify:** full-page screenshot no longer reads as identical boxes; static audit `uniform-radius` smell cleared; responsive behavior intact.

---

## 6. Navigation and header

**Detect:** nav hidden behind JS-only hamburger on desktop; no current-page state; mobile menu traps focus or breaks scroll; links wrap under logo; dropdowns not keyboard accessible; floating glass nav over content.

**Fix**

- Use semantic `<header>` + `<nav aria-label="Primary">` with a list of links. Mark current page with `aria-current="page"`.
- Show links directly on desktop when they fit; otherwise a button with `aria-expanded`/`aria-controls` and a disclosure panel. Native `<details>` can work for simple cases; a small JS toggle is fine if focus/scroll are managed.
- Mobile menu: move focus in, Escape closes, focus returns to trigger, background scroll locked without shift, close on navigation. Don't remove the menu button from the DOM when open.
- Make the header opaque enough for legibility; if sticky, add `scroll-padding-top` equal to its height.
- Replace hover-only dropdowns with button + popover (native or APG pattern).

**Verify:** keyboard-only open/close at 375 and 1440; no scroll jump when locking; zoom 200%; current page announced; anchor links not hidden under header.

---

## 7. Buttons, links, and CTAs

**Detect:** gradient/glow buttons, pill everything, "Get Started"/"Learn More" everywhere, button-looking links that don't navigate, `div` buttons, missing hover/focus/disabled states, tiny tap targets.

**Fix**

- Define button variants with a job: primary (main action), secondary (outline/tonal), tertiary (text), destructive. Consistent heights (≥ 44px touch), padding, radius token.
- Use `<button type="button|submit">` for actions and `<a href>` for navigation. Never nest interactive elements.
- Label actions specifically ("Request a sample close", "Save changes"). Keep action names consistent with resulting confirmations.
- Add `:hover`, `:focus-visible`, `:active`, `[disabled]` / `[aria-disabled]`, loading state. Minimum 24×24 target, 44×44 preferred.
- Remove decorative arrows unless direction matters; one arrow style at most.

**Verify:** Tab/Enter/Space on every control; disabled styles readable; 320px layout; click areas not overlapping; no dead links.

---

## 8. Forms

**Detect:** placeholder-only labels, no error messages or generic "Invalid input", labels not associated, no `type`/`autocomplete`, validation only on submit and wipes fields, no loading/success state, missing `fieldset` for groups.

**Fix**

- Visible `<label for>` for every control; placeholders only as examples. Group with `<fieldset>`/`<legend>`. Use correct `type`, `autocomplete`, `inputmode`.
- Native constraint attributes + `:user-invalid`/`:user-valid` styling; server-side validation always. Show inline messages linked with `aria-describedby`, `aria-invalid`.
- Error summary at top on submit with links to fields; preserve values; focus the summary or first invalid field.
- Submit button: loading + disabled duplicate submit; success state via `role="status"` or confirmation view; keep error copy actionable.
- For multi-step flows: show progress, allow going back without losing data.

**Verify:** submit empty, invalid, valid; keyboard-only; screen reader announces labels and errors; 320px; no data loss on error; paste allowed.

---

## 9. Empty, loading, error, and success states

**Detect:** blank area when no data; spinner forever; generic "Something went wrong"; toast says "Success!"; 404 is default server page; no offline/error handling for failed fetch.

**Fix**

- Add explicit states to every data view and async action: empty (explain + action), loading (skeleton stable in layout or short text), error (what failed, what to do, retry, data preserved), success (what happened next).
- Use `role="status"` for polite announcements, `role="alert"` sparingly. Confirmations mirror the action name.
- Build a real 404 and 500 page within the site shell with useful links.

**Verify:** throttle network, force errors, test empty datasets, test success; keyboard and screen reader hear status; no layout shift when states swap.

---

## 10. Images, media, and icons

**Detect:** missing `alt`, no dimensions (CLS), multi-MB hero, no responsive sizes, unsplash/placeholder services, mixed icon families, icon fonts, autoplay video with sound.

**Fix**

- Real images from the workspace; art-direct crops with `<picture>` if needed. Replace placeholders with real assets or designed typographic/graphic fallbacks.
- Add `alt` (or `alt=""` for decorative), `width`/`height`, `loading="lazy"` below fold, `fetchpriority="high"` + no lazy on LCP image, `decoding="async"`.
- Convert to AVIF/WebP with `srcset`/`sizes`; enforce hero budget; compress.
- Replace icon font with inline SVG sprite; one family/stroke; hide decorative SVG from AT; icon-only controls get accessible names.
- Video: no autoplay sound; captions/transcript; facade for embeds.

**Verify:** Lighthouse image/LCP/CLS checks; network sizes; alt audit; icons align at 16/20/24; no broken image icons.

---

## 11. Fonts

**Detect:** Google Fonts `<link>` for 4 families × 6 weights; invisible text during load; layout jumps on font swap; unused weights; no fallback stack.

**Fix**

- Reduce to ≤ 2 families / ≤ 4 woff2 files; self-host subset variable fonts where licensing allows.
- `font-display: swap` for body, `optional` for display if appropriate; preload only critical first-viewport faces with `crossorigin`; add fallback metrics (`size-adjust`, `ascent-override`, `descent-override`) or framework font tooling.
- Ensure fallback stack has similar metrics and the layout doesn't shift.

**Verify:** network font count/bytes; LCP text paint; CLS; visual check at slow network; license files present.

---

## 12. JavaScript bloat and INP

**Detect:** whole page client-rendered with blank HTML; heavy animation/carousel/date libraries for simple needs; huge hydration bundle; long tasks on load/interaction; third-party scripts blocking render; non-passive scroll listeners.

**Fix**

- Move content to server/static HTML; hydrate only interactive islands.
- Replace JS solutions with native HTML/CSS: `<details>` for accordions, `<dialog>` for modals, popover for non-modal panels, CSS scroll snap for simple carousels, container queries for resize behavior, form validation attributes.
- Dynamically import heavy widgets on interaction; lazy-load below-fold sections; facade third-party embeds.
- Break long tasks (`scheduler.yield()` / `setTimeout`), keep handlers light, use passive listeners, remove unused dependencies.
- Measure initial JS and long tasks before/after.

**Verify:** Lighthouse TBT/INP; DevTools Performance long tasks; interaction test on throttled mobile; no hydration warnings; content visible with JS disabled for content pages.

---

## 13. Accessibility remediation

**Detect:** `audit-site` errors; Lighthouse/a11y violations; keyboard traps; no visible focus; missing labels/alt; low contrast; zoom blocked; div buttons; missing landmarks/headings.

**Fix in this order**

1. **Blockers:** viewport zoom, keyboard traps, non-functional keyboard controls, missing form labels, missing `lang`/`title`, contrast on body/buttons, content hidden from AT.
2. **Semantics:** landmarks, single H1, heading order, button vs link, lists, labels/fieldsets, table headers.
3. **Focus:** `:focus-visible` styles everywhere; dialogs/popovers move, contain, and return focus; sticky header offset (`scroll-padding-top`).
4. **Forms:** error identification, suggestions, summary, `aria-invalid`/`aria-describedby`, preserve input.
5. **Widgets:** replace custom JS widgets with native or APG-compliant patterns; keep ARIA state in sync.
6. **Media/motion:** alt text, captions, reduced-motion, forced-colors, pause controls.
7. **Zoom/reflow:** fix fixed heights, overflowing text, tables at 320px.

**Verify:** re-run automated tools, then manual keyboard, 200% zoom, 320px reflow, reduced motion, accessibility tree, and a screen-reader spot-check if available. Record residual issues honestly.

---

## 14. Metadata, social, and SEO

**Detect:** duplicate/missing titles; missing descriptions; no OG image; missing favicon; no canonical; no sitemap/robots; client-only content; generic headings; no structured data; broken internal links.

**Fix**

- Unique title (~≤ 60 chars) + description (120–155 chars) per page, written for humans.
- Canonical URL, OG/Twitter tags with absolute 1200×630 image, favicon/manifest, theme-color.
- Server-render primary content; ensure `<h1>` and heading order; descriptive internal link text; alt text.
- Add `sitemap.xml`, `robots.txt`, `noindex` on private/thank-you/search pages.
- Add JSON-LD only for visible content (Organization/LocalBusiness, Article, Product, Event, BreadcrumbList).
- 301 redirects for any changed URL; fix all internal links.

**Verify:** view source (not just DOM) for meta/canonical/JSON-LD; validate JSON-LD; crawl key links; check status codes; OG preview debugger if available.

---

## 15. Responsive and mobile fixes

**Detect:** horizontal scroll at 320px; clipped hero; nav missing on mobile; tiny tap targets; fixed heights; unreadable tables; `h-screen`; text overlap on zoom; images distorting.

**Fix**

- Add/verify viewport meta. Replace `h-screen` with `min-height: 100svh`/`100dvh` or content height.
- Use `clamp()` type/spacing; `min()`/`minmax()` grids; `max-inline-size: 100%` images; `overflow-wrap: anywhere` for long strings in constrained containers.
- Tables: scroll container with `tabindex="0"` + `aria-label`, stacked rows at narrow container widths, or prioritized columns.
- Make the mobile nav real (visible/disclosure with focus management).
- Increase target sizes; add safe-area padding for fixed bars; use `scrollbar-gutter: stable` where needed.
- Test zoom 200% and reflow at 320px.

**Verify:** widths 320/375/414/768/1024/1280/1440/1920; no horizontal page scroll; all actions reachable; visual check on real phone if possible.

---

## 16. Performance rescue: LCP, CLS, INP

**Detect/measure first:** Lighthouse mobile; identify LCP element, CLS sources, longest tasks, largest transfers.

**LCP**

- Serve HTML from server/static; reduce TTFB (caching/CDN).
- LCP image: `<img>` or `<picture>` in initial HTML, compressed AVIF/WebP with `srcset`, `fetchpriority="high"`, never lazy; preload only if CSS background or discovered late.
- Eliminate render-blocking CSS/JS/fonts on the critical path.
- If LCP is text, load fonts faster (self-host, preload, `font-display: swap`) or use a fast fallback face.

**CLS**

- Dimensions on images/video/iframes; reserve space for injected banners/ads/consent; don't insert content above the fold.
- Font fallback metrics; avoid `content-visibility` above fold; animations must use transform/opacity, not layout properties.
- Avoid late layout shifts from scrollbar appearing (`scrollbar-gutter: stable`).

**INP**

- Reduce JS (see recipe 12); split long tasks; defer non-critical work; use event delegation and passive listeners.
- Show immediate feedback on interaction (pressed state, optimistic UI) before heavy work; don't block the main thread on submit.

**Verify:** same Lighthouse profile before/after; field data if available; re-check after deploy; record numbers in the report.

---

## 17. CSS cleanup and modern adoption

**Detect:** 5,000-line global CSS with `!important` wars, unused styles, duplicated breakpoints, inconsistent z-index, legacy float layout, browser-specific hacks; or the opposite — utility soup with no tokens and repeated section markup.

**Fix**

- Tokenize colors, spacing, type, radii, z-index first.
- Introduce `@layer reset, tokens, base, layout, components, utilities;` so specificity is predictable; remove `!important` where layers solve the conflict.
- Find dead CSS (coverage tool or search); delete unused selectors and components after verifying.
- Replace float/clearfix hacks with grid/flex; use container queries for component responsiveness; nesting for readability (not deep chains); `:has()`/`:is()`/`:where()` for cleaner state selectors — all Widely available (see [../../../shared/browser-baseline.md](../../../shared/browser-baseline.md)).
- Adopt Newly/Limited features only with fallbacks; follow [../../web-ui-modern/SKILL.md](../../web-ui-modern/SKILL.md) when installed.
- Keep a single source of tokens; do not introduce a second design system.

**Verify:** visual regression at key pages; `audit-site`; CSS size change; no unstyled states; tests/build pass.

---

## 18. Copy slop removal

**Detect:** filler phrases from the anti-slop list; generic CTAs; invented stats; no clear offer; lorem ipsum; "Welcome to…" heroes.

**Fix**

- Rewrite hero, section headings, CTA labels, feature copy, footer blurb, meta title/description, error/empty states.
- Replace each vague claim with a mechanism, number with source, or delete it.
- Align action names across the flow.
- Mark facts needing user confirmation as `[TODO: …]`; never invent legal, medical, or financial claims.

**Verify:** read aloud; static audit `slop-copy` clean (or justified); user-facing copy has no placeholders; five-second test passes.
