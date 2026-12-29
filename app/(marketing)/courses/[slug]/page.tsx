import { notFound, permanentRedirect } from 'next/navigation';
import { db } from '@/lib/db';

const categories: Record<string, string> = {
  'data-literacy': 'Data Literacy', 'data-analytics': 'Data Analytics',
  'data-science': 'Data Science', 'healthcare-analytics': 'Healthcare Analytics',
};

export default async function CourseAlias({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await db.course.findFirst({ where: { status: 'PUBLISHED', OR: [{ slug }, ...(categories[slug] ? [{ category: categories[slug] }] : [])] }, select: { slug: true } });
  if (!course) notFound();
  permanentRedirect(`/programs/${course.slug}`);
}
