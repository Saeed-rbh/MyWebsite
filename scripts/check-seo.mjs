import { MEDIA, PLATES } from '../src/data/quantumOpticsModels.mjs';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { resolveMarkdownForPath } from '../src/data/markdownNegotiation.mjs';
import { opticalSensor } from '../src/data/opticalSensor.mjs';
import { journalPaperRoutes } from '../src/data/agentRoutes.mjs';
import {
  canonicalPath,
  commercializationSeo,
  defaultSocialImage,
  person,
  routeSeo,
  schemaFor,
  siteUrl,
} from '../src/data/siteSeo.mjs';

const dist = resolve(process.env.SEO_DIST_DIR || 'dist');
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replaceAll('&amp;', '&'));
const lastmods = [...sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);

assert.equal(new Set(urls).size, urls.length, 'Sitemap URLs must be unique');
assert.equal(lastmods.length, urls.length, 'Every sitemap URL must include <lastmod>');
for (const date of lastmods) {
  assert.match(date, /^\d{4}-\d{2}-\d{2}$/, `Invalid <lastmod> date format: ${date}`);
}

assert.ok(person.description && person.description.length > 30, 'Person JSON-LD entity must include a description');
assert.ok(Array.isArray(person.sameAs) && person.sameAs.length >= 5, 'Person JSON-LD must include all 5 verified sameAs links');
assert.equal(person.email, undefined, 'Person JSON-LD must omit email');
assert.equal(person.telephone, undefined, 'Person JSON-LD must omit telephone');

assert.ok(existsSync(join(dist, defaultSocialImage)), 'Default social card image must ship with build');
assert.ok(existsSync(join(dist, 'robots.txt')), 'robots.txt must ship with build');
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
for (const bot of ['Googlebot', 'Bingbot', 'Applebot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']) {
  assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing rule for ${bot}`);
}

assert.ok(existsSync(join(dist, 'llms.txt')), 'llms.txt must ship with build');
assert.ok(readFileSync(join(dist, 'llms.txt'), 'utf8').includes('## When to use this site'), 'llms.txt must include when-to-use guidance');
assert.ok(existsSync(join(dist, '404.html')), '404.html must ship with build');
assert.ok(readFileSync(join(dist, '404.html'), 'utf8').includes('content="noindex"'), '404.html must carry noindex');
assert.ok(existsSync(join(dist, 'Mafia/index.html')), 'Unlisted /Mafia shell must ship with build');
assert.ok(existsSync(join(dist, 'privacy/index.html')), '/privacy page must ship with build');

const profile = readFileSync(join(dist, 'AcademicCV/index.html'), 'utf8');
for (const name of ['academic-cv.pdf', 'materials-rd-resume.pdf']) {
  const pdf = readFileSync(join(dist, name));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', name + ' must be a PDF');
  assert.ok(profile.includes('href="/' + name + '"'), name + ' must be linked in the profile snapshot');
}

// Do not print private field values in test failures.
const cv = JSON.parse(readFileSync('src/data/cvData.json', 'utf8'));
const birthDate = cv.find(section => section.name === 'PersonalInfo')?.list[0]?.dateOfBirth;
for (const file of readdirSync(dist, { recursive: true })) {
  if (!/\.(?:js|html|md|json|txt)$/i.test(file)) continue;
  const contents = readFileSync(join(dist, file), 'utf8');
  assert.ok(!contents.includes('dateOfBirth') && !(birthDate && contents.includes(birthDate)),
    'Unexpected personal data in ' + file);
}

const papers = JSON.parse(readFileSync('src/data/journalPapers.json', 'utf8'));
const journal = readFileSync(join(dist, 'journal/index.html'), 'utf8');
assert.ok(journal.includes(`href="${opticalSensor.path}"`), 'Journal must link to the interactive study');
assert.ok(urls.includes(siteUrl + opticalSensor.path), 'Sitemap must include the interactive study');
assert.ok(!papers.some(paper => `/journal/${paper.slug}/` === opticalSensor.path), 'Keep the simulation study separate from published papers');
const study = readFileSync(join(dist, opticalSensor.path, 'index.html'), 'utf8');
assert.doesNotMatch(study, /\bR[1-6](?:-V\d+)?\b/, 'Use descriptive design names in the study');
assert.match(study, /<section id="next">[^]*?<h2>What’s next\?<\/h2>(?:(?!<section)[^])*?<\/section>\s*<\/article>\s*<\/main>/, 'Close the study with the experimental plan');
for (const result of ['96.71%', '94.59%']) assert.ok(study.includes(result), `Missing coupling estimate: ${result}`);
assert.ok(study.includes('href="/journal/"'), 'Study must link back to Journal');
assert.doesNotMatch(study, /<audio\b|topListenBtn|walkthrough\.mp3/i, 'Study must omit podcast controls');
assert.ok(!existsSync(join(dist, opticalSensor.path, 'walkthrough.mp3')), 'Do not ship the podcast');
assert.match(study, /<script[^>]*type="module"[^>]*src=/, 'Study must load the shared app');
for (const { uri } of [...Object.values(MEDIA), ...Object.values(PLATES)]) {
  assert.ok(existsSync(join(dist, uri)), `Missing simulation asset: ${uri}`);
}
for (const [, asset] of study.matchAll(/src="(\/[^"]+)"/g)) {
  assert.ok(existsSync(join(dist, asset)), `Missing study asset: ${asset}`);
}

for (const paper of papers) {
  assert.ok(journalPaperRoutes[paper.slug], `agentRoutes.mjs missing journal slug: ${paper.slug}`);
  assert.ok(urls.includes(`${siteUrl}/journal/${paper.slug}/`), `sitemap missing journal URL: ${paper.slug}`);
}

for (const expectedRoute of ['/', '/R&D-Portfolio', '/AcademicCV', '/venture', '/Graphene', '/metrology', '/nanofluids', '/simulate-atoms', '/journal/', '/privacy']) {
  assert.ok(urls.includes(`${siteUrl}${expectedRoute}`), `sitemap missing core route: ${expectedRoute}`);
}

// Check nav de-orphaning on homepage snapshot
const homeHtml = readFileSync(join(dist, 'index.html'), 'utf8');
const navMatch = homeHtml.match(/<nav aria-label="Main navigation">([\s\S]*?)<\/nav>/);
assert.ok(navMatch, 'Homepage snapshot must render Main navigation');
for (const navTarget of ['/Graphene', '/nanofluids', '/simulate-atoms', '/R&amp;D-Portfolio', '/AcademicCV', '/venture', '/metrology', opticalSensor.path, '/journal/']) {
  assert.ok(navMatch[1].includes(`href="${navTarget}"`), `Homepage nav missing ${navTarget}`);
}
assert.ok(homeHtml.includes('href="/privacy"') && homeHtml.includes('Arabha@Yorku.ca'), 'Homepage footer must link /privacy and Arabha@Yorku.ca');

for (const url of urls) {
  assert.ok(url.startsWith(`${siteUrl}/`), 'Use the canonical domain');
  const path = new URL(url).pathname;
  const html = readFileSync(join(dist, path, 'index.html'), 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: one H1`);
  assert.equal((html.match(/<main\b/g) || []).length, 1, `${path}: one main landmark`);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${path}: one canonical`);
  assert.ok(html.includes(`rel="canonical" href="${url.replaceAll('&', '&amp;')}"`), `${path}: matching canonical`);
  assert.equal((html.match(/name="description"/g) || []).length, 1, `${path}: one description`);
  assert.equal((html.match(/property="og:image"/g) || []).length, 1, `${path}: one og:image`);
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), `${path}: summary_large_image card`);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  assert.ok(schemas.length >= 1, `${path}: must emit JSON-LD`);
  for (const schema of schemas) {
    const parsed = JSON.parse(schema[1]);
    assert.ok(!JSON.stringify(parsed).includes('"@type":"FAQPage"'), `${path}: must not emit FAQPage`);
    assert.ok(!JSON.stringify(parsed).includes('"@type":"HowTo"'), `${path}: must not emit HowTo`);
  }

  // Verify Markdown delivery parity
  const md = resolveMarkdownForPath(path);
  assert.equal(md.status, 200, `${path}: markdown must return 200`);
  assert.ok(!md.body.includes('Read the full research story, methods, and figures at'), `${path}: markdown must not return stub copy`);
  assert.ok(md.body.split(/\s+/).length >= 150, `${path}: markdown body must be substantive (got ${md.body.split(/\s+/).length} words)`);
}

const ventureHtml = readFileSync(join(dist, 'venture/index.html'), 'utf8');
assert.ok(ventureHtml.includes(commercializationSeo.title.replaceAll('&', '&amp;')));
for (const id of ['my-role', 'discovery', 'solution', 'market', 'pilot-plan', 'project-team', 'capabilities', 'connect']) {
  assert.ok(ventureHtml.includes(`id="${id}"`), `Missing current section: ${id}`);
}
assert.ok(!/style="[^"]*opacity:\s*0/.test(ventureHtml), 'Snapshot content must not depend on animation to be visible');
assert.ok(ventureHtml.includes('summary_large_image'));
assert.ok(existsSync(join(dist, commercializationSeo.image)), 'Sharing image must ship with build');
for (const match of ventureHtml.matchAll(/(?:src|srcset)="([^"]+)"/gi)) {
  for (const candidate of match[1].split(',')) {
    const path = candidate.trim().split(' ')[0];
    if (path.startsWith('/images/')) assert.ok(existsSync(join(dist, path)), `Missing image: ${path}`);
  }
}
assert.deepEqual(schemaFor('/venture')['@graph'].find((item) => item['@type'] === 'Article').author, { '@id': `${siteUrl}/#person` });

const hosting = JSON.parse(readFileSync('vercel.json', 'utf8'));
const requiredRedirects = [
  ['/r&d-portfolio', '/R&D-Portfolio'],
  ['/R%26D-Portfolio', '/R&D-Portfolio'],
  ['/R&D-Portfolio/', '/R&D-Portfolio'],
  ['/AcademicCV/', '/AcademicCV'],
  ['/Graphene/', '/Graphene'],
  ['/metrology/', '/metrology'],
  ['/nanofluids/', '/nanofluids'],
  ['/simulate-atoms/', '/simulate-atoms'],
  ['/journal/:slug', '/journal/:slug/'],
  ['/Mafia/', '/Mafia'],
  ['/commercialization', '/venture'],
  ['/commercialization/', '/venture'],
  ['/venture/', '/venture'],
];
for (const [source, destination] of requiredRedirects) {
  assert.ok(
    hosting.redirects.some((rule) => rule.source === source && rule.destination === destination && rule.permanent),
    `Missing permanent 308 redirect: ${source} -> ${destination}`
  );
}
assert.equal(canonicalPath('/commercialization'), '/venture');
assert.equal(canonicalPath('/R%26D-Portfolio'), '/R&D-Portfolio');
assert.ok(urls.includes(`${siteUrl}/venture`));
assert.ok(!urls.some((url) => new URL(url).pathname.startsWith('/commercialization')));
assert.equal(commercializationSeo.title, routeSeo['/venture'].title);
assert.equal(commercializationSeo.title, 'Graphene & CFE Commercialization Case | Saeed Arabha');
assert.ok(!hosting.rewrites.some((x) => x.source === '/(.*)' && x.destination === '/index.html'), 'Wildcard SPA rewrite must not cause soft-404s');
assert.ok(hosting.rewrites.some((x) => x.source === '/Mafia' && x.destination === '/Mafia/index.html'), '/Mafia rewrite must be present');
assert.ok(hosting.rewrites.some((x) => x.source === '/privacy' && x.destination === '/privacy/index.html'), '/privacy rewrite must be present');

for (const mediaPattern of ['/images/(.*)', '/journal-figures/(.*)', '/rnd-materials/(.*)']) {
  assert.ok(
    hosting.headers.some(
      (h) =>
        h.source === mediaPattern &&
        h.headers.some((hdr) => hdr.key === 'Cache-Control' && hdr.value.includes('max-age=604800'))
    ),
    `Missing long-lived Cache-Control header for ${mediaPattern}`
  );
}

console.log(`SEO checks passed: ${urls.length} pages with <lastmod>, 404.html, /privacy, robots.txt, llms.txt, full Markdown, JSON-LD, and 308 hosting rules.`);
