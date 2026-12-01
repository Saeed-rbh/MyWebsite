import { rewrite } from '@vercel/functions';

export const config = {
  matcher: [
    '/',
    '/venture',
    '/R&D-Portfolio',
    '/AcademicCV',
    '/Graphene',
    '/metrology',
    '/nanofluids',
    '/simulate-atoms',
    '/journal/:path*',
  ],
};

export default function middleware(request) {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  if (accept.includes('text/markdown') || accept.includes('text/x-markdown')) {
    const url = new URL(request.url);
    return rewrite(new URL(`/api/markdown?path=${encodeURIComponent(url.pathname)}`, request.url));
  }
}
