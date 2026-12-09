#!/usr/bin/env bash
set -euo pipefail

MSG="${1:-feat(ai-tutor): deploy photo upload, history & analysis updates}"

echo "==> 1. Typecheck, Tests & Production Build"
pnpm exec tsc --noEmit
pnpm test src/lib/ai/__tests__/ src/app/api/ai-tutor/__tests__/
pnpm build

echo "==> 2. Git Stage, Commit & Push"
git add -A
if ! git diff --cached --quiet; then
  git commit -m "$MSG"
fi
git push

echo "==> 3. Vercel Production Deploy"
npx vercel --prod --yes
