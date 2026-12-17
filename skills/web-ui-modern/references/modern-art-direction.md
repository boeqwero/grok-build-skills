# Modern art direction

What "modern" should mean in 2026, how to get there without sliding into the current generic AI aesthetic, and how to use the platform's new capabilities as design material rather than decoration.

---

## 1. Two definitions of "modern"

**Fake modern** — the look of the average generated landing page of the last three years:

- Near-black canvas with a violet/blue gradient glow, glassmorphic navbar, gradient text in the hero.
- One word of the headline in an italic accent serif or in a different color.
- Pill badges ("✨ New"), bento grids with identical rounded tiles, thin gradient borders.
- Inter or Space Grotesk everywhere, tiny tracked uppercase eyebrows, `01 / 02 / 03` markers.
- Fade-up animations on every section, infinite logo marquee, cursor glow, animated counters.
- Smooth "premium" everything with no point of view.

This reads as generated because the choices were made by a trend list, not by the subject.

**Real modern** — current, platform-native, and specific:

- Uses what browsers can do now (container queries, `:has()`, View Transitions, popover, anchor positioning, scroll-driven progress, fluid type, OKLCH, nesting, `@scope`) to make interfaces **simpler, faster, and more responsive** than the library-based version of five years ago.
- Design direction comes from the subject: editorial, data-driven, documentary, material, structural, typographic, vernacular.
- Interface feels **native to the web**: instant, keyboard-friendly, predictable, accessible, works offline/poor network, respects preferences.
- Craft is visible in typography, spacing, color roles, states, and copy — not in effects.
- Uses one or two new capabilities as **expression** (a view transition that carries continuity between an index and a detail page; an anchor-positioned annotation that follows a diagram; a scroll-driven progress or reveal tied to a story) rather than sprinkling all of them.

"Modern" in a sentence for this project should be concrete: e.g. "a 2026 technical field guide: variable serif, tight data tables, instant native dialogs, view-transition continuity between index and specimen pages."

---

## 2. Contemporary idioms that fit

Pick two or three that serve the subject; don't use all of them.

### A. Fluid editorial

Variable fonts, fluid type `clamp()`, asymmetric editorial grids, generous measure control, hanging captions, full-bleed plates, reading progress via scroll-driven animation, cross-document view transitions between article pages. Feels modern because it behaves like a well-made publication on every screen size, not because of a style filter.

- Type: 1–2 variable families with real range (e.g. a serif for text + grotesk for utility, or a single versatile sans with optical sizing).
- Color: restrained; paper/ink relationship; one accent for links/marks.
- Motion: scroll progress, article transitions, subtle link underline; nothing else.
- Avoid: fake broadsheet, terracotta+cream pastiche, tiny tracked caps everywhere.

### B. Product-native / app-like clarity

Interfaces that feel like well-built native software: keyboard-first, command palette, instant popover menus, anchor-positioned context callouts, sticky toolbars with proper scroll padding, tables with real density modes, empty/loading/error states designed with care, `dialog` for focused tasks, view-transition continuity when opening a record.

- Type: neutral workhorse sans + tabular numerals + mono for IDs/code.
- Color: tinted neutrals with one functional accent; semantic colors with accessible text variants; dark theme first-class (designed, not inverted).
- Layout: compact density, alignment-driven hierarchy, few borders, no card-per-field.
- Mid-century Swiss/technical-manual references work better than "SaaS gradient".
- Avoid: wall of identical KPI cards, neon-on-black "developer dark", glass panels.

### C. Instrumented / data-as-landscape

The page shows the real artifact: a live table, map, chart, query box, or interactive diagram as the hero. Built with server-rendered HTML + a small script; annotations via anchor positioning; scroll-driven highlights; numbers with units, timestamps, and sources.

- Type: clear sans for labels, mono for values/coordinates, strong size contrast.
- Color: data-driven accent only where it encodes meaning; direct labels on charts instead of legends.
- Layout: dense, aligned, generous margins; the instrument is the visual anchor.
- Motion: only state change (filters updating, values transitioning) and scroll-linked annotation.

### D. Material / tactile modern

Physical material as the system: paper, ink, metal, wood, fabric, food. Modern tools (high-quality responsive images, AVIF/WebP, color-mix for tinted neutrals, fluid type) let a material direction feel sharp rather than nostalgic.

- Type: a face with warmth or character + a neutral for UI; labels from the physical object (lot no., roast date, weight) rather than eyebrows.
- Color: sampled from the material; OKLCH neutrals tinted to match.
- Layout: specimen rows, labels, oversized macro images, real spec tables.
- Motion: at most one material moment (a label peeling, a pour filling, a product rotating into place) — optional and reduced-motion-safe.
- Avoid: "organic" blobs, grain overlay as the only idea, sepia filter.

### E. Editorial ephemera / interface-as-poster

Oversized type, overlapping layers, hard color fields, marquee only if it is the story, asymmetric crops, strong grid breaks, expressive variable-font axes (weight/width/optical size) animated or scroll-linked as a deliberate gesture. Good for events, music, fashion, portfolios, launches.

- Type: one display face used at extreme scale + plain body/system font.
- Color: 2–3 saturated fields plus ink; check contrast rigorously.
- Layout: composition-driven, responsive art direction with `<picture>` and `source media`.
- Motion: one story moment (title crop changes as you scroll, image sequence), plus native transitions.
- Avoid: unreadable type over images, chaos without a clear action, performance blowouts.

### F. Quiet precision / "post-minimal"

Not minimalism as emptiness; minimalism as **alignment and typographic detail**: precise grid, few colors, excellent numerals, well-made tables, tiny thoughtful icons, subtle native transitions, quick popovers, good empty states. Modern because it uses platform capabilities to feel instant and dependable.

- Type: one well-chosen variable family with a real scale and 2 weights; subtle optical sizing; tabular figures.
- Color: near-neutrals tinted toward a hue; one precise accent used sparingly.
- Layout: strong margins, 12-column grid, clear section rhythm; density varies between calm and compact.
- Motion: `@starting-style` popovers, hover/press feedback, view transitions on navigation — nothing decorative.
- Avoid: 12px grey text, featureless pages, "quiet" as an excuse for no visual anchor.

---

## 3. Typography: what feels current

- **Variable fonts with a voice**: serif text faces with optical sizing (Newsreader, Literata, Source Serif 4, Fraunces), grotesks with character (Archivo, Instrument Sans, Bricolage Grotesque, Onest, Public Sans), technical monospaces (IBM Plex Mono, Commit Mono, JetBrains Mono). Use weight/width deliberately; animate a variable axis only as a story moment.
- **Fluid scale and tighter display spacing**: `clamp()` display sizes, line-height 0.98–1.1 on giant headings, slight negative tracking; body 16–18px, 1.5–1.65 line-height, 55–70ch measure.
- **Balance and detail**: `text-wrap: balance` on headings; tabular numerals; proper quotes and dashes; `text-box-trim` as an enhancement for optical alignment.
- **Dropping the tics**: no tracked uppercase eyebrows above every section; no single italic/colored word in every headline; no monospace for arbitrary labels. Labels come from real taxonomy: dates, versions, categories, statuses.
- **Mixed-script / i18n**: choose faces with the coverage you need; test CJK/Arabic fallbacks; logical properties for RTL.

---

## 4. Color: what feels current

- **OKLCH role tokens** with slightly tinted neutrals; choose canvas/ink/accent from the subject or brand.
- **`light-dark()`** with carefully designed dark tokens: slightly hue-shifted dark canvas, elevated surfaces lighter, accents slightly desaturated; shadows weak on dark surfaces.
- **`color-mix()`** for hover/tint/overlay states; fewer raw colors.
- **One accent** used under 10% of the surface; semantic colors accessible and icon/text-reinforced.
- **Gradients only with a job**: real depth/atmosphere or a material; not purple→blue on the hero. A single flat color field or a real image is often more modern than a gradient.
- Check contrast in both themes as tokens are created.

---

## 5. Layout and components: what feels current

- **Container-driven components**: cards, nav, tables, and media objects respond to their container, not just the viewport. Layouts stop being a set of rigid breakpoints.
- **Bento grids only with real hierarchy**: if every tile is equal, use a different layout. Modern is not "bento".
- **Native overlays**: `<dialog>` and popover for menus, command palettes, filter sheets, and mobile navigation; anchor positioning for dropdowns; `@starting-style` for quick, crisp entry. The experience feels app-like because it's browser-native.
- **View-transition continuity**: index → detail with the item's image morphing; tab switches; filter updates. One or two meaningful transitions; not every hover.
- **Dense, honest data**: tables with tabular numerals, sortable headers, visible filters, sticky headers; charts with direct labels and data tables.
- **Real artifacts over illustrations**: product screenshots at real state, live demos, maps, specimen rows, documents.
- **Typography-led hierarchy**: big type, alignment, rules, whitespace do the work; cards only where they're objects.
- **States as design**: designed empty states, good loading (layout-stable), specific errors, useful 404s, disabled reasons. This is the most visible modern craft signal.
- **Scroll progress and sticky context** where long pages need orientation — not as decoration.

---

## 6. Motion: what feels current

- Fast, functional transitions (100–250ms) with a consistent easing token; crisp popover/dialog entry via `@starting-style`; view transitions for continuity; scroll-driven progress optional; one story moment max.
- Immediate pressed feedback (INP-friendly); no preloader; no fade-up-on-scroll for every section; no infinite decorative animation.
- `prefers-reduced-motion` is a designed alternative, not an afterthought.

---

## 7. What reads as dated or generic now (avoid)

- Centered hero with pill badge, purple gradient, two equal buttons, abstract 3D blob.
- Glassmorphism everywhere, gradient borders, aurora mesh backgrounds.
- Identical rounded cards, bento without hierarchy, icon-in-squircle feature rows.
- Inter/Poppins/Space Grotesk default with tracked caps eyebrow and one italic word.
- Generic copy ("elevate", "seamless", "unlock", "all-in-one", "built for modern teams").
- Fake dashboards, fake logos, invented stats, avatar testimonial cards.
- Infinite marquee logo clouds, cursor glow, animated counters, typewriter headings.
- Cookie-cutter hand-drawn SVG blobs and "friendly" illustrations that mean nothing.
- Heavy JS animation libraries for simple fades; SPA for a brochure; 500KB hero images.
- Dark "neon terminal" developer aesthetic as the automatic choice for tools.

And the subtler trap: **new-capability slop** — using `scroll-driven animations`, view transitions, anchor positioning, and `@property` animated gradients on everything just because they are new. A modern site uses a few capabilities where they remove code or add real clarity; restraint is part of the craft.

---

## 8. Using modern capabilities as expression

Match the capability to the subject's idea:

| Capability | Expressive use (not decoration) | Restraint |
|---|---|---|
| View transitions | Index → detail morph for a specimen/catalog/photo archive; continuous shared header across a publication; tab content as spatial move | One named element family; 200–320ms; no controls blocked |
| Anchor positioning | Annotations pinned to diagram parts; price/definition popovers aligned to terms; chart callouts tracking data marks | Fallback static placement looks fine; no essential info only in annotation |
| Scroll-driven animations | Reading progress on a long report; a diagram annotating as it enters view; header condensing on scroll; one image sequence | `@supports` + no-preference; base content visible; not on every block |
| Popover / dialog | Command palette, filter sheet, quick-view record, keyboard-shortcut help, inline confirmations | Native focus/Escape; `@starting-style` weight; fallback reachable |
| `:has()` + container queries | Components that reflow by their own space; field/state styling without JS classes; layout that reacts to content | Keeps markup simple; no expensive selectors |
| `@scope` | CMS rich text with exclusions (callouts, embedded cards) styled safely | Base descendant fallback |
| `@property` | One animated value that carries meaning: a gauge filling, a line drawing, an angle changing | Not animated gradient borders on every card |
| Variable font axes | A title whose width/weight shifts with viewport or a single scroll-linked moment | One element; static fallback is the normal axis value |
| Cross-document transitions | Continuity between pages of a multi-page story/catalog | Normal navigation without support |

If a capability doesn't have a job from this table, don't use it.

---

## 9. Modern direction critique

Before coding, answer:

1. What does "modern" mean for this project in one concrete sentence?
2. Which two or three contemporary idioms are we using, and why do they fit the subject?
3. Which new platform capabilities are we adopting, and what do they replace (code, dependency, or friction)?
4. What is the visual anchor, and is it made with the platform or just decorated with it?
5. What does the anti-brief say — which modern clichés are explicitly banned?
6. Would this look current in two years because it's well-crafted and native, or dated because it copied a trend?
7. Does every page still pass the quality floor with JavaScript disabled and with Newly/Limited features removed?

Record the answers in `DESIGN.md` under Direction and Baseline plan.
