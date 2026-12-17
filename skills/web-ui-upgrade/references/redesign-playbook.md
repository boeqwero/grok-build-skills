# Redesign playbook

How to choose the upgrade mode, keep what has equity, and restyle an existing site without producing another template.

---

## 1. Choose the mode

| Signal from the audit | Mode | Scope |
|---|---|---|
| Content and flow are sound; typography/color/spacing/states are weak; a11y/perf gaps are targeted | **Refresh** | Tokens, type, color, spacing, states, images, metadata, specific a11y/perf fixes |
| Hero/sections/nav are generic (card soup, template IA), mobile layout is poor, but content/URLs are usable | **Restyle** | Direction, section layout and order, components, navigation, responsive rebuild, copy tightening |
| Design is acceptable; stack is legacy, slow, inaccessible, or hard to maintain | **Modernize** | Performance, modern CSS/JS with fallbacks, native components, a11y remediation, SEO, build hygiene |
| IA, content, and code all fight the goal; multiple templates; no reusable components; cost of incremental fixes exceeds rewrite | **Rebuild** | New IA/content model/frontend with migration plan, redirects, phased rollout |
| Brand itself is the problem (positioning, name, identity) | **Out of scope** | Escalate to brand/strategy; do not invent a rebrand inside a UI task |

Most real upgrades combine **Refresh + Modernize**, or **Restyle + Modernize**. Choose the smallest set that closes the P0/P1 findings.

**Rebuild discipline:** only propose a rebuild when you can explain why incremental change fails. A rebuild still needs the audit, content inventory, URL/redirect map, analytics plan, and rollout phases.

---

## 2. What to preserve

Write this list into `UPGRADE-AUDIT.md` before designing. It protects against "upgrade amnesia".

- **Brand equity:** logo, recognizable color meaning (not every shade), typeface if distinctive and licensed, voice, illustration/photography style, taglines with recognition.
- **Content equity:** pages that rank, copy that converts, real testimonials, product names, documented processes, data tables.
- **Technical equity:** URLs, canonical structure, structured data, analytics events, form endpoints, integrations, performance wins, accessible markup.
- **UX equity:** navigation labels users know (unless genuinely confusing), completed flows, shortcuts, saved preferences.
- **Audit wins:** anything already accessible/fast/working — do not regress it while restyling.

If a preserved element conflicts with the new direction, name the conflict and ask for a decision instead of silently removing it.

---

## 3. Direction reset for an existing site

Only when visual work is in scope.

1. **Audit the current identity.** What is actually distinctive (even if dated)? What is generic? Screenshot the current site and annotate.
2. **Write the anti-brief.** "The new site must not look like: the current template; a purple-gradient SaaS; a cream/terracotta pastiche; a dark neon dashboard."
3. **Propose one direction, not five.** Use [../../web-ui-standard/references/art-direction.md](../../web-ui-standard/references/art-direction.md) if needed. Keep continuity where it helps recognition: evolve the brand hue instead of changing it; keep the wordmark; keep real photos if they are specific to the place/product.
4. **Pick one visual anchor.** Existing sites often fail because nothing is memorable, not because they lack features. Decide the one thing (a specimen list, a live demo, a typographic system, a photo essay, a data visualization).
5. **Rewrite the token layer first.** Replace ad-hoc colors/spacing/type with roles. Validate contrast in light and dark.
6. **Apply to one representative page before rolling out.** Hero + one content section + footer. Review screenshots at 375 and 1440. Run the slop tests. Then roll the pattern across pages.

**Avoid trading one template for another.** A site built on "hero + three cards" stays generic even with new colors. The restyle must change the information layout where the audit found template structure.

---

## 4. Section-by-section restyle

For each existing section, choose one action:

| Action | When |
|---|---|
| **Keep** | It works, is specific, and fits the new direction. Leave it alone. |
| **Restyle** | Content/structure is right; visual treatment fits the new tokens/layout. |
| **Merge** | Two sections make the same argument or repeat the same CTA. |
| **Cut** | Filler (logo clouds with fake logos, generic testimonial grids, FAQ filler, repeated CTA bands). |
| **Rewrite** | Content is generic, inaccurate, or unclear. Write the real thing first, then layout it. |
| **Redesign** | The section's content needs a different format (features → annotated screenshot; pricing cards → comparison table; team grid → editorial list). |
| **Add** | The decision path is missing proof, pricing, location, process, or a real action. |

Then check the page-level rhythm: does any section repeat the previous one? Is the primary action reachable at the right moments? Does the page open with the most specific thing?

---

## 5. Component mapping

Map old components to new primitives instead of restyling each instance.

Example:

| Old | New | Notes |
|---|---|---|
| `.btn-primary` with gradient + glow | `Button` primary: solid `--primary` with `--primary-ink`; focus-visible; 44px min height; loading/disabled | Remove gradient unless brand requires |
| `.card` (used for everything) | `ArticleCard` (interactive, whole-card link), `SpecRow` (catalog), plain `Section` blocks | Delete border/shadow where separation is not needed |
| Custom JS dropdown | Native `<select>` or popover + button | Keyboard, mobile, and screen reader behavior come free |
| JS accordion | `<details name="…">` or button + region | Keep state and styling; no animation that hides content |
| Fake modal div | `<dialog>` with `showModal()` | Focus trap, Escape, backdrop built in |
| Icon font | Inline SVG sprite | One family/stroke, accessible names |
| `div` hero with background | `<section>` with `<h1>`, `<p>`, CTA, real `<img>`/demo | LCP image gets priority; text stays real text |

Keep a mapping document when the restyle is large so new components don't drift back into old patterns.

---

## 6. Copy rewrite pass

Generic copy is often the biggest slop tell, and the easiest high-impact fix.

1. Extract every heading, paragraph, button, label, and meta description.
2. Rewrite the hero first: what it is, who for, why different, what next. Use real facts from the user/workspace.
3. Replace feature adjectives with mechanisms and outcomes.
4. Replace "Get Started"/"Learn More" with action-specific labels.
5. Cut sections' first sentences and any sentence that repeats an earlier claim.
6. Remove filler from the anti-slop list. Read aloud.
7. Mark anything needing user confirmation (pricing, claims, legal, names) as `[TODO: …]` and keep a small list for approval. Don't invent legal or factual claims.

Use [../../web-ui-standard/references/content-ux.md](../../web-ui-standard/references/content-ux.md).

---

## 7. Site-type upgrade notes

| Site type | Highest-leverage upgrades |
|---|---|
| Marketing / SaaS landing | Rewrite hero around a concrete job; replace card grid with product proof/demo; kill fake logo cloud and invented stats; add real pricing context; fix LCP hero + font loading; add keyboard-accessible nav and dialog |
| Docs | Fix navigation/search; add versioning and copyable code examples; readable typography/measure; table of contents; accessible code blocks; fast static rendering; metadata |
| E-commerce / catalog | Product image hierarchy and art direction; filters that work on mobile; price/shipping/returns clarity; remove popups; optimize LCP product image and CLS; cart/checkout labels and errors |
| Blog / publication | Typography and measure; author/date; related content; reading experience; rss/structured data; LCP image; pagination; remove share-widget bloat |
| Portfolio / studio | Lead with real work in a browsable index; case study structure (problem, role, result); replace "passionate designer" bio; fast images; contact clarity |
| Dashboard / app | Primary task hierarchy; table usability (sort/filter/empty/loading/error); form states; keyboard; performance of lists; navigation clarity |
| Nonprofit / campaign | Concrete problem + evidence; clear donation action with context; transparency; real photos/stories; fast mobile performance; accessible donation form |
| Local business / restaurant | Menu with prices; hours/location/map; reservation/book action; real photos; local business structured data; mobile tap targets |

---

## 8. Review loop

After each visual batch:

1. Screenshot the key pages at 375 and 1440 (plus 320 and full-page).
2. Compare before/after. Ask: has the page become more **specific**, or merely more modern-looking?
3. Run the swap and one-accessory tests.
4. Check preserved items are still present.
5. Run the static audit and keyboard pass on touched flows.
6. If the page still reads as a template, return to the direction and section actions — don't sprinkle more effects.

---

## 9. Change management

- Work on a branch; commit per batch with clear messages.
- Prefer several small previewable changes to one giant PR.
- Keep old and new markup behind a flag only when a phased rollout is required; otherwise replace cleanly and delete dead code after verification.
- Never mix dependency upgrades with a visual redesign in the same unverified change unless unavoidable.
- Record before/after metrics and screenshots in the final report.
