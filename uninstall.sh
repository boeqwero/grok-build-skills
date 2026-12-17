#!/usr/bin/env bash
# Remove an installed grok-build-skills bundle.
set -euo pipefail

GROK_HOME="${GROK_HOME:-$HOME/.grok}"
BUNDLE_NAME="grok-build-skills"

MODE="user"
DEST=""
FORCE=0

usage() {
  cat <<EOF
Uninstall grok-build-skills

Usage:
  ./uninstall.sh [options]

Options:
  --project       Remove from ./.grok/skills/${BUNDLE_NAME} (current project)
  --dest <dir>    Remove the install at <dir> (default: \${GROK_HOME:-~/.grok}/skills/${BUNDLE_NAME})
  --force         Remove even if the folder doesn't look like a grok-build-skills install
  -h, --help      Show this help
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --project) MODE="project"; shift ;;
    --dest)
      [[ $# -ge 2 ]] || { echo "uninstall.sh: --dest needs a path" >&2; exit 2; }
      DEST="$2"; MODE="custom"; shift 2 ;;
    --force) FORCE=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "uninstall.sh: unknown option '$1'" >&2; echo >&2; usage >&2; exit 2 ;;
  esac
done

if [[ -z "$DEST" ]]; then
  if [[ "$MODE" == "project" ]]; then
    DEST="$PWD/.grok/skills/$BUNDLE_NAME"
  else
    DEST="$GROK_HOME/skills/$BUNDLE_NAME"
  fi
fi

if [[ ! -e "$DEST" ]]; then
  echo "Nothing to remove: $DEST does not exist."
  exit 0
fi

looks_like_bundle() {
  [[ -f "$1/VERSION" && -f "$1/skills/web-ui-standard/SKILL.md" && -f "$1/skills/web-ui-upgrade/SKILL.md" && -f "$1/skills/web-ui-modern/SKILL.md" ]]
}

if ! looks_like_bundle "$DEST" && [[ $FORCE -ne 1 ]]; then
  echo "uninstall.sh: $DEST does not look like a grok-build-skills install (missing VERSION or skill files). Refusing to remove it. Use --force to remove anyway." >&2
  exit 1
fi

rm -rf -- "$DEST"
echo "Removed $DEST"

# Clean up an empty parent skills/ folder left behind by a project install.
if [[ "$MODE" == "project" ]]; then
  rmdir "$PWD/.grok/skills" 2>/dev/null || true
  rmdir "$PWD/.grok" 2>/dev/null || true
fi
echo "Run 'grok inspect' to confirm the skills are gone."
