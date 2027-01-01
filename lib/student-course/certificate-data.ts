import { buildCourseItemSequence } from './drip-progression';
import { calculateCertificateEligibility, type CertificateCourse } from './certificate';
import { getStudentProgressForItems } from './progression-data';

export async function getCertificateEligibility(studentId: string, course: CertificateCourse) {
  const items = buildCourseItemSequence(course);
  const { completions, submissions } = await getStudentProgressForItems(studentId, items);
  // Submissions are ordered by descending attempt number.
  const latest = new Map<string, string>();
  for (const submission of submissions) {
    if (!latest.has(submission.assignmentId)) latest.set(submission.assignmentId, submission.status);
  }
  return calculateCertificateEligibility(items, {
    lessons: completions.completedLessonIds,
    summaries: completions.completedSummaryIds,
    passedQuizzes: completions.passedQuizIds,
    attemptedQuizzes: completions.attemptedQuizIds,
    progressionGrantedQuizzes: completions.progressionGrantedQuizIds,
    reviewedAssignments: [...latest].filter(([, status]) => status === 'REVIEWED').map(([id]) => id),
  });
}
