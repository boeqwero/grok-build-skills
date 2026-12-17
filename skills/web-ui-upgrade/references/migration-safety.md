# Migration and regression safety

An upgrade that breaks a URL, a form, an analytics event, or a checkout is worse than the design it replaced. This file covers the changes that carry regression risk and how to make them safely.

---

## 1. Working safely

- **Branch first.** Create a branch per upgrade (e.g. `upgrade/ui-refresh`), commit in small logical batches, and keep the diff reviewable. If the directory is not under version control, initialize git or make a backup copy before editing, and say so.
- **Do not touch uncommitted user work.** Check `git status` before starting. If there are unrelated changes, leave them intact; don't stash or reformat them.
- **Keep each batch deployable.** A batch should build, pass tests, and not leave half-migrated styles or routes.
- **Prefer additive changes first.** Add tokens/utilities/components alongside old ones, migrate usages, then delete the old ones after searching for references.
- **Record the rollback path** before deploying: branch/tag, revert commit, feature flag, previous deploy, or database migration rollback. Put it in `UPGRADE-REPORT.md`.

---

## 2. URLs, routing, and SEO

Rules for any change that adds, removes, or renames a page:

1. **Preserve URLs by default.** If a URL ranks, is linked externally, or is in printed material, keep it. Changing design never requires changing a URL.
2. **If a URL must change**, add a 301 redirect from the old path to the new one on the server/CDN (not a client-side redirect or meta refresh). Redirect in one hop; avoid chains and loops.
3. **Update internal links** to the new URL (navigation, footer, body links, sitemap, canonicals, structured data URLs, social profiles).
4. **Update canonicals** on every affected page; check for pages that previously canonicalized elsewhere.
5. **Sitemap and robots:** regenerate `sitemap.xml` after route changes; ensure `robots.txt` doesn't block the new paths or CSS/JS assets.
6. **Trailing slash and case:** keep the existing convention; don't introduce duplicate URLs (`/about` vs `/about/`).
7. **Keep `noindex` only where intended** — check that staging/preview noindex didn't ship to production and that public pages aren't accidentally `noindex`.
8. **Structured data:** if page content changes (prices, reviews, events, FAQ), update JSON-LD so it still matches visible content. Validate after deploy.
9. **Old assets:** if you remove images/pages referenced by external sites, prefer leaving a lightweight redirect or a 410 with a helpful page rather than a hard 404.
10. **Verify after deploy:** check status codes (`curl -I`) for the top 20 URLs, old and new; click internal links; check the sitemap URLs return 200.

For framework migrations (e.g. static HTML → Next.js, Pages Router → App Router), build the URL map from the old route inventory first; treat every missing route as a bug.

---

## 3. Analytics, tracking, and conversion

Visual changes frequently break tracking by removing the element, changing its text, or moving it inside a different handler.

- Inventory every event/conversion before editing: `data-*` attributes, `gtag`/`track` calls, form `id`/`name` attributes, button selectors used by tag managers or A/B tools, UTM handling.
- Keep the same tracking hooks (attributes/IDs) on the new elements, or update the analytics configuration in the same batch. Prefer stable `data-analytics` hooks over text/class selectors.
- If you change selectors that external tag manager triggers depend on, add a transition period with both the old and new hooks, then remove the old one after confirmation.
- Test with analytics debug mode/network tab: click each tracked CTA and confirm the event fires once.
- Do not add new trackers, pixels, or third-party scripts as part of a UI upgrade unless asked. Do not remove consent gating.
- Test every form/checkout end-to-end on staging (submission, email/integration receipt, success page, error handling). Confirm the destination endpoint and from-address are unchanged.

---

## 4. CSS refactors and design systems

- **Migrate tokens first**; then components; then page-specific overrides. Delete old variables only after `grep` shows no references.
- **Search before deleting classes:** dynamic class names (template literals, `class:list`, CMS rich text, JS toggles) don't show up in static grep. Check content/CMS and scripts too.
- **Scope changes:** if the upgrade touches only some pages, scope new styles under a page/section class or feature flag rather than restyling shared components globally.
- **Watch for global element selectors** (`a`, `button`, `h2`, `p`); changes there reach every page. Move to component classes or `:where()` base styles deliberately.
- **Visual regression:** if the project has screenshot tests, run them; otherwise keep before/after screenshots of each key template at 375 and 1440px and compare.
- **Third-party embeds/widgets** (maps, chat, payment fields, cookie banner) pick up some global CSS. Check them after global changes and isolate with `:where()` or scoped styles.
- **Dark mode:** if the old site had a partial dark mode, decide explicitly whether to complete or remove the toggle; never leave a toggle that only flips the background.

---

## 5. JavaScript and component changes

- **Replace custom widgets with native ones individually**, not all at once. Verify focus, keyboard, ARIA state, and form submission after each replacement.
- **Keep behavior contracts:** URL hash changes, query params, `localStorage` keys, event names, and public component props/API. If you must change them, write a small compatibility shim or migrate stored data.
- **ESM/CJS and build tool:** check the bundler config before changing import style; run build after each dependency or module change.
- **Remove a library only after** searching imports/dynamic imports and confirming no tests or scripts rely on it; run the full build and test suite in the same commit.
- **Hydration-sensitive markup:** when moving to SSR/SSG, ensure markup is deterministic (no `Date.now()`/`Math.random()` in render, locale-stable number/date formatting) to avoid hydration mismatches.
- **Progressive enhancement:** interactive features should fail visibly and gracefully if JS fails; links/forms still work where possible.

---

## 6. Dependency and framework upgrades

Do these as a separate batch from visual changes whenever possible.

1. Read the changelog/upgrade guide for **every major version** in the range you are skipping; list breaking changes that affect this codebase.
2. Check Node/package-manager versions and engines.
3. Upgrade one package (or one tightly-coupled group) at a time; install with the existing lockfile workflow (don't mix npm/pnpm/yarn).
4. Run typecheck, tests, and build after each step; commit per step so bisecting is possible.
5. For frameworks: run the official codemod first, then fix remaining errors; don't hand-migrate what the codemod can do.
6. Run `npm audit` / `pnpm audit` and review new advisories; remove packages that are abandoned and unused.
7. Verify runtime behavior in a browser, not just a green build: routes, forms, auth, and critical interactions.

---

## 7. Content and legal safety

- Don't change legal text, prices, medical/financial claims, or contact details as a "copy improvement" without flagging them for the user's approval.
- Keep existing disclaimers, consent checkboxes, cookie notices, and accessibility statements unless the user asks to change them; if restyling cookie/consent UI, keep it compliant and non-coercive.
- When replacing stock photos or placeholders, confirm licensing and that image alt text doesn't claim something the photo doesn't show.
- Translated strings: changing copy breaks i18n keys or leaves stale translations. Update locale files together or mark new strings for translation; don't delete keys still used by other locales.

---

## 8. Rollout and rollback

- **Preview deploy** on the branch before production. Run the final audit on the preview URL (caching and headers differ from local).
- **Rollback plan:** choose in advance — revert commit, re-deploy previous build, flip feature flag off, or restore DB backup (if migrations). Write the exact command or button in `UPGRADE-REPORT.md`.
- **Database/schema changes** (if any): make them backward-compatible (add before remove), deploy code that reads both shapes, backfill, then remove old fields in a later release.
- **Feature flags** (if used): keep them short-lived; record owner and cleanup date.
- **Post-deploy checks:** key URLs return 200; no console errors on load; one conversion/form submitted or simulated; Lighthouse spot check; analytics events visible; Core Web Vitals monitored.
- **Monitoring window:** check error tracking and RUM/analytics for 24–72 hours after deploy for regressions the local checks can't see.

---

## 9. Migration checklist

- [ ] Branch created; unrelated work untouched; rollback path recorded
- [ ] Route inventory compared before/after; redirects in place; no orphaned links
- [ ] Canonicals, sitemap, robots, structured data updated
- [ ] Analytics events/hooks verified on new controls; consent intact; no new trackers
- [ ] Forms/checkout tested end-to-end on staging
- [ ] Old tokens/classes/components removed only after reference search
- [ ] Global CSS changes checked on pages outside the main scope and on third-party widgets
- [ ] Dependencies upgraded separately and verified with build/tests/runtime
- [ ] Legal, prices, claims, translations handled deliberately
- [ ] Preview deploy audited; post-deploy checks run; monitoring window agreed
