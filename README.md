# JumpFDE site (v1 preview prototype)

Astro static site for https://jumpfde.dev, bilingual (EN at `/`, ZH at `/zh/`).

## Commands
- `pnpm install`
- `pnpm dev` local dev server
- `pnpm build` production build to `dist/`, then runs `scripts/check-locale-links.mjs`
- `pnpm preview` preview the build
- `pnpm indexnow` IndexNow dry run (see script header for production setup)

## Add a workflow product
Add `src/content/workflows/en/<slug>.md` and `src/content/workflows/zh/<slug>.md` with the same `slug`.
Frontmatter: slug, locale, title, summary, category (sales | catalog | growth), status (blueprint | live | coming-soon),
inputs, outputs, humanReviewPoints, integrations, acceptanceMetrics, estimatedTimeSaved, order.
Catalog cards, detail pages, sitemap, llms.txt and llms-full.txt update automatically.

## Design tokens
All colors, fonts, radii and spacing live in `src/styles/tokens.css`.

## Deploy (Cloudflare Pages)
Build command `pnpm build`, output directory `dist`.
