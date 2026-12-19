import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import middleware, { config } from '../middleware.js';
import { coreMarkdownRoutes, journalPaperRoutes } from '../src/data/agentRoutes.mjs';
import handler from '../api/markdown.mjs';
import { prefersMarkdown } from '../src/data/markdownNegotiation.mjs';

function invokeHandler(pathQuery, accept = 'text/markdown', method = 'GET') {
  const headers = new Map();
  let endedBody = '';
  const req = {
    method,
    url: `/api/markdown?path=${encodeURIComponent(pathQuery)}`,
    headers: { accept },
  };
  const res = {
    statusCode: 200,
    setHeader(k, v) { headers.set(k.toLowerCase(), v); },
    end(chunk = '') { endedBody = chunk; },
  };
  handler(req, res);
  return { status: res.statusCode, headers, body: endedBody };
}

test('prefersMarkdown negotiates Accept headers accurately', () => {
  assert.equal(prefersMarkdown('text/markdown'), true);
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.8, */*;q=0.5'), true);
  assert.equal(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0, text/html;q=1'), false);
  assert.equal(prefersMarkdown('*/*'), false);
});

test('known routes serve 200 text/markdown with Vary: Accept', () => {
  for (const path of ['/', '/venture', '/R&D-Portfolio', '/AcademicCV', '/Graphene', '/metrology', '/journal/']) {
    const res = invokeHandler(path);
    assert.equal(res.status, 200, `${path} should return 200`);
    assert.match(res.headers.get('content-type') || '', /^text\/markdown\b/);
    assert.equal(res.headers.get('vary'), 'Accept');
    assert.ok(res.body.length > 80, `${path} markdown body should be non-empty`);
  }
});

test('unknown paths serve 404 text/markdown pointing to llms.txt and sitemap.xml', () => {
  const res = invokeHandler('/nonexistent-agent-probe');
  assert.equal(res.status, 404);
  assert.match(res.headers.get('content-type') || '', /^text\/markdown\b/);
  assert.equal(res.headers.get('vary'), 'Accept');
  assert.ok(res.body.includes('llms.txt') && res.body.includes('sitemap.xml'));
});

test('page requests preferring HTML bypass Markdown negotiation', () => {
  const hosting = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  for (const accept of [
    'text/html, text/markdown;q=0.2',
    'text/markdown;q=0, text/html',
    'text/x-markdown;q=0, */*',
    'text/markdown;q=0.4, text/*;q=0.8',
    'text/markdown;q=0.4, */*',
    'text/html',
    '*/*',
  ]) {
    assert.equal(middleware(new Request('https://example.org/Graphene', { headers: { accept } })), undefined, accept);
  }
  assert.ok(!hosting.rewrites.some(rule => rule.destination.startsWith('/api/markdown')),
    'A second rewrite would bypass the Accept quality check');
});

test('Markdown rewrites preserve page paths and exclude APIs, scripts and media', () => {
  const matches = path => config.matcher.some(pattern => new RegExp('^' + pattern + '$').test(path));
  for (const path of ['/api/markdown', '/_vercel/speed-insights/script.js', '/robots.txt', '/assets/app.js',
    '/sitemap.xml', '/llms.txt', '/journal/example/figure.webp', '/journal/example/audio.mp3']) {
    assert.equal(matches(path), false, path);
  }
  const pages = [
    ...Object.keys(coreMarkdownRoutes),
    ...Object.keys(journalPaperRoutes).map(slug => `/journal/${slug}/`),
  ];
  for (const path of pages) {
    assert.ok(matches(path), path);
    const accept = 'TEXT/X-MARKDOWN, text/html;q=0.2';
    const response = middleware(new Request('https://example.org' + path + '?ref=example', { headers: { accept } }));
    const destination = new URL(response.headers.get('x-middleware-rewrite'));
    assert.equal(destination.pathname, '/api/markdown');
    assert.equal(destination.searchParams.get('path'), path);
    const result = invokeHandler(destination.searchParams.get('path'), accept);
    assert.equal(result.status, 200, path);
    assert.ok(result.body.includes('Canonical URL: https://www.saeedarabha.com' + path));
  }
});

test('unknown journal slugs remain 404 and HEAD responses have no body', () => {
  for (const path of ['/journal/constructor/', '/journal/missing/']) {
    const res = invokeHandler(path);
    assert.equal(res.status, 404);
    assert.equal(res.headers.get('x-robots-tag'), 'noindex');
  }
  for (const accept of ['text/html', 'text/markdown']) {
    const head = invokeHandler('/privacy', accept, 'HEAD');
    assert.equal(head.status, accept === 'text/html' ? 406 : 200);
    assert.equal(head.body, '');
  }
});
