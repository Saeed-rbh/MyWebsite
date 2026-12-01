# Saeed Arabha’s website

This Vite and React site hosts the research portfolio, academic CV, and research journal.

## Local development

Run these commands from `MyWebsite/` with Node.js 22 or later.

```sh
npm ci
npm run dev
```

Vite serves the site at `http://localhost:3000` by default.

## Production build and checks

```sh
npm run build
npm run check:seo
npm run preview
```

The build regenerates `src/data/journalPapers.json` before Vite runs, then generates the crawlable pages and sitemap in `dist/`. The SEO check reads that output. Vercel redirects, headers, and rewrites are defined in `vercel.json`.

Run the simulation model checks directly with Node.js.

```sh
node scripts/check-particle-model.mjs
node scripts/check-water-model.mjs
```
