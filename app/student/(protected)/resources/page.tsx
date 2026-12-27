import Link from 'next/link';
import { requireStudent } from '@/lib/auth/student-authorization';
import { db } from '@/lib/db';

export default async function StudentResourcesPage() {
  const student = await requireStudent();
  const enrollments = await db.enrollment.findMany({
    where: { studentId: student.id, status: { in: ['ACTIVE', 'COMPLETED'] }, course: { status: 'PUBLISHED' } },
    select: { courseId: true },
  });
  const courseIds = enrollments.map((row) => row.courseId);
  const [lessons, assignments] = courseIds.length ? await Promise.all([
    db.lesson.findMany({
      where: { status: 'PUBLISHED', module: { week: { courseId: { in: courseIds } } }, resources: { some: { isActive: true } } },
      select: { id: true, title: true, module: { select: { week: { select: { courseId: true, course: { select: { title: true } } } } } }, resources: { where: { isActive: true }, orderBy: { sortOrder: 'asc' }, select: { id: true, name: true } } },
    }),
    db.weeklyAssignment.findMany({
      where: { status: 'PUBLISHED', week: { courseId: { in: courseIds } } },
      select: { id: true, title: true, datasetName: true, datasetUrl: true, week: { select: { id: true, courseId: true, course: { select: { title: true } } } }, resources: { select: { id: true, label: true } } },
    }),
  ]) : [[], []];
  const entries = [
    ...lessons.flatMap((lesson) => lesson.resources.map((resource) => ({ id: resource.id, title: resource.name, context: `${lesson.module.week.course.title} · ${lesson.title}`, href: `/student/courses/${lesson.module.week.courseId}/lessons/${lesson.id}` }))),
    ...assignments.flatMap((assignment) => [
      ...assignment.resources.map((resource) => ({ id: resource.id, title: resource.label })),
      ...(assignment.datasetUrl ? [{ id: `dataset-${assignment.id}`, title: assignment.datasetName || 'Assignment dataset' }] : []),
    ].map((resource) => ({ ...resource, context: `${assignment.week.course.title} · ${assignment.title}`, href: `/student/courses/${assignment.week.courseId}/weeks/${assignment.week.id}/assignment` }))),
  ];
  return <main className="space-y-5">
    <div><h1 className="text-3xl font-black text-slate-950">Learning resources</h1><p className="mt-2 text-sm text-slate-600">Find materials from your enrolled courses. Open the associated lesson or assignment to access them.</p></div>
    {entries.length ? <ul className="grid gap-3 md:grid-cols-2">{entries.map((entry) => <li key={entry.id} className="surface-card p-4"><Link href={entry.href} className="font-bold text-brand-navy hover:underline">{entry.title}</Link><p className="mt-1 text-sm text-slate-600">{entry.context}</p></li>)}</ul> : <p className="surface-card p-5 text-slate-600">No learning resources are available yet.</p>}
  </main>;
}
