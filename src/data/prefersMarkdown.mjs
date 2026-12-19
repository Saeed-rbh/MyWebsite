// Shared by routing middleware and the Markdown API. Keep filesystem-backed article data
// out of this module so the middleware only needs the request's Accept header.
export function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  let markdown = -1;
  let html = -1;
  let text = -1;
  let any = -1;

  for (const part of acceptHeader.toLowerCase().split(',')) {
    const [type, ...params] = part.split(';').map(value => value.trim());
    const weight = params.find(param => /^q\s*=/.test(param));
    const q = weight === undefined ? 1 : Number(weight.split('=')[1]);
    if (!Number.isFinite(q) || q < 0 || q > 1) continue;

    if (type === 'text/markdown' || type === 'text/x-markdown') markdown = Math.max(markdown, q);
    if (type === 'text/html' || type === 'application/xhtml+xml') html = Math.max(html, q);
    if (type === 'text/*') text = Math.max(text, q);
    if (type === '*/*') any = Math.max(any, q);
  }

  // Markdown requires an explicit opt-in. The most specific HTML range wins.
  const htmlQuality = html >= 0 ? html : text >= 0 ? text : any;
  return markdown > 0 && markdown >= htmlQuality;
}
