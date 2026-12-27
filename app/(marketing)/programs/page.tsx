import type { Metadata } from 'next';
import ProgramsPageContent from './ProgramsPageContent';
import { db } from '@/lib/db';
import { getPublishedCourseCards } from '@/lib/courses/public-catalog';
import { getCurrentStudent } from '@/lib/auth/student-session';

export const metadata: Metadata = {
  title: 'Practical-Based Data Programs',
  description:
    'LEARN. PRACTICE. BUILD. APPLY. Four rigorous, practical-based data programs taking you from data literacy to advanced healthcare analytics and biostatistics.',
  alternates: {
    canonical: '/programs',
  },
  openGraph: {
    title: 'Data & Healthcare Analytics Programs | Syma Tech Solutions',
    description:
      'Master data analytics, data science, and healthcare analytics with live labs, mentor code reviews, real datasets, and certified outcomes.',
    url: '/programs',
  },
};

export default async function ProgramsPage() {
  const student = await getCurrentStudent();
  const [courses, enrolledCourseIds] = await Promise.all([
    getPublishedCourseCards().catch(() => null),
    student
      ? db.enrollment
          .findMany({
            where: {
              studentId: student.id,
              status: { in: ['ACTIVE', 'COMPLETED'] },
            },
            select: { courseId: true },
          })
          .then((enrollments) => enrollments.map((enrollment) => enrollment.courseId))
          .catch(() => [])
      : Promise.resolve([]),
  ]);

  return (
    <ProgramsPageContent
      publishedCourses={courses}
      enrolledCourseIds={enrolledCourseIds}
    />
  );
}
