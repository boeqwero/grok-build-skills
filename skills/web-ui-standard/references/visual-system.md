# Visual system

Type, color, space, shape, elevation, imagery, and icons. Decide these as a system in `DESIGN.md`, implement them as tokens, then use them consistently.

---

## Typography

### Choosing typefaces

Typefaces carry most of the page's personality. Choose for the subject, not from habit.

- **One family is often enough** if it has a wide weight range and the brief is a tool, docs site, or quiet product.
- **Two families** work when their roles are clearly different: a display/editorial face with character plus a neutral text/UI face; a condensed label face plus a readable body face; a serif text face plus a grotesk for data.
- Pick from temperament, not a "best fonts" list:

| Temperament | Directions to explore (not a prescription) |
|---|---|
| Editorial, literary | Newsreader, Literata, Source Serif 4, Spectral, Libre Caslon, Fraunces, Instrument Serif |
| Quiet, neutral UI | Public Sans, IBM Plex Sans, Archivo, Instrument Sans, Onest, Figtree, system UI stacks |
| Expressive display | Bricolage Grotesque, Syne, Unbounded, Anton, Fraunces, Familjen Grotesk |
| Technical, data | IBM Plex Mono, JetBrains Mono, Commit Mono, Geist Mono, Berkeley Mono (licensed), or a neutral sans + mono for numerals/code |
| Warm, humanist | Literata, Source Sans 3, Source Serif 4, Newsreader, Work Sans |

Always check the license, available weights, variable-font support, and language coverage. Self-host `woff2` files when possible. Do not use a font because it is the default in a template or generator.

### Scale and rhythm

- Base body size **16–18px**; do not go below 15px for long copy.
- Use a modular scale with one ratio (e.g. 1.2, 1.25, 1.333) and clamp display sizes:

```css
:root {
  --step--1: clamp(0.83rem, 0.8rem + 0.15vw, 0.9rem);
  --step-0:  clamp(1rem, 0.97rem + 0.2vw, 1.125rem);
  --step-1:  clamp(1.2rem, 1.12rem + 0.4vw, 1.4rem);
  --step-2:  clamp(1.5rem, 1.35rem + 0.8vw, 2rem);
  --step-3:  clamp(1.9rem, 1.6rem + 1.5vw, 2.9rem);
  --step-4:  clamp(2.4rem, 1.9rem + 2.6vw, 4.2rem);
  --step-5:  clamp(3rem, 2.1rem + 4.5vw, 6.5rem);
}
```

- **Display headings:** line-height 0.95–1.12, letter-spacing slightly negative (−0.01 to −0.035em) for large sans/serif sizes; never negative on small text.
- **Body:** line-height 1.45–1.65 (serif text usually 1.55–1.7); measure **45–75ch** (`max-inline-size: 65ch`).
- **Weights:** two or three total (e.g. 400, 600, and maybe 800). Avoid faux bold and faux italic; load real faces.
- Use `text-wrap: balance` on headings (short blocks only) and `text-wrap: pretty` on body paragraphs where supported. Avoid orphans on key headlines.
- Alignment: left-align long copy; centered text only for short, symmetrical moments (a CTA band, a single-line statement). Never justify web copy without hyphenation and control.

### Typographic detail

- Use `font-variant-numeric: tabular-nums` in tables, prices, counters, and timers.
- Enable real small caps / stylistic sets only if the face has them (`font-feature-settings` or `font-variant-*`).
- Use `font-optical-sizing: auto` with variable optical-size fonts.
- Set `hyphens: auto` with the correct `lang` for narrow columns if needed; avoid hyphenating headings.
- `text-box-trim` / `text-box` is newly Baseline (see `../../../shared/browser-baseline.md`): use it as an enhancement for optical alignment of display type, not as a layout requirement.
- Use real punctuation: curly quotes, en/em dashes where appropriate, multiplication signs, proper ellipses.

### What to avoid

- The default generated headline move: one word in italic/bold/accent color inside an otherwise plain sentence (unless the brand already does this or the brief calls for it).
- All-caps tracked eyebrows above every section. Labels should come from real taxonomy, navigation, or metadata.
- Monospace for arbitrary labels that are not code, data, or technical metadata.
- Gradient text, outlined text, and multiple decorative type colors on one page.
- More than two families; more than four font files.

---

## Color

### Build a role-based palette

Colors are named by job, not hue. Define at least:

| Role | Job |
|---|---|
| `--canvas` | page background |
| `--canvas-alt` | alternating section background |
| `--surface` | raised panels, cards, inputs |
| `--ink` | primary text |
| `--ink-muted` | secondary text — still ≥ 4.5:1 on its background |
| `--line` | rules, borders, dividers (decorative, not the only control boundary) |
| `--primary` / `--primary-ink` | main action / text on primary |
| `--accent` / `--accent-ink` | small highlights / text on accent |
| `--positive`, `--warning`, `--danger` | semantic states with accessible text variants |
| `--focus` | focus ring, ≥ 3:1 against adjacent colors |
| `--selection` | text selection background |

### Constructing with OKLCH

OKLCH makes lightness perceptually even, so you can generate tints, shades, and states without surprises. It is Baseline Widely available.

```css
:root {
  /* Neutrals carry a faint trace of the concept hue */
  --canvas:    oklch(0.985 0.008 85);
  --surface:   oklch(0.955 0.012 85);
  --line:      oklch(0.86 0.018 85);
  --ink:       oklch(0.22 0.02 85);
  --ink-muted: oklch(0.44 0.02 85);

  /* One primary, one accent */
  --primary:     oklch(0.48 0.14 255);
  --primary-ink: oklch(0.985 0.005 255);
  --accent:      oklch(0.62 0.19 35);
  --accent-ink:  oklch(0.16 0.02 35);
}
```

Guidance:

- Pick one or two base hues from the concept. Neutrals get chroma around 0.004–0.02 at the concept's hue so they feel intentional rather than cold grey.
- Keep body text dark enough against canvas: aim for ≥ 7:1 for primary reading text when possible, never below 4.5:1. Muted text is still text: 4.5:1 minimum.
- **60-30-10:** neutral canvas/surfaces dominate, ink and structure carry the middle, primary/accent together stay around 10% or less of visible surface. Accent is for small moments, not whole sections unless it is the brand.
- Use `color-mix(in oklch, var(--primary) 12%, var(--canvas))` for tinted states instead of inventing new hex values.
- Relative color syntax (`oklch(from var(--primary) …)`) is Newly available — a useful enhancement, but derive tokens statically where support matters.

### Contrast rules

- Body text ≥ 4.5:1 against its actual background; large text (≥ 24px, or ≥ 18.66px bold) ≥ 3:1.
- UI component boundaries, icons that convey meaning, and focus rings ≥ 3:1 against adjacent colors.
- Placeholder text is content too; don't let it fall below 4.5:1. Disabled text is exempt from WCAG contrast but should still look intentionally muted, not invisible.
- Check the real pairs: text on surfaces, text on primary buttons, muted text on canvas-alt, error text on canvas, focus ring on both canvas and primary, dark mode equivalents.
- Test the palette with a contrast checker script or tool rather than by eye. Fix tokens, not individual components.

### Dark mode

Design the dark theme as a second role set, not an invert filter.

- Do not simply swap `#fff` and `#000`. Use a dark canvas with slight hue (e.g. `oklch(0.16 0.015 85)`), elevate surfaces by making them lighter, and reduce accent chroma a little if it vibrates.
- Shadows lose power on dark surfaces; use lighter surfaces and thin luminous lines to show elevation instead.
- Images and illustrations may need adjusted borders, backgrounds, or variants.
- Implement with `color-scheme` plus tokens on `:root` and `@media (prefers-color-scheme: dark)` or `light-dark()` (Widely available). A manual theme toggle must update `color-scheme`, persist the choice, and not break system preference listeners.
- `meta name="color-scheme" content="light dark"` avoids a white flash before CSS loads. Set the page background on `html` so overscroll matches the theme.

### Gradients, texture, and effects

- Use a gradient only if it has a job: conveying depth, atmosphere from a reference, or a material transition. "Purple to blue" is not a job.
- Avoid decorative mesh blobs, glow shadows, gradient borders, and glassmorphism by default. If a brief asks for glass, check text contrast against the blurred backdrop and provide an opaque fallback.
- Grain/noise can add tactility at low opacity (3–8%) as part of a material concept; never as automatic "premium" polish.
- Keep effects at the section level rather than on every card.

---

## Space, layout tokens, and rhythm

- Base spacing unit: **4px or 8px**. Common scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160.
- Fluid section spacing: e.g. `--section-y: clamp(3.5rem, 8vw, 8rem)`. Vary by importance: hero may breathe more; a data strip may be tight.
- Inline gutters: `clamp(1rem, 4vw, 3rem)`; one consistent gutter system across sections.
- Content widths: prose `60–70ch`, editorial wide `72–90rem`, app shell `90–100rem` or full width with internal padding. Don't force a 1280px wrapper on everything.
- Use CSS Grid for page structure; flex for components and inline groups.
- Tokenize z-index layers: `--z-base, --z-sticky, --z-dropdown, --z-overlay, --z-modal, --z-toast`.
- Keep container padding and section spacing derived from tokens; avoid per-section overrides that fight each other.

---

## Shape, borders, and elevation

- **Radii:** at most three tokens (e.g. `--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 20px`) tied to component size. Not every element needs rounding. Pills are for tags or compact controls where the shape has a reason.
- **Nested radius:** inner radius ≈ outer radius − padding when corners are concentric.
- **Borders:** 1px with low-contrast line color for structure; a stronger boundary for interactive controls. Use rules as editorial devices (section separators, table lines, folios).
- **Shadows:** only when something floats (menus, dialogs, sticky elements, toasts). Tint shadows with the ink hue; layer a tight contact shadow and a soft ambient one. Don't put the same soft shadow under every card.
- Avoid stacking border + shadow + large radius + saturated icon on every box. That combination is the visual signature of card soup.

---

## Icons and marks

- Choose **one** icon family or style (outline or filled, one stroke width, one corner style). Size on a 16/20/24px grid. For icon-only buttons, provide an accessible name and a hover tooltip.
- Icons should clarify, not decorate every heading. If a section title reads clearly without an icon, omit it.
- For a simple brand mark, an SVG wordmark or monogram built from the type system beats a generic abstract blob. Never use emoji as a UI icon unless the brand explicitly uses emoji.
- Check logo contrast on both themes.

---

## Imagery, illustration, and texture

- Inventory real assets first: product screenshots, photography, portraits, maps, documents, diagrams, packaging. Art-direction notes: crop, aspect ratio, treatment, and what each image must communicate.
- Screenshots should show the actual product at a real state with readable, non-placeholder data. Prefer a composed browser/product frame over floating perspective mockups unless the perspective is part of the concept.
- If no photography exists, choose an alternative with intent — typographic compositions, diagrams, data visualizations, custom SVG illustration, generative patterns tied to the subject — rather than stock photos or placeholder image services.
- Every image needs dimensions (`width`/`height` or `aspect-ratio`), responsive sources (`srcset`/`sizes` or `<picture>`), and alt text (empty alt for decorative images). See [performance-seo.md](performance-seo.md).
- Avoid decorative imagery that restates the hero; use the second image to show something new (detail, process, context, proof).

---

## Motion tokens

Keep motion part of the token system:

```css
:root {
  --dur-fast: 120ms;
  --dur-base: 200ms;
  --dur-slow: 320ms;
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
}
```

- Feedback (hover, press, toggle): 100–200ms.
- Overlays, popovers, dialogs: 180–320ms. Expand/collapse may be slower but must not block input.
- One story moment on a page at most; respect `prefers-reduced-motion`.
- Full motion guidance lives in [../../web-ui-modern/references/motion.md](../../web-ui-modern/references/motion.md) when the modern skill is installed.

---

## Token starter

Adapt, don't copy blindly. Use `@layer` to keep the cascade predictable.

```css
@layer reset, tokens, base, layout, components, utilities;

@layer tokens {
  :root {
    color-scheme: light dark;

    --canvas:    light-dark(oklch(0.985 0.008 85), oklch(0.16 0.012 85));
    --surface:   light-dark(oklch(0.955 0.012 85), oklch(0.21 0.015 85));
    --ink:       light-dark(oklch(0.22 0.02 85),  oklch(0.95 0.01 85));
    --ink-muted: light-dark(oklch(0.44 0.02 85),  oklch(0.75 0.015 85));
    --line:      light-dark(oklch(0.86 0.018 85), oklch(0.34 0.02 85));
    --primary:      light-dark(oklch(0.48 0.14 255), oklch(0.72 0.12 255));
    --primary-ink:  light-dark(oklch(0.985 0.005 255), oklch(0.16 0.02 255));
    --accent:       light-dark(oklch(0.62 0.19 35), oklch(0.74 0.16 35));
    --focus:        light-dark(oklch(0.5 0.2 255), oklch(0.8 0.14 255));

    --font-display: "Newsreader", Georgia, serif;
    --font-body: "Public Sans", system-ui, sans-serif;
    --font-mono: "Commit Mono", ui-monospace, monospace;

    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --space-8: 2rem;
    --space-12: 3rem;
    --space-16: 4rem;
    --section-y: clamp(3.5rem, 8vw, 8rem);

    --radius-sm: 6px;
    --radius-md: 12px;
    --radius-lg: 20px;

    --dur-fast: 120ms;
    --dur-base: 200ms;
    --dur-slow: 320ms;
    --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  }
}
```

The example fonts and values are illustrative — replace them with the choices in `DESIGN.md`.
