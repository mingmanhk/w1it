import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { CASE_STUDY_SLUGS, CASE_STUDY_SLUG_ALIASES } from '@/lib/caseStudySlugs';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the path matches /blog/some-slug
  const blogPostMatch = pathname.match(/^\/blog\/([^\/]+)$/);

  if (blogPostMatch) {
    const slug = blogPostMatch[1];
    const targetSlug = CASE_STUDY_SLUG_ALIASES[slug] || slug;

    // Only redirect if it's a known case study
    if ((CASE_STUDY_SLUGS as readonly string[]).includes(targetSlug)) {
      const newUrl = new URL('/case-studies/' + targetSlug, request.url);
      return NextResponse.redirect(newUrl, 301); // Permanent redirect
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/blog/:slug*',
};
