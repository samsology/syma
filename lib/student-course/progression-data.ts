import { db } from '@/lib/db';
import { buildCourseItemSequence, createStudentCompletions, type CourseItem } from './drip-progression';

/** Load the same completed activities for every view of a course. */
export async function getStudentCourseProgress(
  studentId: string,
  course: Parameters<typeof buildCourseItemSequence>[0],
) {
  return getStudentProgressForItems(studentId, buildCourseItemSequence(course));
}

/** Batch progress for one or more courses, including the dashboard. */
export async function getStudentProgressForItems(studentId: string, items: CourseItem[]) {
  const ids = (type: (typeof items)[number]['type']) => items.filter((item) => item.type === type).map((item) => item.id);
  const quizIds = ids('QUIZ');
  const [lessons, summaries, attempts, submissions, overrides] = await Promise.all([
    db.lessonProgress.findMany({ where: { studentId, lessonId: { in: ids('LESSON') }, isCompleted: true }, select: { lessonId: true } }),
    db.moduleSummaryProgress.findMany({ where: { studentId, moduleSummaryId: { in: ids('SUMMARY') }, isCompleted: true }, select: { moduleSummaryId: true } }),
    db.quizAttempt.findMany({ where: { studentId, quizId: { in: quizIds }, completedAt: { not: null } }, orderBy: { createdAt: 'desc' } }),
    db.assignmentSubmission.findMany({ where: { studentId, assignmentId: { in: ids('ASSIGNMENT') } }, orderBy: { attemptNumber: 'desc' } }),
    db.quizStudentOverride.findMany({ where: { studentId, quizId: { in: quizIds } } }),
  ]);
  return {
    completions: createStudentCompletions({ lessons, summaries, attempts, submissions, overrides }),
    attempts,
    submissions,
    overrides,
  };
}
