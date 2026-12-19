import { canonicalPath } from './siteSeo.mjs';
import {
  coreMarkdownRoutes,
  journalPaperRoutes,
  renderJournalPaperMarkdown,
  siteOrigin,
} from './agentRoutes.mjs';

export { prefersMarkdown } from './prefersMarkdown.mjs';

export function resolveMarkdownForPath(rawPathname) {
  let decoded = rawPathname || '/';
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Keep raw pathname when percent-decoding fails
  }
  decoded = decoded.replace(/\/{2,}/g, '/');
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
    if (Object.hasOwn(journalPaperRoutes, slug)) {
      const body = renderJournalPaperMarkdown(slug);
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
