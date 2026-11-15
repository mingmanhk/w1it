import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      // No /private/ route exists in this app; a disallow rule for it was
      // dead weight carried over from a template.
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://w1it.com/sitemap.xml',
  }
}