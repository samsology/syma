import { buildCourseItemSequence, type CourseItem } from './drip-progression';

export function calculateCertificateEligibility(
  items: CourseItem[],
  completed: {
    lessons: Iterable<string>;
    summaries: Iterable<string>;
    passedQuizzes: Iterable<string>;
    attemptedQuizzes: Iterable<string>;
    progressionGrantedQuizzes?: Iterable<string>;
    reviewedAssignments: Iterable<string>;
  }
) {
  const lessons = new Set(completed.lessons);
  const summaries = new Set(completed.summaries);
  const passed = new Set(completed.passedQuizzes);
  const attempted = new Set(completed.attemptedQuizzes);
  const progressionGranted = new Set(completed.progressionGrantedQuizzes ?? []);
  const reviewed = new Set(completed.reviewedAssignments);
  const completedCount = items.filter((item) => {
    switch (item.type) {
      case 'LESSON': return lessons.has(item.id);
      case 'SUMMARY': return summaries.has(item.id);
      case 'QUIZ': return passed.has(item.id) || progressionGranted.has(item.id) || (item.requirePassingToProgress === false && attempted.has(item.id));
      case 'ASSIGNMENT': return reviewed.has(item.id);
    }
  }).length;
  return { eligible: items.length > 0 && completedCount === items.length, completedCount, totalCount: items.length };
}

export type CertificateCourse = Parameters<typeof buildCourseItemSequence>[0];
