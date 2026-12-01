import assert from 'node:assert/strict';
import test from 'node:test';
import middleware, { prefersMarkdown } from '../middleware.mjs';

test('prefersMarkdown negotiates Accept headers accurately', () => {
  assert.equal(prefersMarkdown('text/markdown'), true);
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.8, */*;q=0.5'), true);
  assert.equal(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0, text/html;q=1'), false);
  assert.equal(prefersMarkdown('*/*'), false);
});

test('browser HTML requests pass through with Vary: Accept', async () => {
  const req = new Request('https://www.saeedarabha.com/', {
    headers: { Accept: 'text/html,application/xhtml+xml' },
  });
  const res = await middleware(req);
  assert.equal(res.headers.get('x-middleware-next'), '1');
  assert.equal(res.headers.get('vary'), 'Accept');
});

test('known routes serve 200 text/markdown with Vary: Accept', async () => {
  for (const path of ['/', '/venture', '/R&D-Portfolio', '/AcademicCV', '/Graphene', '/metrology', '/journal/']) {
    const req = new Request(`https://www.saeedarabha.com${path}`, {
      headers: { Accept: 'text/markdown' },
    });
    const res = await middleware(req);
    assert.equal(res.status, 200, `${path} should return 200`);
    assert.match(res.headers.get('content-type') || '', /^text\/markdown\b/);
    assert.equal(res.headers.get('vary'), 'Accept');
    const text = await res.text();
    assert.ok(text.length > 80, `${path} markdown body should be non-empty`);
  }
});

test('unknown paths serve 404 text/markdown pointing to llms.txt and sitemap.xml', async () => {
  const req = new Request('https://www.saeedarabha.com/nonexistent-agent-probe', {
    headers: { Accept: 'text/markdown' },
  });
  const res = await middleware(req);
  assert.equal(res.status, 404);
  assert.match(res.headers.get('content-type') || '', /^text\/markdown\b/);
  assert.equal(res.headers.get('vary'), 'Accept');
  const text = await res.text();
  assert.ok(text.includes('llms.txt') && text.includes('sitemap.xml'));
});
