# Upgrade report — <site / product>

> Before/after, with evidence. Replace prompts, delete this quote block.

## Summary

- **Mode:** <refresh | restyle | modernize | rebuild>
- **Scope delivered:** <pages, components, flows>
- **Headline result:** <one or two sentences with numbers>
- **Date / branch / commit:** <…>

## Before / after

| Metric or check | Before | After | How measured |
|---|---|---|---|
| Lighthouse mobile Performance | | | |
| Lighthouse mobile Accessibility | | | |
| Lighthouse mobile Best Practices | | | |
| Lighthouse mobile SEO | | | |
| LCP (lab / field) | | | |
| INP or TBT (lab) | | | |
| CLS | | | |
| JS transferred (initial) | | | |
| CSS transferred | | | |
| Image weight (largest) | | | |
| Static audit errors / smells | | | |
| Keyboard issues found | | | |
| Contrast failures | | | |
| 320px overflow issues | | | |
| Console errors | | | |

Attach or reference before/after screenshots at 375px, 768px, and 1440px.

## Changes by batch

### Batch 1 — <name>

- **Findings addressed:** F-01, F-02
- **What changed:**
  - <file> — <change and why>
- **Verification:** <commands/tests/screenshots performed>
- **Notes / trade-offs:** <…>

### Batch 2 — <name>

- **Findings addressed:**
- **What changed:**
- **Verification:**
- **Notes / trade-offs:**

## Verification performed

- [ ] Tests / typecheck / build pass
- [ ] Keyboard-only walkthrough of core flows
- [ ] 320 / 375 / 768 / 1024 / 1440 / 1920 widths and 200% zoom
- [ ] Reduced motion and forced colors
- [ ] Lighthouse re-run (mobile and desktop)
- [ ] Links, forms, and analytics events checked
- [ ] `node scripts/audit-site.mjs <project>` re-run
- [ ] No new console errors or network failures

## Remaining issues and recommended next steps

| Item | Severity | Why deferred | Suggested next action |
|---|---|---|---|
| | | | |

## Rollback

- <how to revert: branch, tag, flag, or deploy command>
