# Upgrade audit — <site / product>

> Evidence first. Every finding needs a file:line reference, a reproducible check, or a screenshot/metric. Replace prompts, delete this quote block.

## Snapshot

- **Date:** <YYYY-MM-DD>
- **Target:** <local URL / staging URL / repository path>
- **Branch / commit:** <branch @ sha>
- **Stack:** <framework, CSS approach, build tool, package manager>
- **Scope requested:** <pages, flows, locales, what must not change>
- **Tools available:** <browser tool / Lighthouse / axe / none>
- **Mode recommendation:** <refresh | restyle | modernize | rebuild>

## Baseline measurements

| Check | Result | Notes |
|---|---|---|
| Lighthouse mobile — Performance / Accessibility / Best Practices / SEO | <scores or "not available"> | |
| Core Web Vitals (field, if available): LCP / INP / CLS | | |
| Lab LCP / CLS / TBT (mobile) | | |
| Console errors | | |
| Page weight / requests / JS transferred | | |
| Keyboard-only walkthrough | <pass / issues> | |
| 320px and 200% zoom check | <pass / issues> | |
| Screenshots captured (widths) | <list> | |

## Scorecard

Score each category 0–4 using the anchors in `skills/web-ui-upgrade/references/audit-rubric.md`.

| # | Category | Score 0–4 | Strongest evidence |
|---|---|---|---|
| 1 | Content and trust | | |
| 2 | Information architecture and flow | | |
| 3 | Visual direction and slop resistance | | |
| 4 | Typography | | |
| 5 | Color and theming | | |
| 6 | Layout and responsiveness | | |
| 7 | Interaction and states | | |
| 8 | Accessibility (WCAG 2.2 AA) | | |
| 9 | Performance | | |
| 10 | SEO and metadata | | |
| 11 | Code, design system, maintainability | | |

## Findings

Use IDs like `F-01`. Severity: **P0** blocks use/access/trust or is a launch blocker; **P1** clearly hurts comprehension, conversion, or quality; **P2** polish and consistency.

### P0 — must fix before anything ships

| ID | Category | Evidence (file:line / URL / metric) | Problem | Fix | Verification |
|---|---|---|---|---|---|
| | | | | | |

### P1 — important upgrades

| ID | Category | Evidence | Problem | Fix | Verification |
|---|---|---|---|---|---|
| | | | | | |

### P2 — polish

| ID | Category | Evidence | Problem | Fix | Verification |
|---|---|---|---|---|---|
| | | | | | |

## What to preserve

- **Brand equity:** <logo, colors, voice, marks that must survive>
- **Content equity:** <pages, copy, data, SEO rankings>
- **URLs and SEO:** <must-keep URLs, redirects needed>
- **Analytics / events:** <events and conversions that must keep firing>
- **Working features:** <flows already good that must not regress>
- **Accessibility wins:** <what already works>

## Proposed batches

| Batch | Goal | Findings covered | Risk | Verification |
|---|---|---|---|---|
| 1. Quick wins | | | low | |
| 2. Foundation | | | | |
| 3. Art direction / layout | | | | |
| 4. Modernization / performance | | | | |

## Open questions / approvals needed

- <question requiring user sign-off, e.g. rebuild scope, content changes, brand changes>
