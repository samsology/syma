export type CourseItemType = 'LESSON' | 'SUMMARY' | 'QUIZ' | 'ASSIGNMENT';

export type CourseItem = {
  id: string;
  type: CourseItemType;
  title: string;
  weekId: string;
  moduleId?: string;
  weekNumber: number;
  requirePassingToProgress?: boolean;
  allowLearningAfterExhausted?: boolean;
};

export type CourseItemStatus = {
  isUnlocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  lockReason?: string;
};

export type StudentCompletions = {
  completedLessonIds: Set<string> | Iterable<string>;
  completedSummaryIds: Set<string> | Iterable<string>;
  passedQuizIds: Set<string> | Iterable<string>;
  submittedAssignmentIds: Set<string> | Iterable<string>;
  progressionGrantedQuizIds?: Set<string> | Iterable<string>;
  attemptedQuizIds?: Set<string> | Iterable<string>;
};

/** Normalize stored activity records for every curriculum view. */
export function createStudentCompletions(records: {
  lessons: Array<{ lessonId: string }>;
  summaries: Array<{ moduleSummaryId: string }>;
  attempts: Array<{ quizId: string; passed: boolean }>;
  submissions: Array<{ assignmentId: string }>;
  overrides: Array<{ quizId: string; progressionGranted: boolean }>;
}) {
  return {
    completedLessonIds: new Set(records.lessons.map((row) => row.lessonId)),
    completedSummaryIds: new Set(records.summaries.map((row) => row.moduleSummaryId)),
    passedQuizIds: new Set(records.attempts.filter((row) => row.passed).map((row) => row.quizId)),
    attemptedQuizIds: new Set(records.attempts.map((row) => row.quizId)),
    submittedAssignmentIds: new Set(records.submissions.map((row) => row.assignmentId)),
    progressionGrantedQuizIds: new Set(records.overrides.filter((row) => row.progressionGranted).map((row) => row.quizId)),
  };
}

/**
 * Builds a linear sequence of learning items for a course structure.
 * Order: Week (sortOrder) -> Module (sortOrder) -> Lessons (sortOrder) -> Summary -> Quiz -> Assignment
 */
export function buildCourseItemSequence(course: {
  weeks: Array<{
    id: string;
    weekNumber: number;
    sortOrder: number;
    assignment?: { id: string; title: string; status?: string } | null;
    modules: Array<{
      id: string;
      sortOrder: number;
      lessons: Array<{ id: string; title: string; sortOrder: number }>;
      summary?: { id: string; title: string } | null;
      quiz?: {
        id: string;
        title: string;
        status: string;
        requirePassingToProgress?: boolean;
        allowLearningAfterExhausted?: boolean;
      } | null;
    }>;
  }>;
}): CourseItem[] {
  const sortedWeeks = [...course.weeks].sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.weekNumber - b.weekNumber;
  });

  const sequence: CourseItem[] = [];

  for (const week of sortedWeeks) {
    const sortedModules = [...week.modules].sort((a, b) => a.sortOrder - b.sortOrder);

    for (const mod of sortedModules) {
      // 1. Lessons
      const sortedLessons = [...mod.lessons].sort((a, b) => a.sortOrder - b.sortOrder);
      for (const lesson of sortedLessons) {
        sequence.push({
          id: lesson.id,
          type: 'LESSON',
          title: lesson.title,
          weekId: week.id,
          moduleId: mod.id,
          weekNumber: week.weekNumber,
        });
      }

      // 2. Module Summary (if present)
      if (mod.summary) {
        sequence.push({
          id: mod.summary.id,
          type: 'SUMMARY',
          title: mod.summary.title,
          weekId: week.id,
          moduleId: mod.id,
          weekNumber: week.weekNumber,
        });
      }

      // 3. Module Quiz (if present & published)
      if (mod.quiz && mod.quiz.status === 'PUBLISHED') {
        sequence.push({
          id: mod.quiz.id,
          type: 'QUIZ',
          title: mod.quiz.title,
          weekId: week.id,
          moduleId: mod.id,
          weekNumber: week.weekNumber,
          requirePassingToProgress: mod.quiz.requirePassingToProgress ?? true,
          allowLearningAfterExhausted: mod.quiz.allowLearningAfterExhausted ?? true,
        });
      }
    }

    // 4. Weekly Assignment (at end of week)
    if (week.assignment && (!week.assignment.status || week.assignment.status === 'PUBLISHED')) {
      sequence.push({
        id: week.assignment.id,
        type: 'ASSIGNMENT',
        title: week.assignment.title,
        weekId: week.id,
        weekNumber: week.weekNumber,
      });
    }
  }

  return sequence;
}

/**
 * Calculates unlock status for each item in the linear course sequence.
 * Item 0 is unlocked by default.
 * Item N (N > 0) is unlocked if Item N-1 is completed.
 */
export function calculateDripUnlockStatus(
  sequence: CourseItem[],
  completions: StudentCompletions
): Map<string, CourseItemStatus> {
  const lessonSet = new Set(completions.completedLessonIds);
  const summarySet = new Set(completions.completedSummaryIds);
  const quizSet = new Set(completions.passedQuizIds);
  const assignmentSet = new Set(completions.submittedAssignmentIds);
  const progressionSet = new Set(completions.progressionGrantedQuizIds ?? []);
  const attemptedSet = new Set(completions.attemptedQuizIds ?? []);

  const statusMap = new Map<string, CourseItemStatus>();

  let previousItemCompleted = true; // Item 0 is unlocked by default
  let currentFound = false;

  for (let i = 0; i < sequence.length; i++) {
    const item = sequence[i];

    // Determine completion for this item
    let isCompleted = false;
    if (item.type === 'LESSON') {
      isCompleted = lessonSet.has(item.id);
    } else if (item.type === 'SUMMARY') {
      isCompleted = summarySet.has(item.id);
    } else if (item.type === 'QUIZ') {
      const isPassed = quizSet.has(item.id);
      const isOverridden = progressionSet.has(item.id);
      const notRequired = item.requirePassingToProgress === false;
      const isAttempted = attemptedSet.has(item.id);
      isCompleted = isPassed || isOverridden || (notRequired && isAttempted);
    } else if (item.type === 'ASSIGNMENT') {
      isCompleted = assignmentSet.has(item.id);
    }

    const isUnlocked = i === 0 || previousItemCompleted;

    let isCurrent = false;
    if (isUnlocked && !isCompleted && !currentFound) {
      isCurrent = true;
      currentFound = true;
    }

    let lockReason: string | undefined;
    if (!isUnlocked && i > 0) {
      const prev = sequence[i - 1];
      lockReason = `Complete "${prev.title}" to unlock.`;
    }

    statusMap.set(item.id, {
      isUnlocked,
      isCompleted,
      isCurrent,
      lockReason,
    });

    previousItemCompleted = isCompleted;
  }

  return statusMap;
}

export function isItemUnlocked(
  course: Parameters<typeof buildCourseItemSequence>[0],
  itemId: string,
  completions: StudentCompletions
): boolean {
  const sequence = buildCourseItemSequence(course);
  const statusMap = calculateDripUnlockStatus(sequence, completions);
  return statusMap.get(itemId)?.isUnlocked ?? false;
}

/** Find the first available unfinished activity in curriculum order. */
export function getNextLearningActivity(courseId: string, sequence: CourseItem[], completions: StudentCompletions) {
  const statuses = calculateDripUnlockStatus(sequence, completions);
  const item = sequence.find((entry) => statuses.get(entry.id)?.isCurrent);
  if (!item) return null;

  const base = `/student/courses/${courseId}`;
  const href = item.type === 'LESSON' ? `${base}/lessons/${item.id}`
    : item.type === 'ASSIGNMENT' ? `${base}/weeks/${item.weekId}/assignment`
    : item.moduleId ? `${base}/modules/${item.moduleId}/${item.type === 'SUMMARY' ? 'summary' : 'quiz'}`
    : null;
  return href ? { ...item, href } : null;
}
