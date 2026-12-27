import Link from 'next/link';
import { requireStudent } from '@/lib/auth/student-authorization';
import { db } from '@/lib/db';

export default async function StudentFeedbackPage() {
  const student = await requireStudent();
  const reviews = await db.assignmentSubmission.findMany({
    where: { studentId: student.id, status: { in: ['REVIEWED', 'NEEDS_REVISION'] }, assignment: { week: { course: { enrollments: { some: { studentId: student.id, status: { in: ['ACTIVE', 'COMPLETED'] } } } } } } },
    orderBy: { reviewedAt: 'desc' },
    select: { id: true, status: true, score: true, feedback: true, attemptNumber: true, reviewedAt: true, assignment: { select: { title: true, maxScore: true, week: { select: { id: true, courseId: true, course: { select: { title: true } } } } } } },
  });
  return <main className="space-y-5">
    <div><h1 className="text-3xl font-black text-slate-950">Instructor feedback</h1><p className="mt-2 text-sm text-slate-600">Review comments and scores on your submitted assignments.</p></div>
    {reviews.length ? <ul className="space-y-3">{reviews.map((review) => <li key={review.id} className="surface-card space-y-2 p-5">
      <p className="text-xs font-bold text-slate-500">{review.assignment.week.course.title} · Attempt {review.attemptNumber}</p>
      <h2 className="text-lg font-bold text-slate-950">{review.assignment.title}</h2>
      <p className="text-sm font-semibold text-brand-navy">{review.status === 'NEEDS_REVISION' ? 'Revision requested' : 'Reviewed'}{review.score != null ? ` · Score ${review.score}${review.assignment.maxScore != null ? ` / ${review.assignment.maxScore}` : ''}` : ''}</p>
      <p className="whitespace-pre-wrap text-sm text-slate-700">{review.feedback || 'No written comments provided.'}</p>
      <Link className="text-link" href={`/student/courses/${review.assignment.week.courseId}/weeks/${review.assignment.week.id}/assignment`}>View assignment</Link>
    </li>)}</ul> : <p className="surface-card p-5 text-slate-600">Your instructor’s reviews will appear here after an assignment is reviewed.</p>}
  </main>;
}
