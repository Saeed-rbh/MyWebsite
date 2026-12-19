import { rewrite } from '@vercel/functions';
import { prefersMarkdown } from './src/data/prefersMarkdown.mjs';

export const config = {
  runtime: 'nodejs',
  // Only page URLs participate. A journal entry can also host images and audio.
  matcher: ['/((?!api/|_vercel/|.*\\.).*)'],
};

export default function middleware(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return;
  if (!prefersMarkdown(request.headers.get('accept'))) return;

  const url = new URL('/api/markdown', request.url);
  url.searchParams.set('path', new URL(request.url).pathname);
  return rewrite(url);
}
