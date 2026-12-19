import { prefersMarkdown, resolveMarkdownForPath } from '../src/data/markdownNegotiation.mjs';

export default function handler(req, res) {
  res.setHeader('Vary', 'Accept');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const accept = req.headers?.accept || '';
  const url = new URL(req.url || '/', 'https://www.saeedarabha.com');
  const rawPath = url.searchParams.get('path') || '/';
  const pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;

  if (accept && !prefersMarkdown(accept)) {
    res.statusCode = 406;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(req.method === 'HEAD' ? undefined : 'Expected Accept: text/markdown');
    return;
  }

  const { status, body } = resolveMarkdownForPath(pathname);
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  if (status === 404) {
    res.setHeader('X-Robots-Tag', 'noindex');
  }
  res.end(req.method === 'HEAD' ? undefined : body);
}
