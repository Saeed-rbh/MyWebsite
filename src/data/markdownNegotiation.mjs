import { canonicalPath } from './siteSeo.mjs';
import { coreMarkdownRoutes, journalPaperRoutes, siteOrigin } from './agentRoutes.mjs';

export function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  let mdQ = -1;
  let htmlQ = -1;
  for (const rawPart of acceptHeader.split(',')) {
    const [mediaRange, ...params] = rawPart.trim().toLowerCase().split(';');
    const type = mediaRange.trim();
    let q = 1;
    for (const p of params) {
      const [k, v] = p.trim().split('=');
      if (k === 'q' && v !== undefined) {
        const parsed = Number.parseFloat(v);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (type === 'text/markdown' || type === 'text/x-markdown') {
      mdQ = Math.max(mdQ, q);
    } else if (type === 'text/html' || type === 'application/xhtml+xml') {
      htmlQ = Math.max(htmlQ, q);
    }
  }
  return mdQ > 0 && mdQ >= htmlQ;
}

export function resolveMarkdownForPath(rawPathname) {
  let decoded = rawPathname || '/';
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Keep raw pathname when percent-decoding fails
  }
  if (!decoded.startsWith('/')) decoded = `/${decoded}`;
  const canonical = canonicalPath(decoded);
  const core = coreMarkdownRoutes[canonical];
  if (core) {
    const url = `${siteOrigin}${canonical}`;
    const body = [
      `# ${core.title}`,
      '',
      `Canonical URL: ${url}`,
      '',
      core.summary,
      '',
      ...core.sections,
      '',
    ].join('\n');
    return { status: 200, body };
  }

  const journalMatch = canonical.match(/^\/journal\/([^/]+)\/$/);
  if (journalMatch) {
    const slug = journalMatch[1];
    const paper = journalPaperRoutes[slug];
    if (paper) {
      const url = `${siteOrigin}/journal/${slug}/`;
      const body = [
        `# ${paper.title} (${paper.year})`,
        '',
        `Author: Saeed Arabha et al.`,
        `Canonical URL: ${url}`,
        '',
        `Read the full research story, methods, and figures at ${url} or browse all publications in [The Journal](${siteOrigin}/journal/) and [llms.txt](${siteOrigin}/llms.txt).`,
        '',
      ].join('\n');
      return { status: 200, body };
    }
  }

  const notFoundBody = [
    '# 404 — Page Not Found',
    '',
    `No published resource exists at \`${decoded}\` on saeedarabha.com.`,
    '',
    `- Agent guide and use cases: ${siteOrigin}/llms.txt`,
    `- Full XML sitemap: ${siteOrigin}/sitemap.xml`,
    `- Homepage: ${siteOrigin}/`,
    '',
  ].join('\n');
  return { status: 404, body: notFoundBody };
}
