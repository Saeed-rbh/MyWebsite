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
npm test
npm run build
npm run check:seo
npx playwright install chromium
npm run check:browser
```

- `npm test` checks footer contrast, Markdown routing, and the particle and water simulation models.
- The build regenerates `src/data/journalPapers.json`, renders `dist/academic-cv.pdf`, and generates the crawlable pages and sitemap. The profile uses only the sections and citations it displays. Keep personal information out of browser imports.
- `npm run check:seo` checks the generated pages, metadata, PDF links, and private CV fields.
- Install Chromium once per Playwright version. The browser checks start and stop a local preview, block external requests, and test keyboard navigation, figures, accessibility, links, and downloads. Rebuild after changing the site.

To test the other browser engines, run `npx playwright install webkit firefox`, then `npm run check:browser -- webkit` and `npm run check:browser -- firefox`.

Use `npm run preview` to inspect the output manually. Vercel routing and headers are defined in `vercel.json` and `middleware.js`.
