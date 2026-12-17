# Quality floor

The minimum bar for every page built or upgraded with this bundle. "The design is nice" is not a release criterion. These are measurable and must be verified, not assumed. Framework features never lower the floor.

---

## 1. Semantics, content, and metadata

- Valid `<!doctype html>`, `<html lang="…">`, `<meta charset="utf-8">` first, viewport meta without `user-scalable=no` or `maximum-scale=1`.
- One `<h1>` per page; heading levels descend in order; headings describe their sections instead of "Features" / "Why us".
- Landmarks: `<header>`, `<nav>` (named if more than one), `<main id="main">`, `<footer>`. Sections that need names use `aria-labelledby`.
- A skip link as the first focusable element.
- Unique `<title>` (roughly ≤ 60 characters) and meta description (roughly ≤ 155 characters) on every page.
- Open Graph and Twitter card tags with an absolute image URL (1200×630). Favicon set. Canonical URL on indexable pages.
- No lorem ipsum, no placeholder links (`href="#"`), no falsely labeled sample claims.
- 404 page and error states exist and are useful.

---

## 2. Accessibility — WCAG 2.2 AA

### Perceivable

- **Contrast (1.4.3 / 1.4.11):** body text ≥ 4.5:1; large text (≥ 24px, or ≥ 18.66px bold) ≥ 3:1; UI components, focus indicators, and meaningful graphics ≥ 3:1. Recheck in both themes.
- **Not by color alone (1.4.1):** errors, status, links, chart series, and selected states carry text, icon, underline, or shape as well.
- **Text resize (1.4.4) and reflow (1.4.10):** usable at 200% text zoom and at 320 CSS px equivalent width (400% zoom at 1280px) without two-dimensional scrolling, except for genuine data tables, maps, or video.
- **Text spacing (1.4.12):** no clipped content when line-height is 1.5×, paragraph spacing 2×, letter spacing 0.12em, word spacing 0.16em.
- **Meaningful images** have descriptive `alt`; decorative images use `alt=""`; icon-only controls have an accessible name; complex images (charts, diagrams) are explained nearby.
- **Media:** captions for prerecorded video with audio (1.2.2 AA), audio description where needed; no autoplay audio.

### Operable

- Every interactive control is reachable and operable by keyboard in a logical order (2.1.1, 2.4.3). No keyboard traps.
- Visible `:focus-visible` indicator on every interactive element, including inside custom widgets. Focus is not hidden behind sticky headers or footers (2.4.11).
- Target size: at least 24×24 CSS px, with 44×44 preferred for touch (2.5.8). Spacing between small targets is adequate.
- Dragging actions have a single-pointer alternative — click, tap, or form input (2.5.7).
- No scroll-jacking; moving content that auto-starts and lasts over 5 seconds can be paused, stopped, or hidden (2.2.2). Nothing flashes more than three times per second.
- Custom widgets follow the WAI-ARIA Authoring Practices pattern: role, states, properties, keyboard keys, and focus return.

### Understandable

- Labels and instructions are visible and persistent; placeholders are examples, not labels (3.3.2).
- Errors identify the field, say what is wrong in plain language, and suggest a fix (3.3.1, 3.3.3). Errors are announced and linked to fields.
- Consistent help and navigation placement across pages (3.2.6). Previously entered information is not requested twice in a flow without a reason (3.3.7).
- Authentication allows paste and password managers; no cognitive-test-only login (3.3.8).
- No unexpected context changes on focus or input.

### Robust

- Native elements first: `<button>`, `<a>`, `<details>`, `<dialog>`, `<dialog>`-based modals, popover API, real `<form>` controls.
- ARIA only when native cannot express it; no fake buttons from `<div>`; `aria-expanded`, `aria-controls`, `aria-selected`, `aria-current` kept in sync.
- Status messages (saved, added to cart, form submitted) exposed with `role="status"` / `aria-live="polite"`; assertive announcements only when urgent.
- Accessibility tree checked with a browser accessibility inspector or screen reader for every core flow.

### Motion and preferences

- `@media (prefers-reduced-motion: reduce)` removes parallax, large transforms, autoplaying animation, and smooth-scroll effects. Opacity-only fades or instant state changes are acceptable fallbacks.
- `@media (prefers-contrast: more)` strengthens borders and muted text where supported.
- `@media (forced-colors: active)` keeps controls visible (respect system colors, don't remove outlines/borders needed for boundaries).
- Content is fully available if an animation or modern feature is unsupported.

---

## 3. Responsive behavior

Test these widths on every page: **320, 375, 414, 768, 1024, 1280, 1440, 1920** CSS px, plus 200% text zoom.

- No horizontal scrolling of the page at 320px; wide tables and code samples scroll inside their own labelled region.
- Fluid headings and spacing via `clamp()`; no text clipping, overlap, or orphaned controls at any width.
- `min-height: 100svh` / `100dvh` instead of `h-screen` for viewport-height sections.
- Tap targets ≥ 44×44 where practical; touch and pointer both work. Hover is never the only way to reach content or actions.
- Content respects safe-area insets on notched devices (`env(safe-area-inset-*)`) for fixed bottom bars.
- Mobile navigation traps focus correctly, closes with Escape, restores focus to the trigger, and locks background scroll without layout shift.
- Images use `aspect-ratio`, `width`/`height`, and `object-fit`; they never distort or cause layout shift.

---

## 4. Interaction and states

Every interactive component defines and has been tested in these states:

| State | Requirement |
|---|---|
| Default | Visible affordance, correct semantics, keyboard focusable |
| Hover | Feedback only where pointer exists; not the only way to discover an action |
| Focus-visible | Clear ring with ≥ 3:1 contrast against adjacent colors; offset so it isn't clipped |
| Active / pressed | Immediate visual or tactile response |
| Disabled | Visibly disabled and removed from tab order; a reason is available nearby if not obvious |
| Loading | Shows progress without shifting layout; prevents duplicate submission; respects reduced motion |
| Empty | Explains what will appear and offers the action to start |
| Error | Says what went wrong, what to do next, and preserves user input |
| Success | Confirms what happened and what happens next |

- No dead buttons, no `href="#"`, no fake search, no non-functional filters.
- Forms validate on the client for feedback and on the server for truth. Never lose entered data on error.
- Destructive actions name the consequence and offer undo or confirmation proportional to risk.
- Dialogs and popovers: focus moves in, stays inside, Escape closes, focus returns to the trigger.

---

## 5. Performance budgets

Field targets (Core Web Vitals, 75th percentile, mobile):

| Metric | Good | Needs work | Poor |
|---|---|---|---|
| LCP | ≤ 2.5 s | 2.5–4.0 s | > 4.0 s |
| INP | ≤ 200 ms | 200–500 ms | > 500 ms |
| CLS | ≤ 0.1 | 0.1–0.25 | > 0.25 |

Starter budgets for a content or marketing page — tighten for repeat visits, loosen only with a measured reason:

- **HTML:** ≤ 30 KB compressed for the initial document.
- **CSS:** ≤ 60 KB gzip, single blocking stylesheet or critical CSS inlined. No long `@import` chains.
- **JavaScript:** ≤ 170 KB gzip initial for content sites; ≤ 300 KB gzip for app shells. Prefer 0 KB for pages that are content plus native controls.
- **Fonts:** ≤ 2 families, ≤ 4 `woff2` files, ≤ 180 KB total; subset; preload only the faces used in the first viewport.
- **Images:** AVIF/WebP with fallbacks and `srcset`/`sizes`; hero ≤ 200 KB where quality allows; no single image over 500 KB without justification; lazy-load below the fold.
- **Third parties:** none blocking render; analytics deferred; embeds (maps, video, social) behind a facade.
- **Requests:** minimal critical path; preconnect only to origins needed for the first screen.

Verification requirements:

- LCP element identified and prioritized (`fetchpriority="high"`, not lazy-loaded). Hero text not blocked by web fonts.
- Explicit `width`/`height` or `aspect-ratio` on images, video, embeds, and ad slots. Font fallback metrics adjusted (`size-adjust`, `ascent-override`, `descent-override`) or `font-display: optional` for display faces.
- Long tasks broken up; event handlers light; heavy widgets loaded on interaction or idle.
- Test on a throttled mobile profile (Slow 4G / 4× CPU) or with Lighthouse mobile. Report lab and field numbers separately and honestly.

---

## 6. SEO and discoverability

- Crawlable HTML content — primary copy and links are in the document, not injected only after client hydration.
- Descriptive, unique titles and meta descriptions; one H1 matching search intent; logical H2/H3.
- Clean, stable URLs; lowercase, hyphenated slugs. Maintained 301 redirect map for changed URLs.
- `sitemap.xml` and `robots.txt` for public sites. `noindex` on thank-you, preview, and account pages.
- Canonical URLs; Open Graph image; Twitter card.
- Structured data (`Organization`, `WebSite`, `Article`, `Product`, `LocalBusiness`, `Event`, `FAQPage` where appropriate) validated before launch. Do not add markup for content that is not visible.
- Internal links use descriptive anchor text; every image that carries meaning has alt text.
- Localized pages set `lang` and `hreflang`; directionality set for RTL.

---

## 7. Security and privacy basics

- No secrets, API keys, or private tokens in client code or the repository.
- External links that open a new tab use `rel="noopener noreferrer"` (or `noopener`). Do not use `target="_blank"` for internal navigation.
- All user-provided content is escaped by default; avoid `innerHTML`; sanitize any HTML that must be rendered.
- HTTPS everywhere; no mixed content. A Content-Security-Policy is recommended for production.
- `npm audit` / dependency review before launch; pin lockfiles; remove abandoned packages.
- Consent and analytics follow applicable privacy rules; no tracking pixels loaded before consent where required.

---

## 8. Browser support

- Default target: **Baseline Widely available** features may be used freely.
- **Baseline Newly available** features need graceful fallback and cannot be the only route to content or a core action. See `shared/browser-baseline.md`.
- **Limited availability** features are progressive enhancement only, guarded by `@supports` or runtime feature detection.
- Test in Chromium, Firefox, and WebKit at least once before launch. If a browser tool is unavailable, state that the check was not performed.

---

## Definition of done

Tick every item or state explicitly why it does not apply:

- [ ] Brief and design direction recorded (e.g. `DESIGN.md`); direction passes the swap, screenshot, and one-accessory tests.
- [ ] Real content in place; every interaction works; no dead links or placeholder copy.
- [ ] Semantic structure, headings, landmarks, skip link, metadata, social image, favicon.
- [ ] Keyboard-only walkthrough passes; focus visible everywhere; dialogs/popovers manage focus.
- [ ] Contrast, 200% zoom, 320px reflow, reduced motion, forced colors checked.
- [ ] All component states designed and tested; forms validate client and server side.
- [ ] Widths 320–1920 and 200% text checked; no overflow or clipping.
- [ ] Performance budgets and Core Web Vitals measured on mobile; LCP element prioritized; CLS source addressed.
- [ ] SEO metadata, sitemap/robots (public site), structured data where relevant.
- [ ] `node scripts/audit-site.mjs <project>` shows zero errors; remaining smells are deliberate choices.
- [ ] Final report lists concept, what was built, how to run it, checks performed, and known limitations.
