import { db } from '@/lib/db';

/** Public course fields used by the home and programme catalogue views. */
export async function getPublishedCourseCards() {
  return db.course.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { sortOrder: 'asc' },
    select: {
      id: true,
      title: true,
      slug: true,
      shortDescription: true,
      description: true,
      category: true,
      level: true,
      duration: true,
      priceMinor: true,
      currency: true,
      benefits: true,
      cta: true,
      sortOrder: true,
      thumbnailUrl: true,
    },
  });
}
