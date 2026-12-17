# Art direction

How to find a visual direction that belongs to this brief, before writing CSS. The goal is not "a style" — it is a small set of decisions that make the page recognizable and coherent.

---

## 1. Mine the subject

Answer these in a notebook (or in `DESIGN.md`). Specific answers produce specific designs.

- **What is it, literally?** Materials, process, place, era, scale, price, speed, ritual. A bakery has flour, ovens, morning light, crust, paper bags. An observability tool has traces, spans, timestamps, alert fatigue, on-call nights.
- **Who is the audience and what do they already know?** Vocabulary, skepticism, what they compare you to, what they need to see first.
- **What is the primary job?** Book a table, understand an API, buy a jacket, trust a diagnosis, read a report, compare plans.
- **What artifacts exist?** Real photos, screenshots, menus, floor plans, documents, datasets, code samples, packaging, portraits. Artifacts are stronger than adjectives.
- **What does it replace, and what must it never look like?** The competitor set is also a visual cliché set.
- **What is the one thing a visitor should remember tomorrow?** That becomes the visual anchor.

If the subject is fictional or a demo, choose a concrete identity (place, era, material, customer) and stay consistent. "A bookkeeping studio for independent architects in Lisbon" produces better decisions than "a SaaS platform".

---

## 2. Collect references and steal one thing from each

Use references outside web design: editorial spreads, posters, book covers, signage, transit systems, packaging, film stills, maps, technical manuals, textile patterns, record sleeves, architectural drawings. For each reference write **what to borrow** — never "the vibe".

Examples:

- "Borrow the caption-and-plate rhythm of a natural-history field guide: specimen image, small caption, quiet serif, lots of margin."
- "Borrow the numbered-loading-dock signage of a port: oversized stencil numerals, high-visibility orange on concrete, hard edges."
- "Borrow the spread grammar of a quarterly literary journal: an oversized folio, drop caps, two-column body, marginal notes."
- "Borrow the schematic clarity of a service manual: exploded diagrams, callout numbers, monospace labels, zero decoration."

Write an **anti-brief** too: 8–10 things the design must not be ("not a purple-gradient AI startup", "not a cream-and-terracotta editorial pastiche", "not a dark dashboard with neon green").

---

## 3. Pick a direction

The archetypes below are starting points, not templates. Combine or twist them when the subject calls for it. Each one tells you what kind of type, color, layout, imagery, and motion it implies.

### 1. Editorial / publication

- **Best for:** magazines, newsletters, studios, documentation with a voice, long-form products, cultural institutions.
- **Traits:** strong typographic hierarchy, a real grid, captions and folios, rules and columns, confident display face, restrained accent.
- **Layout:** asymmetric editorial grid, hanging elements, pull quotes, full-bleed image plates, marginal notes. Not "newspaper cosplay".
- **Motion:** almost none; page transitions or reading progress at most.
- **Watch out:** fake broadsheet clichés (hairline rules everywhere, zero radius, dense columns of placeholder text).

### 2. Archival / documentary

- **Best for:** heritage brands, museums, archives, research projects, local businesses with history.
- **Traits:** real artifacts, dates, index cards, stamps, catalogs, monochrome plus one archival accent, caption-heavy layouts.
- **Layout:** catalog entries, timelines, specimen sheets, before/after pairs, browsable index.
- **Imagery:** scans, photographs, documents with provenance. Treat images as evidence, not decoration.
- **Watch out:** sepia filter as a shortcut; illegible low-contrast text.

### 3. Material / industrial

- **Best for:** hardware, furniture, tools, food and drink producers, manufacturing, devices.
- **Traits:** surface and texture, specifications, diagrams, labels, packaging references, bold scale contrast, honest materials.
- **Layout:** large product image or macro texture, spec tables, exploded views, numbered callouts.
- **Color:** drawn from the material (brushed aluminum, kraft, oxidized copper, bread crust, injection-molded plastic).
- **Watch out:** "industrial" as dark grey plus orange safety stripe; unreadable uppercase labels.

### 4. Cinematic / atmospheric

- **Best for:** film, music, events, hospitality, fashion, travel, launches with a strong story.
- **Traits:** one dominant image or sequence, restrained UI, generous negative space, strong crop, title treatment.
- **Layout:** full-bleed media, sticky captions, horizontal sequence, poster-like hero.
- **Motion:** one deliberate story moment (title reveal, image sequence) with reduced-motion fallback.
- **Watch out:** slow-loading video heroes, unreadable text over photos, style over the actual offer.

### 5. Data as landscape

- **Best for:** fintech, infrastructure, analytics, logistics, research, public-interest data.
- **Traits:** live numbers, maps, charts, tables, timestamps, monospace where it means data, clear units.
- **Layout:** dashboard-like hero, annotated charts, comparison tables, live demo or query UI.
- **Color:** neutral, functional; color encodes meaning with accessible legends.
- **Watch out:** fake charts, decorative "data" that means nothing, dashboards with no primary decision.

### 6. Playful vernacular

- **Best for:** community, education, food, culture, local services, products for kids or hobbyists.
- **Traits:** hand-made marks, odd proportions, local signage, saturated color, humor in copy, asymmetry.
- **Layout:** irregular grid, stickers/labels, oversized words, generous illustration.
- **Watch out:** childish default when the audience is adults; emoji-as-icons; chaos without hierarchy.

### 7. Quiet precision

- **Best for:** professional tools, finance, health, developer tools, premium services, B2B where trust is the product.
- **Traits:** Swiss discipline, alignment, few colors, typographic detail, micro-interactions, confidence without shouting.
- **Layout:** strict grid, generous margins, restrained rules, strong tabular data, calm density.
- **Color:** tinted near-neutrals plus one precise accent; dark mode as a first-class theme.
- **Watch out:** becoming featureless minimalism; "quiet" cannot mean tiny grey text.

### 8. Maximal / expressive

- **Best for:** fashion, music, art, festivals, new product launches, personal portfolios with attitude.
- **Traits:** dense type, saturation, repetition, collage, oversized scale, bold cropping, expressive motion.
- **Layout:** layered compositions, overlapping type and image, edge-to-edge color, unexpected breaks.
- **Watch out:** performance blowouts, accessibility failures, noise that hides the action. Maximalism needs stronger hierarchy than minimalism, not less.

---

## 4. Define the visual anchor

One memorable thing, chosen from the subject. Possible forms:

- A typographic treatment (a headline system, an oversized word, a custom lettering detail)
- A single image or art-directed photo series
- A color field or material texture used at architectural scale
- A live artifact: search bar, calculator, map, chart, configurator, code sample
- A diagram or illustration system
- A structural move: split screen, sticky side rail, horizontal sequence, editorial grid
- A piece of data presented as the hero

Write one sentence: *"The page is remembered for ______."* Then make every other section quieter than that. If two elements both demand to be the anchor, remove or subordinate one.

---

## 5. Derive tokens from the direction

- **Color:** start from one strong reference (a material, a place, a print piece). Pick a canvas, ink, and an accent from it. Build neutrals with a slight tint of the concept hue. See [visual-system.md](visual-system.md) for the role system and OKLCH construction.
- **Type:** pick faces whose temperament matches the direction: editorial (serif or high-contrast display + text face), industrial (grotesk/condensed + mono for specifications), archival (book serif or typewriter + neutral sans), data (neutral sans + technical mono), expressive (display face used large + plain body). One or two families.
- **Layout:** choose a signature move that follows from the direction (folio-led grid, catalog index, full-bleed sequence, split specification sheet, dense data panel).
- **Motion:** decide policy now: none, feedback only, or one story moment + feedback. Tie the story moment to the subject (a ledger line drawing itself, a roast curve plotting, a page turn), not to a generic fade.

---

## 6. Worked mini-briefs

Short examples of how decisions follow from a subject.

### "Quiet Ledger" — bookkeeping for small architecture studios

- **Subject facts:** month-end close, paper ledgers, architects' drawing sets, trust, no-nonsense.
- **Direction:** quiet precision + archival. Canvas warm paper white, ink deep blue-black, accent vermilion (accounting stamp). Type: a workhorse serif for headings (Newsreader or Literata), neutral sans for UI, tabular numerals.
- **Layout:** a ledger-like grid with a narrow left column of entries (dates, amounts) and a wide statement column. Hero anchor: a real closing statement excerpt with the fifth-working-day promise written like a stamped ledger entry.
- **Modules:** sample close (download), the twelve studios (names, disciplines, cities), how the month works (day 1 to day 5 timeline — a real sequence), one balance-sheet sample, FAQ near the form.
- **Avoids:** dashboard screenshots, "trusted by" logos, purple gradients, three pricing cards.

### "Copperline" — small-batch coffee roastery

- **Subject facts:** roast profiles, single-origin lots, morning light, paper bags, a physical counter.
- **Direction:** material + editorial. Palette from kraft paper, roasted bean brown, oxidized copper, cream. Type: a sturdy condensed grotesk for lot names, a warm text serif for tasting notes.
- **Layout:** the homepage opens with this week's three lots as large specimen rows (lot name, origin, roast date, price, tasting notes) instead of a hero image. Each row links to a brew guide.
- **Anchor:** the live roast-date stamp that updates the lot list.

### "Field Notes" — API for satellite imagery

- **Subject facts:** tiles, coordinates, acquisition dates, bands, latency, developers who read docs before signing up.
- **Direction:** data as landscape + technical honesty. Dark? Not necessarily — choose a light "lab paper" canvas with ink navy and a signal orange accent; monospace for coordinates and endpoints. Typography: neutral grotesk + mono.
- **Layout:** hero is a real tiled map with a live request panel showing a `curl` command and the returned tile metadata; next to it, one clear CTA ("Get an API key"). Below: a coordinate lookup, pricing by tile volume (table, not cards), status and latency live strip.
- **Avoids:** fake dashboard illustration, "powered by AI" badge, three feature cards.

---

## 7. Starter map by site type

Use these as prompts for modules and pitfalls, not as required layouts.

| Site type | Modules that actually help | Direction fits | Common failure |
|---|---|---|---|
| Developer tool / API | Live request demo, quickstart code, endpoint explorer, status/latency, pricing table, docs link | Data as landscape, quiet precision | Fake terminal, abstract hero, no code above the fold |
| B2B SaaS | Workflow demo, before/after, real case study with numbers, security/compliance facts, transparent pricing | Quiet precision, data | Three feature cards, invented stats, logo cloud |
| Restaurant / café | Full menu with prices, hours/location, reservations, room photos, story of the place | Editorial, material, cinematic | Generic "welcome" hero, stock food, hidden menu |
| Architecture / design studio | Project index with filters, large project plates, process, team, awards, contact | Editorial, archival, cinematic | Grid of equal thumbnails with no project narrative |
| Personal portfolio | Selected work with outcomes, case studies, about, contact, availability | Editorial, expressive, playful | "Hi, I'm a passionate…" hero, skill progress bars |
| Nonprofit / campaign | The problem in concrete terms, what you do, evidence of impact, how to help (money/time), transparency | Documentary, editorial | Stock smiling children, vague mission statements, donation button with no context |
| E-commerce / product | Product imagery, variants, price, shipping/returns, reviews with detail, cross-sell | Material, cinematic | Product grid with no hierarchy, discount clutter |
| Event / conference | Dates/place, program schedule, speakers with real talks, tickets, venue/travel, past recordings | Maximal or cinematic | Countdown timer with generic speakers grid |
| Docs / guide | Search, version switcher, clear nav, copyable code, examples, feedback, edit link | Quiet precision, editorial | Marketing hero on top of docs, hidden navigation |
| Dashboard / app | Primary task at top, data with context, filters, bulk actions, empty/error states, keyboard shortcuts | Quiet precision, data | Wall of identical KPI cards, charts without decisions |
| Health / wellness | Clear service, practitioner credentials, practical info, booking, prices | Quiet precision, editorial | Soft pastel blobs, vague "wellness journey" copy |
| Education / course | Curriculum, outcomes, instructor, schedule, price, sample lesson | Editorial, playful, archival | Generic "unlock your potential" copy |

---

## 8. Direction critique

Before coding, check the plan against these questions:

1. Could this direction sit unchanged on a competitor's site? If yes, sharpen it.
2. Does the visual anchor come from the subject or from a trend?
3. Are the references specific enough that another designer could tell what you meant?
4. Is there at least one choice here that a cautious template would never make?
5. Can you state what you deliberately left out?
6. Does the direction survive a 320px screen, reduced motion, and a slow connection?

If a direction fails more than one question, revise before building. Record the revision in `DESIGN.md` ("first idea was X; changed to Y because…").
