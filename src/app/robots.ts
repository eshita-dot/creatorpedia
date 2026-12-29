import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/auth/', '/onboard/', '/claim/', '/compare/'],
    },
    sitemap: 'https://creatorpedia.in/sitemap.xml',
  }
}
