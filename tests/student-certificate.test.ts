import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateCertificateEligibility } from '../lib/student-course/certificate';
import type { CourseItem } from '../lib/student-course/drip-progression';

const item = (id: string, type: CourseItem['type'], requirePassingToProgress?: boolean): CourseItem => ({
  id, type, title: id, weekId: 'week', weekNumber: 1, requirePassingToProgress,
});
const empty = { lessons: [], summaries: [], passedQuizzes: [], attemptedQuizzes: [], reviewedAssignments: [] };

test('empty curricula cannot earn a certificate', () => {
  assert.equal(calculateCertificateEligibility([], empty).eligible, false);
});

test('certificate requires all activities and reviewed assignments', () => {
  const items = [item('l', 'LESSON'), item('s', 'SUMMARY'), item('q', 'QUIZ', true), item('a', 'ASSIGNMENT')];
  const progress = { ...empty, lessons: ['l'], summaries: ['s'], passedQuizzes: ['q'] };
  assert.deepEqual(calculateCertificateEligibility(items, progress), { eligible: false, completedCount: 3, totalCount: 4 });
  assert.equal(calculateCertificateEligibility(items, { ...progress, reviewedAssignments: ['a'] }).eligible, true);
});

test('optional passing permits an attempted quiz, required passing does not', () => {
  const progress = { ...empty, attemptedQuizzes: ['q'] };
  assert.equal(calculateCertificateEligibility([item('q', 'QUIZ', false)], progress).eligible, true);
  assert.equal(calculateCertificateEligibility([item('q', 'QUIZ', true)], progress).eligible, false);
});

test('instructor progression approval counts toward certificates, while attempts alone do not', () => {
  const items = [item('q', 'QUIZ', true), item('a', 'ASSIGNMENT')];
  const progress = { ...empty, attemptedQuizzes: ['q'], reviewedAssignments: ['a'] };
  assert.equal(calculateCertificateEligibility(items, progress).eligible, false);
  assert.equal(calculateCertificateEligibility(items, { ...progress, progressionGrantedQuizzes: ['q'] }).eligible, true);
  assert.equal(calculateCertificateEligibility(items, { ...progress, progressionGrantedQuizzes: ['q'], reviewedAssignments: [] }).eligible, false);
});
