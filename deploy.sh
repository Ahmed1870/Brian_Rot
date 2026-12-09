#!/usr/bin/env bash
# deploy.sh — EIFFEL-1925
# Verifies the ID in every required location, then force-pushes the project
# to Brian_Rot (main). DRY_RUN=1 runs all checks without pushing.
# LOCAL_CHECK=1 additionally runs the install retry-loop locally (the same
# loop the GitHub Actions workflow runs before rendering).
set -euo pipefail

REPO_URL="https://github.com/Ahmed1870/Brian_Rot"
EXPECTED_ID="EIFFEL-1925"
EXPECTED_PKG="eiffel-1925"
EXPECTED_OUT="out/eiffel-1925.mp4"
AUDIO_FILE="public/voiceover.mp3"

cd "$(dirname "$0")"
PROJECT_DIR="$(pwd)"

fail() { echo "DEPLOY STOPPED: $1" >&2; exit 1; }

echo "== EIFFEL-1925 deploy checks =="

# 1) ID read from theme.ts must equal the expected ID
THEME_ID="$(grep -o "COMP_ID = '[^']*'" src/theme.ts | sed "s/COMP_ID = '//; s/'//")"
[ "$THEME_ID" = "$EXPECTED_ID" ] || fail "theme.ts COMP_ID is '$THEME_ID', expected '$EXPECTED_ID'"

# 2) Root.tsx must register the Composition with COMP_ID
grep -q "COMP_ID" src/Root.tsx || fail "src/Root.tsx does not use COMP_ID"
grep -q "Composition" src/Root.tsx || fail "src/Root.tsx has no Composition"

# 3) package.json name + render output
grep -Eq "\"name\": ?\"$EXPECTED_PKG\"" package.json || fail "package.json name is not $EXPECTED_PKG"
grep -q "$EXPECTED_OUT" package.json || fail "package.json render script does not output $EXPECTED_OUT"
grep -q "$EXPECTED_ID" package.json || fail "package.json does not reference $EXPECTED_ID"

# 4) README carries the ID
grep -q "$EXPECTED_ID" README.md || fail "README.md does not mention $EXPECTED_ID"

# 5) render.yml: composition, output, artifact
grep -q "$EXPECTED_ID" .github/workflows/render.yml || fail "render.yml does not reference $EXPECTED_ID"
grep -q "$EXPECTED_OUT" .github/workflows/render.yml || fail "render.yml does not output $EXPECTED_OUT"
grep -q "name: $EXPECTED_PKG" .github/workflows/render.yml || fail "render.yml artifact is not named $EXPECTED_PKG"

# 6) audio present and referenced by the exact name
[ -f "$AUDIO_FILE" ] || fail "missing $AUDIO_FILE"
grep -q "voiceover.mp3" src/Video.tsx || fail "src/Video.tsx does not reference voiceover.mp3"

# 7) no lockfile in staging, .gitignore guards it
[ ! -f package-lock.json ] || fail "package-lock.json present — never ship it"
grep -q "^package-lock.json" .gitignore || fail ".gitignore does not exclude package-lock.json"
grep -q "^node_modules" .gitignore || fail ".gitignore does not exclude node_modules"
grep -q "^out" .gitignore || fail ".gitignore does not exclude out"

# 8) LF endings (no CRLF) in deploy.sh and render.yml
if grep -q $'\r' deploy.sh; then fail "deploy.sh has CRLF line endings"; fi
if grep -q $'\r' .github/workflows/render.yml; then fail "render.yml has CRLF line endings"; fi

# 9) no file larger than 50MB (excluding .git and node_modules)
BIG="$(find . -path ./node_modules -prune -o -path ./.git -prune -o -type f -size +50M -print)"
[ -z "$BIG" ] || fail "files over 50MB: $BIG"

# 10) exactly one workflow file
WF_COUNT="$(find .github/workflows -type f | wc -l | tr -d ' ')"
[ "$WF_COUNT" = "1" ] || fail "expected exactly 1 workflow file, found $WF_COUNT"

echo "All checks passed for $EXPECTED_ID."

# Optional local install verification — the same retry loop render.yml runs.
# Skipped by default so a Termux push is never blocked by a local install.
if [ "${LOCAL_CHECK:-0}" = "1" ]; then
  echo "== LOCAL_CHECK: install retry loop =="
  rm -rf node_modules package-lock.json
  ok=0
  for i in 1 2 3; do
    if npm install --no-audit --no-fund --no-package-lock && node -e "require('@remotion/renderer'); require('@remotion/cli')"; then
      ok=1
      break
    fi
    rm -rf node_modules
    npm cache clean --force || true
  done
  npm install --no-save --no-audit --no-fund --no-package-lock @remotion/compositor-linux-x64-gnu@4.0.250 || true
  [ "$ok" = "1" ] || fail "local install failed after 3 attempts"
  rm -f package-lock.json
  echo "Local install verified."
fi

if [ "${DRY_RUN:-0}" = "1" ]; then
  echo "DRY_RUN=1 — checks only, nothing pushed."
  exit 0
fi

# ── Stage a clean copy and force-push to main ────────────────────────────────
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT
mkdir -p "$STAGE/repo"
cp -R src public .github package.json tsconfig.json README.md deploy.sh .gitignore "$STAGE/repo/"
cd "$STAGE/repo"
rm -rf node_modules out package-lock.json

git init -b main >/dev/null
git config user.name "Ahmed Gomaa"
git config user.email "ahmedgomaelsayed@gmail.com"
git add -A
# hard guard: lockfile must never enter the commit
if git ls-files | grep -q "package-lock.json"; then fail "package-lock.json staged — aborting"; fi
git commit -q -m "$EXPECTED_ID: the man who sold the Eiffel Tower twice"
git push --force "$REPO_URL" main
echo "Pushed $EXPECTED_ID to $REPO_URL (main)."
