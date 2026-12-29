import { publicMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import ProgramsPageContent from './ProgramsPageContent';
import { db } from '@/lib/db';
import { getPublishedCourseCards } from '@/lib/courses/public-catalog';
import { getCurrentStudent } from '@/lib/auth/student-session';

export const metadata: Metadata = publicMetadata('/programs', 'Online Data Programmes in Nigeria', 'Compare published Syma Tech data programmes by level, duration and fee.');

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
