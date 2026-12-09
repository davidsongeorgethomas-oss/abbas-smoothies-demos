#!/usr/bin/env bash
# Deploy one or all of the Abbas demo sites to Vercel.
#
#   scripts/deploy.sh preview all          # preview URLs for all three (live links untouched)
#   scripts/deploy.sh prod cinematic       # make the cinematic site live
#   scripts/deploy.sh prod all             # make all three live
#
# Each site folder is already linked to its Vercel project through sites/<name>/.vercel/project.json
# (that folder is git-ignored; run `vercel link` inside the site folder on a new machine).
#
# The Vercel CLI is taken from $VERCEL if set, else `npx vercel`. On the original machine,
# npx could not fetch the package, so the cached binary was used, for example:
#   VERCEL="node $LOCALAPPDATA/npm-cache/_npx/<hash>/node_modules/vercel/dist/vc.js" scripts/deploy.sh prod all
set -euo pipefail

MODE="${1:-}"
TARGET="${2:-all}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERCEL="${VERCEL:-npx --yes vercel}"

case "$MODE" in
  preview) FLAGS="--yes" ;;
  prod)    FLAGS="--prod --yes" ;;
  *) echo "usage: $0 preview|prod [cinematic|bw-retro|classic-3d|all]" >&2; exit 2 ;;
esac

if [ "$TARGET" = "all" ]; then SITES="cinematic bw-retro classic-3d"; else SITES="$TARGET"; fi

for s in $SITES; do
  dir="$ROOT/sites/$s"
  [ -d "$dir" ] || { echo "no such site: $s" >&2; exit 2; }
  echo "== $s ($MODE)"
  (cd "$dir" && npx next build >/dev/null && $VERCEL deploy $FLAGS 2>&1 | grep -E "Preview|Production|Aliased|Error" || true)
done
