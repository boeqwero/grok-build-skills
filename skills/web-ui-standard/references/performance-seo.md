# Performance, rendering, and SEO

Fast pages feel intentional; slow pages feel broken no matter how good the design is. Treat performance metrics and metadata as part of the visual design, not an afterthought.

---

## 1. Measure what matters

Core Web Vitals field targets at the 75th percentile (mobile):

| Metric | Good | What usually causes it |
|---|---|---|
| **LCP** (Largest Contentful Paint) | ≤ 2.5 s | Slow server, unoptimized hero image, render-blocking CSS/JS, late-discovered hero, web font blocking text |
| **INP** (Interaction to Next Paint) | ≤ 200 ms | Long JavaScript tasks, hydration cost, heavy third-party scripts, slow event handlers |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | Images/embeds without dimensions, late-injected banners/ads, font swaps without metrics, content inserted above existing content |

Also watch **TTFB** (≤ 0.8 s is a useful diagnostic), total bytes, request count, and long tasks. Report lab numbers (Lighthouse, throttled) and field numbers (CrUX/RUM) separately; they measure different things. "Lighthouse 100" does not prove field performance.

Starter budgets live in [../../../shared/quality-floor.md](../../../shared/quality-floor.md).

---

## 2. Rendering strategy

- **Default to static or server-rendered HTML** for content, marketing, docs, and catalog pages. The browser should receive meaningful HTML before JavaScript runs.
- **Client-side rendering only** for app shells that genuinely need it (authenticated, highly interactive tools), and even then server-render or prerender the first meaningful view if possible.
- **Islands / partial hydration** for mostly static pages with a few interactive widgets: ship JavaScript only to the widgets that need it.
- **Streaming SSR** for slow data: send the shell and fast content first, then stream slower regions with reserved space.
- Don't block the first paint on analytics, chat widgets, cookie banners, or A/B-testing scripts. Load them after interaction/idle and reserve space if they render UI.

---

## 3. Images

- Use modern formats: **AVIF** first, **WebP** fallback, original JPEG/PNG only if needed (all widely supported now). Keep originals optimized; run compression at build time.
- Always set `width` and `height` attributes (or CSS `aspect-ratio`) so space is reserved. Use CSS `object-fit` for crops.
- Responsive sources:

```html
<picture>
  <source
    type="image/avif"
    srcset="hero-640.avif 640w, hero-1280.avif 1280w, hero-1920.avif 1920w"
    sizes="(min-width: 64rem) 60rem, 100vw">
  <img
    src="hero-1280.webp"
    srcset="hero-640.webp 640w, hero-1280.webp 1280w, hero-1920.webp 1920w"
    sizes="(min-width: 64rem) 60rem, 100vw"
    width="1280" height="800"
    alt="…"
    fetchpriority="high"
    decoding="async">
</picture>
```

- **Priority:** the likely LCP image gets `fetchpriority="high"` and must **not** be lazy-loaded. Everything below the first viewport gets `loading="lazy"` and `decoding="async"`. Use `loading="eager"` explicitly for the hero if there is any chance a global lazy rule catches it.
- Don't lazy-load everything by default; it delays the LCP element. Don't use `content-visibility: auto` on the first viewport or on elements containing anchor targets/accessible content that must be discoverable.
- Avoid layout-shifting `background-image` heroes when an `<img>` with `srcset` works; `<img>` gets format negotiation and priority hints.
- Use an image CDN or build-time resizing when available. Provide a designed fallback (color block, typographic treatment) rather than a broken-image icon.
- Icons: inline SVG for a small set; otherwise one sprite. Don't ship an entire icon font.

---

## 4. Fonts

- Budget: at most **two families**, **four `woff2` files**, roughly ≤ 180 KB total. Prefer variable fonts when shipping multiple weights.
- **Self-host** for performance and privacy (and to avoid third-party connection setup), unless the brief requires a hosted service. Keep the license file.
- Subset to used characters/scripts. Use `unicode-range` for multiple scripts.
- Preload only the font files used in the first viewport, with `crossorigin`:

```html
<link rel="preload" href="/fonts/display-var.woff2" as="font" type="font/woff2" crossorigin>
```

- `font-display: swap` for body fonts; `optional` for display faces when a flash of unstyled text would be more damaging than a fallback for slow connections.
- Reduce CLS from font swaps by adjusting fallback metrics (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`) via `@font-face` or your framework's font tooling.
- Use `font-optical-sizing: auto` where the face supports it.

---

## 5. CSS

- Keep CSS lean: remove unused frameworks/components, avoid shipping an entire utility library for three classes, and don't duplicate design tokens.
- One blocking stylesheet (or critical CSS inlined + the rest loaded asynchronously). Avoid `@import` chains inside CSS — they serialize downloads.
- Modern CSS can replace JavaScript: container queries instead of resize listeners, `:has()` for state-based styling, `dialog`/popover instead of overlay libraries, CSS scroll snap instead of carousel JS where sufficient, `details` instead of accordion JS, view transitions for state changes.
- `content-visibility: auto` with `contain-intrinsic-size` can speed up long lists/off-screen sections, but test scrolling, find-in-page, and accessibility.
- Avoid `@layer` bloat and deep selector lists; keep specificity flat.
- Inline tiny critical CSS for single-page static sites; otherwise rely on caching and hashed asset names.

---

## 6. JavaScript and interaction responsiveness (INP)

- Ship **zero JavaScript by default** for content; add it only for interactions native HTML cannot cover.
- Use `<script type="module">` (deferred). Avoid parser-blocking synchronous scripts in `<head>`.
- Code-split by route/interaction; dynamically import heavy widgets (maps, editors, charts, date pickers) when the user opens them.
- Break up long tasks: yield with `scheduler.yield()` where available or `setTimeout(…, 0)`/`requestIdleCallback`; use `requestAnimationFrame` for visual updates.
- Keep event handlers light. Use passive listeners for `touchstart`/`wheel`/`scroll` (`{ passive: true }`). Debounce/throttle only where the handler is expensive.
- Prefer event delegation over binding hundreds of listeners. Clean up listeners and observers with `AbortController` on unmount.
- Avoid hydrating static parts of the page. If using React/Vue/Svelte, use server components/islands where the framework supports them and keep client components small.
- Third parties: load analytics after consent/idle, embed maps and videos behind a click-to-load facade (poster + play button), and self-host critical libraries.
- Avoid heavy animation libraries for simple transitions; CSS does hover/focus/reveal/state transitions better and cheaper.
- Web workers for genuinely CPU-heavy work (parsing, image processing, large data transforms).

---

## 7. Caching, headers, and delivery

- Hashed static assets: `Cache-Control: public, max-age=31536000, immutable`. HTML: short cache or revalidate. Use a CDN.
- Enable Brotli/gzip compression. Use HTTP/2 or HTTP/3 where available.
- `preconnect` only to critical origins (max a handful); `dns-prefetch` for optional ones. Don't preload unused fonts/images.
- Early Hints (`103`) can help on supported CDNs; don't rely on it.
- Security headers: HTTPS, HSTS (once verified), `X-Content-Type-Options: nosniff`, a sensible `Content-Security-Policy`, `Referrer-Policy`. See [../../../shared/quality-floor.md](../../../shared/quality-floor.md).

---

## 8. SEO foundations

- **Crawlable content:** primary copy, headings, links, and structured data must be in the server-rendered HTML. Infinite scroll needs paginated URLs or "load more" links that are crawlable.
- **Titles and descriptions:** unique per page, specific, human-written (see [content-ux.md](content-ux.md)).
- **Heading structure:** one H1 matching the page topic; logical H2/H3 that reflect content.
- **URLs:** lowercase, hyphenated, stable, descriptive; avoid IDs/session parameters. Maintain 301 redirects when URLs change.
- **Canonicals:** self-referencing canonical on indexable pages; parameterized or duplicate views point to the canonical.
- **Sitemap and robots:** `sitemap.xml` for public pages, `robots.txt` allowing crawlable assets and pointing to the sitemap. Don't block CSS/JS that renders content. Use `noindex` on private/thank-you/search-result pages.
- **Open Graph / Twitter cards:** title, description, absolute image URL (1200×630), URL, type. Check with a preview debugger if available.
- **Structured data (JSON-LD):** add only for visible content. Common types: `Organization`/`LocalBusiness` (name, logo, address, hours, contact), `WebSite` + `SearchAction`, `Article`/`BlogPosting` (author, datePublished, image), `Product` + `Offer`, `Event` (dates, location, offers), `BreadcrumbList`, `FAQPage` only for real Q&A visible on the page. Validate with a schema validator.
- **Internationalization:** `lang` per page, `hreflang` alternates with `x-default`, localized URLs, translated metadata, logical CSS properties for RTL.
- **Local SEO:** consistent name, address, phone; embedded map or directions; accurate hours with timezone; `LocalBusiness` data.
- **Performance is SEO:** Core Web Vitals and mobile usability are ranking and conversion factors. Don't chase keyword density; write for the user.

---

## 9. Pre-launch verification

- [ ] LCP element identified; it is in the initial HTML and prioritized. Measure mobile Lighthouse (throttled).
- [ ] Images have dimensions, responsive sources, modern formats, correct loading priority; hero image size within budget.
- [ ] Fonts: count and weight within budget, preload only critical faces, no invisible text blocking, fallback metrics considered.
- [ ] Initial JS within budget; no hydration errors; no unused library; third parties deferred/facaded.
- [ ] CLS measured; no layout shift from images, embeds, fonts, or injected banners.
- [ ] TTFB/caching headers verified with `curl -I` on the deployed URL.
- [ ] Console has no errors or failed requests; network tab shows no surprising third-party calls.
- [ ] Metadata, canonical, sitemap/robots, structured data, OG image verified on the deployed build (not only locally).
- [ ] Lighthouse scores recorded honestly with date, URL, and device profile.
