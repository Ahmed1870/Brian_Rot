#!/usr/bin/env bash
# deploy.sh — يتحقق من تطابق الأسماء ثم يرفع إلى الريبو (force-push). DRY_RUN=1 بدون push، SKIP_INSTALL=1 يتخطى npm/tsc.
set -euo pipefail
REPO_URL="https://github.com/Ahmed1870/Brian_Rot.git"
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"
fail() { echo "❌ $1" >&2; exit 1; }

[ -f src/theme.ts ] || fail "src/theme.ts غير موجود"
DEPLOY_ID="$(sed -n "s/^export const COMP_ID = '\(.*\)';.*/\1/p" src/theme.ts | head -n1)"
[ -n "$DEPLOY_ID" ] || fail "تعذّر قراءة COMP_ID من src/theme.ts"
LOW="$(echo "$DEPLOY_ID" | tr 'A-Z' 'a-z')"
NN="$(echo "$DEPLOY_ID" | sed -n 's/^EXC-L\([0-9][0-9]\)-.*/\1/p')"
[ -n "$NN" ] || fail "الـ ID لا يطابق الصيغة EXC-L<NN>-<Topic>: $DEPLOY_ID"
echo "ID = $DEPLOY_ID  (NN=$NN)"

grep -q "id=\"$DEPLOY_ID\"" src/Root.tsx || fail "Root.tsx: id الـ Composition لا يطابق $DEPLOY_ID"
grep -q "\"name\": \"$LOW\"" package.json || fail "package.json: name لا يطابق $LOW"
grep -q "$DEPLOY_ID" README.md || fail "README.md لا يحوي $DEPLOY_ID"
RY=.github/workflows/render.yml
[ -f "$RY" ] || fail "render.yml غير موجود"
grep -q "remotion render $DEPLOY_ID out/$LOW.mp4" "$RY" || fail "render.yml: أمر الرندر لا يطابق"
grep -q "name: $DEPLOY_ID" "$RY" || fail "render.yml: اسم الـ artifact لا يطابق"
grep -q "path: out/$LOW.mp4" "$RY" || fail "render.yml: مسار الـ mp4 في الـ artifact لا يطابق"
grep -q -- "--no-package-lock" "$RY" || fail "render.yml بلا --no-package-lock"
[ "$(ls .github/workflows | wc -l)" = "1" ] || fail "يجب وجود ملف workflow واحد فقط"
grep -q "voiceover_lesson_$NN.mp3" src/theme.ts || fail "theme.ts لا يشير إلى voiceover_lesson_$NN.mp3"
[ -f "public/voiceover_lesson_$NN.mp3" ] || fail "ملف الصوت public/voiceover_lesson_$NN.mp3 غير موجود"
[ -f public/logo.svg ] || fail "public/logo.svg غير موجود"
[ ! -f package-lock.json ] || fail "package-lock.json موجود — احذفه"

# إصدارات Remotion: نفس الإصدار بدون ^ أو ~
VERS="$(grep -E '"(remotion|@remotion/[a-z-]+)":' package.json | sed 's/.*: *"\(.*\)".*/\1/' | sort -u)"
[ "$(echo "$VERS" | wc -l)" = "1" ] || fail "إصدارات remotion مختلفة: $VERS"
echo "$VERS" | grep -q '[\^~]' && fail "إصدار remotion فيه ^ أو ~"
grep -E '"(react|react-dom|@types/react|typescript)":' package.json | grep -q '[\^~]' && fail "إصدار pinned مطلوب لـ react/typescript"

if [ "${SKIP_INSTALL:-0}" != "1" ]; then
  npm install --no-audit --no-fund --no-package-lock
  npx tsc --noEmit -p tsconfig.json || fail "فشل tsc"
fi

STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT
tar --exclude=node_modules --exclude=out --exclude=package-lock.json --exclude=.git -cf - . | (cd "$STAGE" && tar -xf -)
rm -f "$STAGE/package-lock.json"
[ ! -e "$STAGE/node_modules" ] && [ ! -e "$STAGE/out" ] || fail "staging فيه node_modules/out"
[ "$(find "$STAGE" -type f -size +50M | wc -l)" = "0" ] || fail "ملف أكبر من 50MB"
ls "$STAGE/public"

if [ "${DRY_RUN:-0}" = "1" ]; then echo "✅ DRY_RUN: كل الفحوصات نجحت (بدون push)"; exit 0; fi

cd "$STAGE"
git init -q -b main
git config user.name "Ahmed1870"
git config user.email "Ahmed1870@users.noreply.github.com"
git remote add origin "$REPO_URL"
git add -A
git commit -q -m "$DEPLOY_ID"
git push -f origin main
echo "✅ تم الرفع: $DEPLOY_ID"
