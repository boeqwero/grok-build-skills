#!/usr/bin/env bash
# Install the grok-build-skills bundle for Grok Build.
#
# The whole bundle is copied into one folder under <grok-home>/skills/ so the
# nested skills, their relative references (../../shared, ../../templates),
# and the audit script stay together.
set -euo pipefail

BUNDLE_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
BUNDLE_NAME="grok-build-skills"
VERSION="$(tr -d '[:space:]' < "$BUNDLE_DIR/VERSION" 2>/dev/null || echo "unknown")"
GROK_HOME="${GROK_HOME:-$HOME/.grok}"

MODE="user"
DEST=""
FORCE=0

usage() {
  cat <<EOF
Install grok-build-skills v${VERSION}

Usage:
  ./install.sh [options]

Options:
  --project         Install into ./.grok/skills/${BUNDLE_NAME} (current project)
  --dest <dir>      Install into <dir> (the bundle folder itself; default:
                    \${GROK_HOME:-~/.grok}/skills/${BUNDLE_NAME})
  --force           Replace an existing folder at the destination
  -h, --help        Show this help

What gets installed:
  web-ui-standard   Build new websites and web UIs without AI slop
  web-ui-upgrade    Audit and upgrade existing sites with evidence
  web-ui-modern     Modern platform-native UI with Baseline fallbacks

After installing, run \`grok inspect\` to confirm the three skills are listed.
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --project) MODE="project"; shift ;;
    --dest)
      [[ $# -ge 2 ]] || { echo "install.sh: --dest needs a path" >&2; exit 2; }
      DEST="$2"; MODE="custom"; shift 2 ;;
    --force) FORCE=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "install.sh: unknown option '$1'" >&2; echo >&2; usage >&2; exit 2 ;;
  esac
done

if [[ -z "$DEST" ]]; then
  if [[ "$MODE" == "project" ]]; then
    DEST="$PWD/.grok/skills/$BUNDLE_NAME"
  else
    DEST="$GROK_HOME/skills/$BUNDLE_NAME"
  fi
fi

# Refuse to remove a directory that isn't a copy of this bundle.
looks_like_bundle() {
  [[ -f "$1/VERSION" && -f "$1/skills/web-ui-standard/SKILL.md" && -f "$1/skills/web-ui-upgrade/SKILL.md" && -f "$1/skills/web-ui-modern/SKILL.md" ]]
}

if [[ -e "$DEST" ]]; then
  if looks_like_bundle "$DEST"; then
    if [[ $FORCE -ne 1 ]]; then
      echo "install.sh: $DEST already exists. Re-run with --force to replace it." >&2
      exit 1
    fi
  elif [[ $FORCE -eq 1 ]]; then
    echo "install.sh: $DEST exists and does not look like a grok-build-skills install; refusing to replace it even with --force. Remove it yourself or choose another --dest." >&2
    exit 1
  else
    echo "install.sh: $DEST already exists and is not a grok-build-skills install. Choose another --dest or move it aside." >&2
    exit 1
  fi
fi

PARENT="$(dirname -- "$DEST")"
mkdir -p "$PARENT"

STAGE="$(mktemp -d "$PARENT/.${BUNDLE_NAME}.install.XXXXXX")"
cleanup() { [[ -d "$STAGE" ]] && rm -rf "$STAGE"; }
trap cleanup EXIT

# Copy bundle contents (skip VCS/editor junk if present).
( cd "$BUNDLE_DIR" && tar --exclude='.git' --exclude='.DS_Store' --exclude='*.swp' -cf - . ) | ( cd "$STAGE" && tar -xf - )
chmod +x "$STAGE/install.sh" "$STAGE/uninstall.sh" "$STAGE/validate.sh" "$STAGE/scripts/audit-site.mjs" 2>/dev/null || true

if [[ -e "$DEST" ]]; then
  rm -rf -- "$DEST"
fi
mv -- "$STAGE" "$DEST"
trap - EXIT

echo "Installed grok-build-skills v${VERSION}"
echo "  Location: $DEST"
echo "  Skills:"
echo "    /web-ui-standard  Build new sites and UIs without AI slop"
echo "    /web-ui-upgrade   Audit and upgrade existing sites with evidence"
echo "    /web-ui-modern    Modern platform-native UI with Baseline fallbacks"
echo
echo "Verify with:    grok inspect"
echo "Uninstall with: \"$DEST/uninstall.sh\"$([[ "$MODE" == "project" ]] && echo " --project")$([[ "$MODE" == "custom" ]] && echo " --dest \"$DEST\"")"
if [[ "$MODE" == "project" ]]; then
  echo "Note: project skills are discovered from the working directory upward; run grok from this project."
fi
