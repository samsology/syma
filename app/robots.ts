import { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_ORIGIN;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/admin/',
        '/student/',
        '/checkout/',
        '/continue-registration/',
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
