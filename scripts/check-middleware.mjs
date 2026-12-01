import assert from 'node:assert/strict';
import test from 'node:test';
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
