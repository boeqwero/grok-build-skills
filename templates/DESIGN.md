# Design direction — <project name>

> Fill this before writing UI code. Keep it to one page. Replace the prompts in angle brackets. Delete this quote block.

## Brief

- **Subject / product:** <what it is, in concrete terms>
- **Audience:** <who it is for and what they already know>
- **Primary job of the site:** <the one thing a visitor should be able to do or believe>
- **Primary action (one per page):** <the main CTA and what happens after it>
- **Secondary action:** <the fallback path: browse, read docs, contact…>
- **Constraints:** <stack, existing brand, assets, locales, deadline, accessibility, performance, integrations>
- **Existing brand / design system to respect:** <links, tokens, fonts, or "none">

## Direction

- **Concept name:** <two or three words>
- **Thesis:** <one sentence: what it feels like and why that fits the subject>
- **References (specific, borrow one thing each):**
  1. <non-web reference — what to borrow>
  2. <non-web reference — what to borrow>
  3. <non-web reference — what to borrow>
- **Anti-references:** <what it must not resemble; name generic AI-default looks explicitly>
- **Visual anchor (the one memorable thing):** <the single element people should remember>
- **Deliberately left out:** <decoration, sections, or patterns we are choosing not to use>

## Tokens

### Color (roles → value, hex or OKLCH)

| Role | Light | Dark | Notes |
|---|---|---|---|
| canvas | | | page background |
| surface | | | raised panels/cards |
| ink | | | primary text |
| ink-muted | | | secondary text, must still pass 4.5:1 |
| line | | | rules, borders |
| primary | | | main action color |
| primary-ink | | | text/icon on primary |
| accent | | | small highlights only |
| positive / warning / danger | | | semantic states |
| focus | | | visible focus ring, ≥ 3:1 |

### Type

- **Display:** <family, weights, usage>
- **Body:** <family, weights, usage>
- **Mono / data (if needed):** <family, usage>
- **Scale:** base <16–18px>, ratio <1.2–1.333>, display clamping: <e.g. clamp(2.5rem, 7vw, 6rem)>
- **Measure:** <45–75ch body>

### Layout

- **Grid:** <columns, max width, gutters>
- **Alignment:** <left / center / mixed — where>
- **Section rhythm:** <how spacing and density vary>
- **Signature layout move:** <one structural idea unique to this brief>

### Shape and elevation

- **Radii:** <tokens and where each applies>
- **Borders / rules:** <style and use>
- **Shadow policy:** <when things float; otherwise none>

### Motion

- **Policy:** <none / feedback only / one story moment + feedback>
- **Signature moment (if any):** <what it is, when it runs, how it degrades with reduced motion>
- **Tokens:** fast <120ms>, base <200ms>, slow <320ms>; easing <values>

### Imagery, icons, illustration

- **Imagery:** <real assets, art direction, aspect ratios, treatment>
- **Icons:** <family, stroke, sizes, or none>
- **Illustration / texture:** <system or none>

## Voice

- **Tone (three adjectives):** <e.g. plain, exact, dryly funny>
- **Words we use:** <domain vocabulary>
- **Words we never use:** <elevate, unlock, seamless, revolutionize, all-in-one…>
- **CTA pattern:** <verb + object + expectation>

## Slop review — run before coding

- [ ] The concept could not be swapped onto a competitor's product unchanged.
- [ ] Palette is derived from the subject, not a default gradient or template theme.
- [ ] Type has a point of view; no default single-word headline accent or eyebrow.
- [ ] Section order follows the visitor's decision path, not a landing-page checklist.
- [ ] One visual anchor; everything around it is quiet.
- [ ] Copy plan uses real or clearly labeled sample content; no lorem ipsum.
- [ ] Motion policy is intentional, minimal, and respects reduced motion.
- [ ] I removed at least one default element from the first idea (the "one accessory" pass).
