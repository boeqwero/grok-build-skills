#!/usr/bin/env bash
# Validate the grok-build-skills bundle before installing or sharing it.
set -uo pipefail

ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT" || exit 2

ERRORS=0
WARNINGS=0
ok()   { printf '  ok    %s\n' "$1"; }
err()  { printf '  FAIL  %s\n' "$1"; ERRORS=$((ERRORS + 1)); }
warn() { printf '  warn  %s\n' "$1"; WARNINGS=$((WARNINGS + 1)); }
section() { printf '\n%s\n' "$1"; }

# ---------------------------------------------------------------- 1. files
section "Required files"
REQUIRED=(
  VERSION LICENSE README.md install.sh uninstall.sh validate.sh
  docs/sources.md
  shared/anti-slop.md shared/quality-floor.md shared/browser-baseline.md
  templates/DESIGN.md templates/UPGRADE-AUDIT.md templates/UPGRADE-REPORT.md
  scripts/audit-site.mjs
  skills/web-ui-standard/SKILL.md
  skills/web-ui-standard/references/art-direction.md
  skills/web-ui-standard/references/visual-system.md
  skills/web-ui-standard/references/layout-responsive.md
  skills/web-ui-standard/references/content-ux.md
  skills/web-ui-standard/references/interaction-a11y.md
  skills/web-ui-standard/references/performance-seo.md
  skills/web-ui-upgrade/SKILL.md
  skills/web-ui-upgrade/references/audit-rubric.md
  skills/web-ui-upgrade/references/redesign-playbook.md
  skills/web-ui-upgrade/references/upgrade-recipes.md
  skills/web-ui-upgrade/references/migration-safety.md
  skills/web-ui-modern/SKILL.md
  skills/web-ui-modern/references/modern-css.md
  skills/web-ui-modern/references/modern-components.md
  skills/web-ui-modern/references/motion.md
  skills/web-ui-modern/references/modern-architecture.md
  skills/web-ui-modern/references/modern-art-direction.md
)
for f in "${REQUIRED[@]}"; do
  if [[ -f "$f" ]]; then :; else err "missing required file: $f"; fi
done
[[ $ERRORS -eq 0 ]] && ok "all ${#REQUIRED[@]} required files present"

for f in install.sh uninstall.sh validate.sh scripts/audit-site.mjs; do
  [[ -x "$f" ]] || warn "$f is not executable (chmod +x recommended)"
done

# ------------------------------------------------------------ 2. skills
section "Skill frontmatter and body limits"
ALLOWED_KEYS=" name description when-to-use allowed-tools argument-hint user-invocable disable-model-invocation model effort license compatibility metadata "
SKILL_COUNT=0
for dir in skills/*/; do
  [[ -d "$dir" ]] || continue
  slug="$(basename "$dir")"
  file="${dir}SKILL.md"
  SKILL_COUNT=$((SKILL_COUNT + 1))
  if [[ ! -f "$file" ]]; then err "$slug: SKILL.md missing"; continue; fi

  first="$(head -n 1 "$file")"
  if [[ "$first" != "---" ]]; then err "$slug: SKILL.md must start with a '---' frontmatter line"; continue; fi
  close="$(awk 'NR > 1 && /^---[[:space:]]*$/ { print NR; exit }' "$file")"
  if [[ -z "$close" ]]; then err "$slug: frontmatter closing '---' not found"; continue; fi

  # Unknown frontmatter keys
  while IFS= read -r key; do
    [[ -z "$key" ]] && continue
    if [[ "$ALLOWED_KEYS" != *" $key "* ]]; then err "$slug: unknown frontmatter key '$key'"; fi
  done < <(sed -n "2,$((close - 1))p" "$file" | grep -E '^[A-Za-z][A-Za-z0-9-]*:' | sed 's/:.*//')

  name="$(sed -n "2,$((close - 1))p" "$file" | sed -n 's/^name:[[:space:]]*//p' | head -n 1 | sed 's/^["'"'"']//; s/["'"'"']$//')"
  desc="$(sed -n "2,$((close - 1))p" "$file" | sed -n 's/^description:[[:space:]]*//p' | head -n 1)"
  wtu="$(sed -n "2,$((close - 1))p" "$file" | sed -n 's/^when-to-use:[[:space:]]*//p' | head -n 1)"

  if [[ -z "$name" ]]; then err "$slug: missing 'name' in frontmatter"
  elif [[ "$name" != "$slug" ]]; then err "$slug: frontmatter name '$name' does not match folder name"
  elif [[ ! "$name" =~ ^[a-z0-9]([a-z0-9-]*[a-z0-9])?$ ]]; then err "$slug: name '$name' must be lowercase letters, digits, hyphens"
  elif (( ${#name} < 2 || ${#name} > 64 )); then err "$slug: name length must be 2–64 characters"
  fi

  if [[ -z "$desc" || ${#desc} -lt 40 ]]; then err "$slug: description missing or too short (${#desc} chars)"; fi
  if [[ -z "$wtu" ]]; then warn "$slug: no when-to-use field"; fi

  body_bytes="$(tail -n +"$((close + 1))" "$file" | wc -c | tr -d '[:space:]')"
  if (( body_bytes > 100000 )); then err "$slug: SKILL.md body is $body_bytes bytes (limit 100000)"; fi

  if grep -q '\${SKILL_DIR}' "$file"; then warn "$slug: uses \${SKILL_DIR}, which is not substituted when the skill is loaded via the skill tool; prefer relative links"; fi

  if [[ -n "$name" && "$name" == "$slug" ]]; then
    ok "$slug — frontmatter valid, body ${body_bytes} bytes"
  fi
done
if (( SKILL_COUNT != 3 )); then err "expected 3 skills under skills/, found $SKILL_COUNT"; fi

# --------------------------------------------------------- 3. markdown links
section "Relative markdown links"
link_checked=0
link_failed=0
while IFS= read -r -d '' mdfile; do
  dir="$(dirname "$mdfile")"
  # Strip fenced code blocks, then pull markdown link/image targets.
  while IFS= read -r raw; do
    # raw is "](" ... ")"
    target="${raw#*](}"
    target="${target%)}"
    target="${target#"${target%%[![:space:]]*}"}"
    target="${target%"${target##*[![:space:]]}"}"
    case "$target" in
      http://*|https://*|mailto:*|tel:*|"#"*) continue ;;
      " "*|"") continue ;;
    esac
    path_part="${target%%#*}"
    path_part="${path_part%%\?*}"
    [[ -z "$path_part" ]] && continue
    link_checked=$((link_checked + 1))
    if [[ ! -e "$dir/$path_part" ]]; then
      err "$mdfile: broken link -> $target"
      link_failed=$((link_failed + 1))
    fi
  done < <(awk '
    /^[[:space:]]*(```|~~~)/ { fence = !fence; next }
    !fence { print }
  ' "$mdfile" | grep -oE '\]\([^)]+\)' || true)
done < <(find . -type f -name '*.md' -not -path './.git/*' -print0)
if (( link_failed == 0 )); then ok "$link_checked relative links resolve"; fi

# ------------------------------------------------------------- 4. scripts
section "Scripts"
if command -v bash >/dev/null 2>&1; then
  for s in install.sh uninstall.sh validate.sh; do
    if bash -n "$s" 2>/tmp/.gbs-validate-bash.$$; then :; else err "bash syntax error in $s: $(cat /tmp/.gbs-validate-bash.$$)"; fi
  done
  rm -f /tmp/.gbs-validate-bash.$$
  ok "shell syntax checked"
else
  warn "bash not found; skipped shell syntax check"
fi

if command -v node >/dev/null 2>&1; then
  if node --check scripts/audit-site.mjs 2>/tmp/.gbs-validate-node.$$; then
    ok "scripts/audit-site.mjs passes node --check"
    if [[ "$(node scripts/audit-site.mjs --version 2>/dev/null)" == "$(tr -d '[:space:]' < VERSION)" ]]; then
      ok "audit-site.mjs --version matches VERSION ($(tr -d '[:space:]' < VERSION))"
    else
      err "audit-site.mjs --version does not match VERSION file"
    fi
    node scripts/audit-site.mjs --help >/dev/null 2>&1 || err "audit-site.mjs --help failed"
  else
    err "node --check failed: $(cat /tmp/.gbs-validate-node.$$)"
  fi
  rm -f /tmp/.gbs-validate-node.$$
else
  warn "node not found; skipped audit-site.mjs checks (Node >= 18 is required for the scanner)"
fi

# -------------------------------------------------------------- 5. summary
section "Summary"
if (( ERRORS == 0 )); then
  echo "  PASS  bundle is valid ($WARNINGS warning$([[ $WARNINGS -eq 1 ]] || echo s))"
  exit 0
else
  echo "  FAILED  $ERRORS error$([[ $ERRORS -eq 1 ]] || echo s), $WARNINGS warning$([[ $WARNINGS -eq 1 ]] || echo s)"
  exit 1
fi
