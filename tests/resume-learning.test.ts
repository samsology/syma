import test from 'node:test';
import assert from 'node:assert/strict';
import { createStudentCompletions, getNextLearningActivity, type CourseItem } from '../lib/student-course/drip-progression';

const sequence: CourseItem[] = [
  { id: 'l', type: 'LESSON', title: 'Lesson', weekId: 'w', moduleId: 'm', weekNumber: 1 },
  { id: 's', type: 'SUMMARY', title: 'Summary', weekId: 'w', moduleId: 'm', weekNumber: 1 },
  { id: 'q', type: 'QUIZ', title: 'Quiz', weekId: 'w', moduleId: 'm', weekNumber: 1, requirePassingToProgress: false },
  { id: 'a', type: 'ASSIGNMENT', title: 'Assignment', weekId: 'w', weekNumber: 1 },
  { id: 'l2', type: 'LESSON', title: 'Next lesson', weekId: 'w2', moduleId: 'm2', weekNumber: 2 },
];

function next(lessons: string[] = [], summaries: string[] = [], attempted = false, submitted = false) {
  const completions = createStudentCompletions({
    lessons: lessons.map((lessonId) => ({ lessonId })),
    summaries: summaries.map((moduleSummaryId) => ({ moduleSummaryId })),
    attempts: attempted ? [{ quizId: 'q', passed: false }] : [],
    submissions: submitted ? [{ assignmentId: 'a' }] : [], overrides: [],
  });
  return getNextLearningActivity('course', sequence, completions);
}

test('resume follows unlocked activities in curriculum order', () => {
  assert.equal(next()?.href, '/student/courses/course/lessons/l');
  assert.equal(next(['l'])?.href, '/student/courses/course/modules/m/summary');
  assert.equal(next(['l'], ['s'])?.href, '/student/courses/course/modules/m/quiz');
  assert.equal(next(['l'], ['s'], true)?.href, '/student/courses/course/weeks/w/assignment');
  assert.equal(next(['l'], ['s'], true, true)?.href, '/student/courses/course/lessons/l2');
  assert.equal(next(['l', 'l2'], ['s'], true, true), null);
});

test('resume returns the earliest unfinished activity even with later completions', () => {
  assert.equal(next(['l', 'l2'], [], true, true)?.id, 's');
  assert.equal(getNextLearningActivity('course', [], createStudentCompletions({
    lessons: [], summaries: [], attempts: [], submissions: [], overrides: [],
  })), null);
});
