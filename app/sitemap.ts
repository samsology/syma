import { MetadataRoute } from 'next';
import { db } from '@/lib/db';
import { SITE_ORIGIN } from '@/lib/seo';
import { blogArticles } from '@/lib/content/blog';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_ORIGIN;
  const staticRoutes = [
    '', '/about', '/consultation', '/contact', '/solutions',
    '/portfolio', '/programs', '/insights', '/nigeria', '/africa', '/faq', '/blog',
  ];
  const courses = await db.course.findMany({
    where: { status: 'PUBLISHED' },
    select: { slug: true, updatedAt: true },
  }).catch(() => {
    console.warn('Sitemap programme lookup unavailable; serving public static URLs.');
    return [];
  });
  return [...staticRoutes, ...courses.map((course) => '/programs/' + course.slug), ...blogArticles.map((article) => '/blog/' + article.slug)].map((route) => ({
    url: baseUrl + route,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : route.startsWith('/programs') ? 0.9 : 0.7,
    lastModified: courses.find((course) => route === `/programs/${course.slug}`)?.updatedAt ?? blogArticles.find((article) => route === `/blog/${article.slug}`)?.updatedAt,
  }));
}

