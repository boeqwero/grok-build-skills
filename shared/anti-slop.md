# Anti-slop field guide

Slop is work that defaults to the most averaged, lowest-risk web patterns instead of making choices for a specific subject. It is recognizable because the same page could sit under any logo and nothing would break. The opposite is not "more decoration" — it is specificity, intent, and craft.

This file is the canonical slop taxonomy for the bundle. The static scanner (`scripts/audit-site.mjs`) flags many of these as **smells**. A smell is a prompt to check intent, not an automatic failure: a brief that genuinely asks for a purple gradient gets one, executed deliberately and well.

---

## The 10 families

### 1. Interchangeable content and fake specificity

**Looks like**

- Headlines built from slots: "The modern way to manage your [things]", "Everything you need to [verb] [noun]".
- Invented metrics ("10x faster", "Trusted by 10,000+ teams") with no definition, source, or sample.
- Fake logos, stock-photo teams, and anonymous testimonials ("Sarah J., Marketing Manager") with no product, number, or result.
- Feature copy made of adjectives with no mechanism; claims that would fit any competitor.
- Lorem ipsum, "Your headline here", or TBD left in shipped UI.

**Why it reads as generated:** it contains no verifiable particular. Real sites name the thing, the customer, the number, the constraint, the edge case.

**Do instead**

- Write the offer in one sentence: who it is for, what it does, why it is different, and what the visitor does next.
- Replace every vague claim with a mechanism ("Search 40M filings by company, date, or type") or remove it.
- Use real or explicitly labeled sample content. If a number is illustrative, say so ("sample data").
- Prefer concrete nouns and verbs over category words ("platform", "solution", "workflow", "experience"). If the product does not exist, give the demo a concrete fictional identity and keep it consistent everywhere.

### 2. Template information architecture

**Looks like:** the same section order whatever the subject — hero → logo row → three feature cards → three "how it works" steps → metrics band → testimonial grid → pricing → FAQ → CTA band → four-column footer. Every section sits in the same centered `max-width` wrapper with the same vertical padding.

**Why it reads as generated:** the structure came from a landing-page checklist, not from what a visitor needs to decide.

**Do instead**

- Derive sections from the decision path: what must a visitor understand, believe, or compare before acting? Order the page by that.
- Let the subject add modules a template would never have: a menu with prices, a room-by-room gallery, a live filing search, a track list, a case study with numbers, a class schedule, a dataset, a map, a diagram.
- Vary rhythm: tall and short sections, full-bleed and inset, dense and sparse, light and inverted. Not every section needs a heading, a card grid, or a CTA.
- Cut any section that repeats an argument already made.

### 3. Default palette and decoration

**Looks like**

- Purple/indigo → blue or pink gradients; `slate-900` text on white with an indigo-500 accent.
- Dark mode as near-black plus one acid-green or vermilion accent.
- Warm cream (`#F4F1EA`-ish) plus terracotta/clay accent with a high-contrast serif.
- Glassmorphism (blur + translucent fill + 1px white border) on the nav, hero badge, or every card.
- Radial "aurora" mesh blobs, glow shadows, gradient borders, noise overlays applied as a finish.
- Five unrelated accents; pure `#000`/`#fff` with no intentional temperature.

**Why it reads as generated:** the palette arrived before the brief. Any category gets the same "tech" colors.

**Do instead**

- Build the palette from the subject: materials, place, era, print reference, brand equity, photography.
- Define roles, not colors: `canvas`, `surface`, `ink`, `ink-muted`, `line`, `primary`, `primary-ink`, `accent`, `accent-ink`, semantic states, `focus`.
- Tint neutrals toward the concept's hue and keep them low-chroma. Limit yourself to one primary and one accent (plus semantic colors). Accent usually covers less than 10% of the surface.
- Design the dark theme as its own role set: elevations get lighter, saturation drops, shadows weaken. Never ship dark mode as an automatic invert.
- Check contrast as you choose tokens, not at the end.

### 4. Default typography

**Looks like**

- Inter, Poppins, Space Grotesk, DM Sans, Plus Jakarta Sans, Manrope, Montserrat, Sora, Outfit, or Nunito used without a reason.
- One word in the headline set in italic, a different color, or a gradient.
- A tracked-out ALL-CAPS eyebrow above every section; mono type used for arbitrary labels.
- Huge centered hero heading with three balanced lines, then the same type scale on every page.
- Fake editorial: display serif + terracotta + grain, with no editorial structure.

**Why it reads as generated:** type is a neutral delivery vehicle, not a voice. The single-word headline accent is the most common generated-page tell.

**Do instead**

- Choose typefaces for the subject and pair by contrast of role, not by trend. One or two families is enough. If two, make them clearly distinct.
- Build a modular scale with a clear display, body, and caption/utility level. Use `clamp()` for fluid display sizes. Use weight, width, and case deliberately; avoid all-caps labels unless they come from the brand or a real taxonomy.
- Set long copy left-aligned at 45–75 characters. Use `text-wrap: balance` on short headings, `pretty` where supported on body copy.
- Add typographic detail: tabular numerals in tables, optical sizing, real small caps, hung punctuation where the layout supports it, sensible hyphenation with `lang`.
- Avoid accenting a single word in a headline unless the brief truly calls for it; if it does, make the treatment part of the concept.

### 5. Card soup and uniform rhythm

**Looks like:** every block is a rounded card with the same radius, 1px border, and soft shadow. Three-column grids for every set. Identical 96px section padding. A bento grid because bento is trendy. An icon in a tinted squircle above every title.

**Why it reads as generated:** hierarchy is flat; "card" is the only layout primitive.

**Do instead**

- Use layout itself as hierarchy: editorial columns, split screens, full-bleed media, data tables, lists, timelines, diagrams, pull quotes, sticky side rails, varied grids.
- Box only what needs a boundary: repeated items that are comparable, interactive objects, or content that must be separated from a noisy background.
- Use at most two or three radii and tie each to a size class. Space and rules are usually better than shadows.
- Make one section the loudest thing on the page and keep the others quiet. Contrast in density beats uniform padding.

### 6. Motion as wallpaper

**Looks like:** fade-and-slide-up on every section as it enters the viewport; hover scale/translate on every card and button; infinite logo marquee; animated gradient blobs; cursor-follow spotlight; preloader with a percentage counter; typewriter headlines; parallax on every image; counters ticking up.

**Why it reads as generated:** motion comes from a preset list, not from explaining change. It also costs performance and ignores vestibular safety.

**Do instead**

- Use motion for one of three jobs: **feedback** (a control responded), **continuity** (something moved or expanded, or the view changed), or **one deliberate story moment** tied to the subject.
- Animate `transform` and `opacity`. Keep feedback at 120–250ms and transitions at 200–400ms. Respect `prefers-reduced-motion: reduce`.
- Never hide content until scroll or animation runs. No preloader on a content site. No scroll-jacking.
- When in doubt, cut the entrance animation and spend the effort on the hover, focus, and active states.

### 7. Icon and ornament clichés

**Looks like:** sparkle/twinkle icons, emoji used as feature icons, three icon families mixed, outline icons at different stroke widths, rows of rocket/lightning/shield/check icons, a floating pill badge above the hero, pill buttons for every CTA, a floating glass navbar, "→" appended to every link.

**Do instead**

- Pick one icon family, one stroke width, and one size grid. If no icon adds meaning, use none.
- Prefer real artifacts: screenshots, diagrams, maps, photos, product renders, data.
- Use arrows only where direction matters. Use badges only for real status (version, availability, beta).
- Let one mark or illustration carry personality; everything else stays plain.

### 8. Broken or absent states

**Looks like:** buttons that do nothing; `href="#"`; forms with no labels, validation, or errors; fake search; spinners that never resolve; no empty or error states; hover-only menus; focus outlines removed; a dark-mode toggle that flips only the background; a mobile menu that traps scroll or loses focus; tables that overflow on phones.

**Do instead**

- Every control works or is visibly disabled with a reason. Every link goes somewhere real.
- Design states for every interactive component: default, hover, focus-visible, active, disabled, loading, empty, error, success.
- Forms: persistent labels, inline guidance, actionable error messages, server-side validation, success confirmation.
- Test the keyboard path and the 320px viewport before calling a screen done.

### 9. Code and stack smells

**Looks like:** default Tailwind palette and arbitrary-value soup; duplicate section markup; `h-screen`; images without dimensions; multi-megabyte hero images; six font weights without subsetting; everything client-rendered; `"use client"` on every file; animation libraries imported for one hover; missing metadata, favicon, and social image; console errors.

**Do instead**

- Semantic HTML first. Tokens in one place. Small set of real primitives instead of copy-pasted sections.
- Static or server-rendered by default; add client JavaScript only where interaction requires it.
- Images with dimensions, responsive sources, and priority only for the likely LCP element. Font budget: two families, subset, `woff2`.
- Measure before optimizing and after every performance change. Budgets live in `shared/quality-floor.md`.

### 10. Overclaim copy and filler

**Looks like:** "Elevate your workflow", "Unlock the power of…", "Seamlessly integrate", "All-in-one platform", "Trusted by teams worldwide", "Built for modern teams", "Ship faster", "Revolutionize", "Supercharge", "Next-level", "Effortless", "Empowering", "In today's fast-paced world", "Whether you're X or Y", "Not just X, but Y", "More than just a…".

**Do instead**

- Write verb + object + outcome, for a named audience. State real limits. One idea per sentence. Sentence case.
- CTAs name the action: "Start a 14-day trial", "See the March report", "Book a table" — not "Get Started" and "Learn More" on every button.
- Make every word earn its place. If a sentence survives deletion without losing meaning, delete it. Full guidance: `skills/web-ui-standard/references/content-ux.md`.

---

## No-brief protocol

When the user gives no subject, audience, or content, do not stall and do not ask five questions. Propose one concrete direction in 4–6 lines and proceed unless corrected:

- Subject / product name
- Audience
- Primary job of the page and primary action
- One-line concept and visual anchor
- Content source (real assets from the workspace, or original sample content with any illustrative claims labeled)

Then build. A concrete proposal is easier to react to than an open question.

---

## The three tests

Run these on the running page, not on the code:

1. **Swap test.** Replace the brand name with a competitor's. If the page still makes sense and looks equally at home, the work is generic. Fix the content, the modules, or the visual direction.
2. **Screenshot test.** Could this screenshot be pinned as a reference by someone outside the project? If no, why not — composition, type, image, color, or detail is missing.
3. **One-accessory test.** Looking at the finished page, remove one decorative element and check it did not need it. Chanel's rule: take one thing off before leaving the house.

Also useful:

- **Stranger test.** Show only the header and hero for five seconds. Can someone say what it is, who it is for, and what to do next?
- **Copy read-aloud.** Read every heading and button aloud. Any sentence that would embarrass a human copywriter gets rewritten.
- **Thumb test.** On a phone, can the primary action be reached and read with one thumb? Are tap targets large enough?

---

## Replacement playbook

Default reflex → intentional choice.

| Default reflex | Replace with |
|---|---|
| Indigo/purple gradient hero | Palette derived from the subject's materials or brand; or a single confident color field; or a real image |
| Glassmorphic nav | Solid or translucent single-surface header with a clear bottom rule; blur only if content scrolls under it and legibility holds |
| Three feature cards | The format each idea actually needs: comparison table, diagram, annotated screenshot, short numbered steps only if it is a sequence |
| Hero badge pill "✨ New" | A changelog link, a real status note, or nothing |
| Centered hero + two CTAs | Choose one primary action; place the supporting action as a text link. Try a split, editorial, or object-led hero when the subject has a face |
| Uniform 24px rounded cards | Reduce radius, drop borders, remove cards; separate with space, alignment, and rules |
| Fade-up on scroll everywhere | One page-load or reveal moment tied to the subject, plus responsive state transitions |
| Logo cloud | Only if real customer logos exist and are relevant; otherwise show a concrete use case or integration |
| Testimonial cards with avatars | A specific quote with name, role, company, and the result or context; or a case study link |
| Three pricing tiers | Only if pricing has three real options; make the recommended plan obvious with a reason |
| FAQ accordion to fill space | Answer the actual top objections near where they arise; keep a short FAQ only for real questions |
| "Get Started" | Action-specific CTA with a visible expectation ("Create free account", "See pricing") |
| Emoji feature icons | One icon family or typographic marks; custom SVG only if consistent |
| Generic stock photography | Real product/place/people images with art direction; if none exist, use typography, diagrams, or custom illustration instead of random stock |
| `h-screen` hero | `min-height: 100svh` / `100dvh` with content-led height |
| Inter everywhere | A face chosen for the subject, or the brand face if one exists; test at display and body sizes |

---

## Positive markers of a real site

- **Specific artifacts:** screenshots of the actual product, a photographed room, a scanned document, real code, a live chart, a sample report.
- **A point of view:** a headline that takes a position; a layout that could only belong to this subject; copy with a human voice.
- **One strong idea, executed precisely:** a visual anchor — a type treatment, a color field, an illustration system, a piece of data, a photograph, a layout move — with everything else supporting it.
- **Craft in the small things:** alignment, optical spacing, focus rings, hover states, error copy, 404 page, favicon, social image, empty states.
- **Respect for the visitor:** fast first paint, readable text, keyboard support, honest claims, no dark patterns, no autoplay noise.
- **Rhythm:** variation between dense and light, image and text, wide and narrow, loud and quiet.

---

## Review protocol

1. **Static pass.** Run `node scripts/audit-site.mjs <project>` (from the bundle root). Fix errors. Treat smells as interview questions: is this choice for this brief?
2. **Rendered pass.** View the page at 320, 375, 768, 1024, 1440, and 1920 CSS px. Screenshot the full page and the hero at mobile and desktop.
3. **Interaction pass.** Tab through the page. Open every menu, dialog, and form. Trigger empty, loading, error, and success states.
4. **Slop tests.** Swap test, screenshot test, one-accessory test.
5. **Log the changes.** State what was generic in the first version and what replaced it. This keeps the next iteration honest.
