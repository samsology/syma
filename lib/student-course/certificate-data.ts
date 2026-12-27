import { db } from '@/lib/db';
import { buildCourseItemSequence } from './drip-progression';
import { calculateCertificateEligibility, type CertificateCourse } from './certificate';

export async function getCertificateEligibility(studentId: string, course: CertificateCourse) {
  const items = buildCourseItemSequence(course);
  const ids = (type: (typeof items)[number]['type']) => items.filter((item) => item.type === type).map((item) => item.id);
  const [lessons, summaries, quizzes, submissions] = await Promise.all([
    db.lessonProgress.findMany({ where: { studentId, lessonId: { in: ids('LESSON') }, isCompleted: true }, select: { lessonId: true } }),
    db.moduleSummaryProgress.findMany({ where: { studentId, moduleSummaryId: { in: ids('SUMMARY') }, isCompleted: true }, select: { moduleSummaryId: true } }),
    db.quizAttempt.findMany({ where: { studentId, quizId: { in: ids('QUIZ') }, completedAt: { not: null } }, select: { quizId: true, passed: true } }),
    db.assignmentSubmission.findMany({ where: { studentId, assignmentId: { in: ids('ASSIGNMENT') } }, orderBy: { attemptNumber: 'desc' }, select: { assignmentId: true, status: true } }),
  ]);
  const latest = new Map<string, string>();
  for (const submission of submissions) {
    if (!latest.has(submission.assignmentId)) latest.set(submission.assignmentId, submission.status);
  }
  return calculateCertificateEligibility(items, {
    lessons: lessons.map((row) => row.lessonId),
    summaries: summaries.map((row) => row.moduleSummaryId),
    passedQuizzes: quizzes.filter((row) => row.passed).map((row) => row.quizId),
    attemptedQuizzes: quizzes.map((row) => row.quizId),
    reviewedAssignments: [...latest].filter(([, status]) => status === 'REVIEWED').map(([id]) => id),
  });
}
