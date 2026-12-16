# ScienceCalcHub Platform Architecture Notes

## Core Stack
- **Framework:** Next.js App Router (`output: "standalone"`), React, TypeScript, pnpm
- **Testing & Quality:** Vitest, ESLint, `tsc --noEmit`, internal link / SEO / schema / a11y / performance scripts
- **Deployment Target:** Vercel (`https://sciencecalchub.com/`)

## Scope & Guardrails
- **Live AI Modules:** Keep existing live AI assistant routes, components, and libraries untouched unless explicitly requested.
- **Deterministic Science Engine (`src/lib/science-validation/`):** Validates numeric inputs and units first, computes explicit formulas with references and assumptions, and formats structured lab/dataset summaries and virtual lab validity disclosures.
- **Platform Foundation (`src/lib/platform/`):** Enforces role hierarchy, organization scoping, personal resource ownership checks, audit log structure, environment inspection, and upload metadata validation.
