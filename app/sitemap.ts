import { MetadataRoute } from 'next';
import { db } from '@/lib/db';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://symatechs.com').replace(/\/$/, '');
  const staticRoutes = [
    '', '/about', '/consultation', '/contact', '/solutions',
    '/portfolio', '/programs', '/insights',
  ];
  const courses = await db.course.findMany({
    where: { status: 'PUBLISHED' },
    select: { slug: true },
  }).catch(() => []);
  return [...staticRoutes, ...courses.map((course) => '/programs/' + course.slug)].map((route) => ({
    url: baseUrl + route,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : route.startsWith('/programs') ? 0.9 : 0.7,
  }));
}
