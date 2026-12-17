# Modern architecture

How to choose rendering, CSS/JS structure, and tooling for a site built with the current platform. The goal is the **least architecture that meets the brief**: fast by default, easy to maintain, and using browser features instead of dependencies.

---

## 1. Default posture

1. **HTML first.** Meaningful content is in server-rendered or static HTML before JavaScript runs.
2. **Zero JavaScript is the starting budget.** Add JS only for behavior HTML/CSS cannot express. Every script must justify its bytes and its interaction cost.
3. **Progressive enhancement.** Core content, navigation, and forms work without JS where the architecture allows. Enhancements layer on top and never gate content.
4. **Static by default.** Content, marketing, docs, portfolio, menus, catalogs: prerender to static HTML. Use a server only for what needs runtime data, auth, or personalization.
5. **Dependencies are a last resort.** No UI kit, icon set, animation library, CSS framework, or state manager by default. Use the platform; add a library when it clearly saves more than it costs.
6. **Respect the host project.** In an existing codebase, work with its framework, conventions, and build tool. Modernization is incremental.

---

## 2. Rendering strategies

| Strategy | Use when | Watch out |
|---|---|---|
| **Static HTML/CSS** (hand-written or generated) | Small sites, landing pages, docs, portfolios, microsites; no build or a tiny build | Templating for shared head/nav (use server includes, static-site generator, or a small build step) |
| **Static site generator (SSG)** | Many content pages, Markdown/MDX, i18n, taxonomies | Keep the theme clean; don't ship a heavy SPA bundle for static content |
| **SSR with hydration (framework)** | Apps needing auth, personalization, dashboards, or heavy interactivity | Hydration cost; server/client boundary bugs; keep client components minimal |
| **Islands / partial hydration** | Mostly content with a few interactive widgets (search, filters, calculator, cart) | Fewer off-the-shelf tools; hydrate only the widget |
| **Streaming SSR** | Slow data; shell can render before data resolves | Reserve layout space to avoid CLS; handle errors per region |
| **SPA** | Authenticated tools after login where SEO and first-paint content aren't the concern | Blank first paint; routing/accessibility; still prerender the shell/marketing pages |
| **Hybrid / prerender + client data** | Content shell static, live data fetched on the client (status, prices, availability) | Show loading/error/empty states with stable layout; stale data disclosure |

Decision questions:

- Does the page need to be found in search? → It must be prerendered/SSR.
- What does the first viewport need to show? → Server HTML.
- Which parts actually change on interaction? → Only those get JavaScript.
- Is the data per-user or live? → Fetch after load or stream, with reserved space and states.

For a **new content site with no framework requirement**, static HTML + CSS + tiny progressive enhancement scripts is the modern choice — no build tool required. Use native ES modules and plain CSS (nesting, `@layer`, custom properties all work without a compiler). Add a build step only when you need: templating across many pages, JS dependencies bundled, TypeScript/JSX, optimized images, or deployment conventions.

---

## 3. CSS architecture

### Layers and files

```css
/* styles.css */
@layer reset, tokens, base, layout, components, utilities;
@import "./reset.css" layer(reset);
/* ... or link each file with layer() in HTML */
```

For plain projects, prefer multiple `<link rel="stylesheet">` files (parallel download, HTTP/2) or one small bundled CSS. Avoid `@import` chains: each `@import` inside CSS serializes network requests. If you must split CSS, link files directly in HTML:

```html
<link rel="stylesheet" href="/css/tokens.css">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/site.css">
```

(Order matters; unlayered CSS follows source order. With `@layer` declarations in each file, order is controlled by the first layer statement.)

### Structure

- **tokens.css** — custom properties: color roles (light/dark), type scale, space, radii, shadows, durations/easing, z-index, container sizes.
- **base.css** — reset, base typography, focus-visible defaults, form element base, reduced-motion/forced-colors guards.
- **layout.css** — wrappers, grids, flow/stack utilities, header/footer/sidebar patterns.
- **components/** — one file per component when it grows beyond a few rules (button, dialog, card, field, nav). Use nesting to keep it local; avoid global element selectors beyond base.
- **pages/** — only for page-specific compositions that don't belong to a component.

### Rules

- No CSS-in-JS runtime unless the project already uses it; prefer plain CSS or the framework's compiled CSS approach.
- No utility-class soup duplicating a design system. A small set of layout utilities is fine; token-based component classes scale better. If the project uses Tailwind (existing), configure tokens in its theme, avoid default palette/radius/shadow defaults, and keep components for recurring patterns.
- Logical properties (`inline-size`, `margin-inline`, `padding-block`, `inset-inline-start`) for RTL-ready components.
- Use `@layer` to neutralize third-party CSS (e.g. `@layer vendor`).
- Keep specificity flat: `:where()` for base, single class for components, state via `:has()`/`[data-state]`/pseudo-classes. No ID selectors for styling, no `!important` except utilities/safety overrides.

---

## 4. JavaScript architecture

### Modules and delivery

- `<script type="module" src="/js/app.js"></script>` is deferred by default; no bundler needed for a few files.
- **Import maps** (Widely) resolve bare specifiers in the browser when you need a module URL mapping; multiple import maps are Newly — single map is the baseline.
- Keep total JS small (budgets in [../../../shared/quality-floor.md](../../../shared/quality-floor.md)). Dynamic `import()` for heavy widgets on interaction (maps, editors, charts, pickers).
- No global namespace; each component module exports an `init(root)` and queries its own elements via `data-*` hooks. Use `AbortController` to clean listeners.
- Prefer built-in features over polyfills/libraries:
  - Dialogs/popovers/details/forms: native (see [modern-components.md](modern-components.md))
  - View Transitions: native with `if ("startViewTransition" in document)` guard
  - Search/filter on small data: plain DOM filtering; large data: server or a small worker
  - Dates/numbers: `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.RelativeTimeFormat`, `Intl.ListFormat`; `<input type="date">`; Temporal API is still not Baseline — use `Intl` and `Date` (or a tiny library) unless Temporal is guarded.
  - Clipboard, share, URLs, observers: Web APIs (`navigator.clipboard` with a fallback/selection, `IntersectionObserver`, `ResizeObserver` when CSS queries don't apply, `URL`, `URLSearchParams`, `structuredClone`).
  - Scheduling: `scheduler.yield()` where available for long tasks; fall back to `setTimeout(0)`; `requestIdleCallback` for idle work.
  - State: URL query/hash + form controls are the real app state; a tiny store module (plain object + pub/sub or event target) covers most needs. Add a state library only for genuinely complex apps already using one.
  - Routing: for SPA-like behavior use the Navigation API with History API fallback, or just links + server routes. Don't fake it if plain navigation works.

### Progressive enhancement pattern

```js
// Mark JS as available so enhancement-only styles can apply
document.documentElement.classList.add("js");

const dialog = document.querySelector("#invite-dialog");
document.querySelectorAll("[data-open-invite]").forEach((btn) => {
  btn.addEventListener("click", () => dialog.showModal());
});
```

- Base HTML should work without the JS file. Load JS at the end or as `type="module"`; don't let a script failure break content.
- Avoid `innerHTML` with user/server data; use `textContent`, `createElement`, `<template>`, or sanitize explicitly.
- Handle errors at the network boundary and show the designed error state.

### Security & privacy defaults

- Escape all dynamic text; sanitize any HTML; CSP recommended in production; `rel="noopener noreferrer"` on `target="_blank"`; HTTPS only; no secrets in client code.
- Third-party scripts: none by default; consent-gated analytics; facade for embeds; `integrity` for CDN scripts if used.
- Permissions (geolocation, notifications, clipboard) asked in context with a reason.

---

## 5. Web components

Use custom elements when you need a reusable, encapsulated interactive widget across pages or frameworks without a framework runtime. Don't wrap static content in custom elements.

- **Light DOM custom elements** are simplest: class extends `HTMLElement`, `customElements.define("ledger-chart", …)`, render into normal DOM; style from global CSS/layers. Prefer this unless shadow encapsulation is actually needed.
- **Shadow DOM** isolates styles and DOM; use for widgets embedded in unknown style environments or with complex internal structure. Provide `::part()` hooks for theming. Content and focus must remain accessible; slots need sensible defaults.
- **Declarative Shadow DOM** (`<template shadowrootmode="open">`) is Widely available: enables server-rendered web components (no FOUC/JS rendering). Use it when a component must render meaningful content before JS loads.
- **Lifecycle:** do work in `connectedCallback`; clean up in `disconnectedCallback` (observers, listeners, timers); defer DOM queries until connected. Don't block `constructor` on attributes/children.
- **Form participation:** inputs inside shadow DOM don't submit automatically; use `formAssociated = true` + `ElementInternals` (`setFormValue`, `setValidity`) for custom form controls.
- **Accessibility:** manage focus and ARIA exactly as a native control would; run the same keyboard tests.
- **Scoped registries** (Newly, 2026-10-27) and customized built-ins (Safari lacks them): avoid relying on them for core behavior.
- **SSR + hydration for custom elements:** if the server renders the markup, make the client run idempotent and not re-create DOM unnecessarily (progressive enhancement).

If a web component library (Lit, etc.) is already in the project, use it; otherwise a plain class of 100–200 lines is often enough.

---

## 6. Tooling and build

| Need | Lightest option | When to go heavier |
|---|---|---|
| Templating multiple pages | Static host includes, a few `<template>` + JS, or a simple SSG | More than ~10 content pages with shared layouts → real SSG |
| JS modules | Native ESM; import map | Dependencies, TypeScript/JSX, minification/splitting → Vite/esbuild |
| CSS | Plain CSS, native nesting and layers | Only if existing project uses Sass/Tailwind/etc. |
| Images | Pre-optimized AVIF/WebP + `srcset` | Build-time image pipeline (sharp, framework `Image`, CDN) |
| Fonts | Self-hosted subset woff2 | Font tooling for fallback metrics only if CLS is an issue |
| Testing | Browser check + `node scripts/audit-site.mjs` | Unit tests for logic, Playwright for critical flows |

- If you add a bundler/SSG, use a mainstream well-maintained one (Vite, Astro, Eleventy, Next, etc.) that fits the brief; don't invent a pipeline.
- Lockfile committed; scripts documented in `package.json`; Node version noted (`.nvmrc`/`engines`).
- Build must produce hashed assets with long cache headers and a clear output directory.
- No client-side framework added "just in case".

---

## 7. Project structure examples

### Static content site (no build)

```
site/
  index.html
  work/index.html
  css/
    tokens.css
    base.css
    layout.css
    components.css
  js/
    menu.js
    dialogs.js
  img/
    hero-640.avif …
  fonts/
  favicon.svg
  og.png
  sitemap.xml
  robots.txt
```

### Small app (framework, existing or chosen)

```
app/
  src/
    routes/            # pages + data loading
    components/        # small primitives; client islands only where needed
    styles/
      tokens.css
      base.css
    lib/               # data access, validation, formatting
  public/              # static assets, robots, favicon
  tests/
```

### Conventions regardless of stack

- `DESIGN.md` at root records direction and tokens intent.
- One tokens file is the source of truth; components reference roles, not hex values.
- Static assets organized by type or route; images have descriptive names (`hero-ledger-1280.avif`, not `IMG_2041.jpg`).
- README explains how to run, build, deploy, and what was intentionally left out.

---

## 8. Performance and delivery defaults

- **HTML:** static or streamed, compressed; < ~30KB compressed for the initial document.
- **CSS:** one or few files, no `@import` chain, no unused UI framework; critical CSS inline only for single-page static sites where measured benefit exists.
- **JS:** initial payload as close to zero as possible for content pages; code-split; deferred modules; no blocking scripts.
- **Images:** AVIF/WebP, `srcset`/`sizes`, dimensions, priority for LCP only.
- **Fonts:** ≤ 2 families, ≤ 4 woff2, subset, preload critical face only (see [performance-seo.md](../../web-ui-standard/references/performance-seo.md)).
- **Caching:** immutable hashed assets, revalidating HTML; CDN; Brotli; HTTP/2+.
- **Headers:** HTTPS, HSTS after verification, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, CSP.
- **Measurement:** Lighthouse mobile + desktop on representative pages; Core Web Vitals lab and field separately; report tool, date, profile, URL.

---

## 9. Architecture review checklist

- [ ] Content is in server/static HTML; page is meaningful before JS
- [ ] Zero JS unless a feature requires it; each script's purpose is clear
- [ ] Progressive enhancement verified: disable JS on a content page and the core still works
- [ ] Rendering strategy fits the brief (no SPA for a brochure, no static for an authenticated dashboard)
- [ ] CSS organized by layers; tokens single-source; specificity flat; no framework defaults leaking through
- [ ] Native platform features used before libraries (dialog, popover, details, container queries, view transitions)
- [ ] No unnecessary dependency; added tooling justified; lockfile committed
- [ ] Dynamic content escaped; CSP/security basics handled; third parties gated/facaded
- [ ] Web components (if any) accessible, light DOM by default, form participation handled
- [ ] Budgets and measurements recorded; fallback plan for every Newly/Limited feature
