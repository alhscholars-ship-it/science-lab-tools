# ALH Science Hub Handover
- Canonical: https://sciencecalchub.com
- Android TWA: com.sciencecalchub.twa (public/downloads/releases.json & /.well-known/assetlinks.json)
- AdSense: keep public/ads.txt (pub-2132095393972046) untouched
- Gates: pnpm typecheck && pnpm lint && pnpm test && pnpm check:links && pnpm check:seo && pnpm build
- Final deploy: npx vercel --prod
