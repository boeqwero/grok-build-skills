# Sources and verification

What the facts in this bundle are based on, and when they were checked. All content is original; the existing Grok skills on this machine were read only for format and placement conventions, not copied.

## Grok Build skill format

- Grok Build user guide, "Skills": `~/.grok/docs/user-guide/08-skills.md` — locations and discovery (`<dir>/.grok/skills/`, nested folders, `$GROK_HOME`), frontmatter fields (`name`, `description`, `when-to-use`, `argument-hint`, `license`, `metadata`, …), placeholders filled on the shell route only, 100,000-byte body cap, `grok inspect` / `grok inspect --json`.
- Bundled `skill-design-principles` skill (`~/.grok/bundled/skills/skill-design-principles/SKILL.md`) — single source of truth, concise bodies, references on demand.

## Baseline / browser support

- **Web Platform Dashboard API**: `https://api.webstatus.dev/v1/features` (queried **2026-12-17**) — Baseline status (`widely` / `newly` / `limited`), low dates, and per-browser implementation versions for the features listed in `shared/browser-baseline.md`.
- **webstatus.dev**: https://webstatus.dev — live feature lookup; re-check there before launch decisions.
- **CSS Conditional Rules Level 5** (Editor's Draft, 1 December 2026): https://drafts.csswg.org/css-conditional-5/ — container query syntax including name-only container queries, style queries, `@supports` extensions.
- **MDN Web Docs** — usage and syntax checks for View Transitions (`document.startViewTransition`, `@view-transition`), scroll-driven animations (`animation-timeline`, `scroll()`, `view()`, `animation-range`), CSS anchor positioning (`anchor-name`, `position-anchor`, `position-area`, `position-try-fallbacks`), `@scope`, and related CSS/HTML features.

## Standards and guidance referenced

- **WCAG 2.2** (W3C Recommendation, October 2023): https://www.w3.org/TR/WCAG22/ — criteria cited in `shared/quality-floor.md` and the accessibility references (1.4.3, 1.4.4, 1.4.10, 1.4.11, 1.4.12, 2.1.1, 2.2.1, 2.2.2, 2.4.3, 2.4.11, 2.5.7, 2.5.8, 3.3.1–3.3.3, 3.3.7, 3.3.8, 3.2.6).
- **WAI-ARIA Authoring Practices Guide (APG)**: https://www.w3.org/WAI/ARIA/apg/ — widget keyboard patterns (dialog, menu button, tabs, combobox, disclosure, tooltip).
- **Core Web Vitals** (web.dev): https://web.dev/articles/vitals — LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile.
- **Baseline** (web-platform-dx): https://web-platform-dx.github.io/web-features/ — tier definitions (Widely / Newly / Limited) and the 30-month threshold.
- **HTML Living Standard** (WHATWG): https://html.spec.whatwg.org/ — `<dialog>`, popover, `inert`, `<search>`, `<details name>`, `closedby`, command invokers, `field-sizing`, form validation.
- **MDN HTTP headers / Security**: https://developer.mozilla.org/en-US/docs/Web/HTTP — caching, CSP, `Referrer-Policy`, `X-Content-Type-Options`.

## Verification performed for this bundle

- `./validate.sh` — required files, frontmatter, body size cap, relative Markdown links, shell syntax, `node --check` on `scripts/audit-site.mjs`, version consistency.
- `scripts/audit-site.mjs` exercised against temporary fixtures in `/tmp/user/1000/opencode/audit-fixture` (a deliberately sloppy page, a broken page missing required metadata/labels, and a clean page); no user projects were scanned or modified.
- Baseline statuses and dates copied from the API responses on 2026-12-17. Statuses change; the bundle instructs agents to re-check at `webstatus.dev`.

## Not independently verified here

- Screen-reader behavior, Lighthouse scores, and real-device rendering depend on the environment where a skill is run; the skills require the agent to report which checks were actually performed.
- Browser implementation details beyond the API's availability dates (specific bugs, edge cases) are not exhaustively catalogued; each reference tells the agent to test fallbacks in a real browser.
