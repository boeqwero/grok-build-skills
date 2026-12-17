# grok-build-skills

Three Grok Build skills for building and upgrading web UI that looks commissioned rather than generated.

| Skill | Slash command | Use when |
|---|---|---|
| **web-ui-standard** | `/web-ui-standard` | Building a new site, page, dashboard, or component from scratch — with a brief-specific art direction, real content, working states, WCAG 2.2 AA, and performance budgets. |
| **web-ui-upgrade** | `/web-ui-upgrade` | Auditing and upgrading an existing site — evidence-based findings, preserved equity, batched changes, before/after measurements, no regressions. |
| **web-ui-modern** | `/web-ui-modern` | Building or modernizing with current web-platform features — container queries, `:has()`, popover, `<dialog>`, view transitions, anchor positioning, scroll-driven animation — with correct **Baseline** fallbacks and a contemporary (not generic) direction. |

All three share one anti-slop taxonomy, one measurable quality floor, one browser-baseline table (snapshot: **December 2026**), reusable brief/audit/report templates, and a zero-dependency static audit scanner.

---

## Install

Requirements: Grok Build (`grok`), and Node.js ≥ 18 for the audit script. The shell installers need bash.

### User scope (all projects)

```bash
cd grok-build-skills
./install.sh
```

This copies the whole bundle to `${GROK_HOME:-~/.grok}/skills/grok-build-skills/` so the nested skills, their relative references (`../../shared/…`, `../../templates/…`), and the audit script stay together.

Verify Grok found them:

```bash
grok inspect            # human-readable
grok inspect --json     # machine-readable
```

You should see `web-ui-standard`, `web-ui-upgrade`, and `web-ui-modern` listed as `user` skills. Re-running the installer after an update needs `--force` (it replaces only a folder that looks like a previous install of this bundle).

### Project scope (one repository)

```bash
cd /path/to/your/project
/path/to/grok-build-skills/install.sh --project
```

Installs to `./.grok/skills/grok-build-skills/`. Run Grok from that project (or a subdirectory) to pick it up. Commit `.grok/skills/grok-build-skills/` to share the skills with the team.

### Custom location / manual

```bash
./install.sh --dest /path/to/your/skills/grok-build-skills
```

Or copy this folder manually to `~/.grok/skills/grok-build-skills` (or your project's `.grok/skills/grok-build-skills`). Do not copy only the three `SKILL.md` files: they link to `../../shared`, `../../templates`, and `../../scripts` at the bundle root.

### Uninstall

```bash
~/.grok/skills/grok-build-skills/uninstall.sh           # user scope
./.grok/skills/grok-build-skills/uninstall.sh --project  # project scope from the project root
```

The uninstaller refuses to delete a folder that doesn't look like this bundle unless you pass `--force`.

---

## Using the skills

Skills can be invoked explicitly as slash commands or triggered automatically from their descriptions.

### Build a new site

```text
/web-ui-standard a portfolio for a letterpress studio in Porto; real projects and a contact form
```

The skill makes the agent: read the workspace → write a one-page `DESIGN.md` direction (concept, tokens, voice, anti-slop review) → write real content → build tokens, semantics, primitives, layout, states → run the static audit and browser checks → report what it verified.

### Upgrade an existing site

```text
/web-ui-upgrade audit and upgrade marketing site in ./web — it feels generic and Lighthouse accessibility is 71
```

The skill makes the agent: inventory the stack and baseline metrics before touching anything → score 11 categories with evidence → write `UPGRADE-AUDIT.md` findings (P0/P1/P2) → agree the mode (refresh / restyle / modernize / rebuild) and what to preserve → implement verified batches → fill `UPGRADE-REPORT.md` with before/after numbers and rollback.

### Build modern

```text
/web-ui-modern rebuild this catalog page using container queries, popover filters, and a view transition to the detail page — keep it working without those features
```

The skill makes the agent: check each feature's Baseline tier → choose fallbacks → use native components and modern CSS as the default toolkit → keep motion purposeful → verify the page with each Newly/Limited feature disabled → report a Baseline/fallback matrix.

### Combined workflows

- New build that wants current platform features: `/web-ui-modern` uses the same quality floor and links to the standard skill's craft references.
- Existing site that needs a visual overhaul and modernization: `/web-ui-upgrade` pulls in `web-ui-modern` recipes and Baseline rules for its modernization batches.
- Installing `web-ui-upgrade` or `web-ui-standard` alone still works; cross-skill links are optional ("if installed") and every skill carries its own routing table to the shared files.

---

## What's inside

```text
grok-build-skills/
├── README.md  LICENSE  VERSION
├── install.sh  uninstall.sh  validate.sh
├── skills/
│   ├── web-ui-standard/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── art-direction.md      # finding a subject-specific direction, archetypes, mini-briefs
│   │       ├── visual-system.md      # type, OKLCH color roles, dark mode, space, shape, imagery
│   │       ├── layout-responsive.md  # grid, rhythm, hero, navigation, app layouts, breakpoints
│   │       ├── content-ux.md         # voice, copy, CTA labels, forms, empty/loading/error/success
│   │       ├── interaction-a11y.md   # semantics, keyboard, forms, overlays, ARIA, testing
│   │       └── performance-seo.md    # LCP/INP/CLS, images, fonts, JS, rendering, metadata
│   ├── web-ui-upgrade/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── audit-rubric.md       # evidence rules, severity, 11-category 0–4 scorecard, commands
│   │       ├── redesign-playbook.md  # modes, what to preserve, section-by-section restyle
│   │       ├── upgrade-recipes.md    # 18 detect → fix → verify recipes
│   │       └── migration-safety.md   # URLs/SEO, analytics, CSS refactors, dependencies, rollback
│   └── web-ui-modern/
│       ├── SKILL.md
│       └── references/
│           ├── modern-css.md         # layers, nesting, :has(), container queries, OKLCH, @scope, fallbacks
│           ├── modern-components.md  # dialog, popover, anchor positioning, details, forms, view transitions
│           ├── motion.md             # jobs of motion, @starting-style, scroll-driven, reduced motion
│           ├── modern-architecture.md# rendering, CSS/JS structure, native APIs, web components, tooling
│           └── modern-art-direction.md # contemporary idioms, what is dated now, capability-as-expression
├── shared/
│   ├── anti-slop.md                  # the 10 slop families, three tests, replacement table, review protocol
│   ├── quality-floor.md              # WCAG 2.2 AA, responsiveness, states, budgets, SEO, security, DoD
│   └── browser-baseline.md           # Baseline tiers snapshot (2026-12-17) + fallback rules
├── templates/
│   ├── DESIGN.md                     # one-page design direction + tokens + voice + slop review
│   ├── UPGRADE-AUDIT.md              # snapshot, baseline metrics, scorecard, findings, batches
│   └── UPGRADE-REPORT.md             # before/after metrics, changes by batch, rollback
├── scripts/
│   └── audit-site.mjs                # zero-dependency static scanner (errors + slop smells)
└── docs/
    └── sources.md                    # standards and references consulted
```

Each skill is a short procedure (well under Grok's 100 KB body cap) that routes to the reference files on demand. Shared material lives once at the bundle root; nothing is duplicated inside a skill.

---

## The static audit script

```bash
node scripts/audit-site.mjs <project-dir> [options]
```

Zero dependencies, Node ≥ 18. It walks HTML/CSS/component files (skipping `node_modules`, `dist`, `.next`, `build`, etc.) and reports three severities:

- **error** — baseline failures: missing doctype/lang/title/description/viewport, zoom blocked, missing `alt`, dead links (`href="#"`), form controls without labels, lorem ipsum.
- **smell** — heuristics for generic AI design: purple/indigo gradients, gradient text, glassmorphism, large blur blobs, tracked uppercase eyebrows, fade-up animation, `h-screen`, uniform large radii, removed outlines, default AI fonts (Inter, Poppins, Space Grotesk…), emoji UI, placeholder image services, slop copy ("elevate", "seamless", "unlock the power", "trusted by teams"…), placeholder copy, generic CTA labels, `01/02/03` markers, middle-dot meta strings.
- **info** — review notes: generic placeholder names, TODO/FIXME, placeholder-like copy.

Options: `--json`, `--fail-on-error`, `--strict` (smells fail too), `--max-files <n>`, `--help`, `--version`.

**Smells are prompts, not verdicts.** A purple gradient is allowed when the brief genuinely asks for it and it is executed with intent. The scanner is a first pass; rendered review, keyboard testing, and manual accessibility checks still apply.

---

## Standards this bundle enforces

- **Anti-slop** — ten families (fake specificity, template IA, default palette/decoration, default typography, card soup, motion wallpaper, icon clichés, absent states, stack smells, overclaim copy) with concrete replacements and the swap / screenshot / one-accessory tests. See [shared/anti-slop.md](shared/anti-slop.md).
- **Quality floor** — WCAG 2.2 AA (contrast, keyboard, focus visibility, 24 px targets, reflow, 200 % zoom, reduced motion, forced colors), responsive widths 320–1920, all interaction states, Core Web Vitals budgets (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1), SEO/metadata, security basics, and a definition of done. See [shared/quality-floor.md](shared/quality-floor.md).
- **Browser baseline** — snapshot of Baseline tiers checked against the Web Platform Dashboard API on **2026-12-17**: Widely = use freely; Newly = use with a real fallback; Limited = progressive enhancement only, behind feature detection. Statuses move; re-check at [webstatus.dev](https://webstatus.dev) before launch decisions. See [shared/browser-baseline.md](shared/browser-baseline.md).

---

## Customizing and validating

- **Edit the shared files once** — all skills link to `shared/`, `templates/`, and `scripts/` at the bundle root.
- **Add a reference** inside a skill's `references/` folder and route to it from that skill's `SKILL.md` table.
- **Validate before sharing or installing:**

```bash
./validate.sh
```

It checks required files, frontmatter fields and name/description rules, the 100,000-byte body cap, every relative Markdown link, shell syntax, and runs `node --check` plus `--version` on the audit script.

- **Refresh the Baseline snapshot** periodically via `https://api.webstatus.dev/v1/features` and update `shared/browser-baseline.md` (tiers and dates).
- **Do not install the bundle twice under different folder names** unless you intend to have duplicate skill names: Grok deduplicates skills by name in priority order.

---

## Design notes and limitations

- Skills are instructions for the agent, not runtime code. Their effectiveness depends on the model following them; the audit script and checklists make quality concrete and verifiable, but rendered checks (screenshots, Lighthouse, screen readers) require the agent to have browser tools available. The skills tell the agent to state honestly when a tool was unavailable.
- Baseline statuses are a snapshot and will age; the files say so and point to the live sources.
- The audit script is heuristic and static: it cannot see computed contrast, rendered layout, or runtime behavior. It supplements, not replaces, browser testing.
- Content is original (MIT). Sources consulted are listed in [docs/sources.md](docs/sources.md).

## License

MIT — see [LICENSE](LICENSE).
