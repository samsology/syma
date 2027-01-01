import { getStudentCourseProgress } from '@/lib/student-course/progression-data';
import { redirect } from 'next/navigation';
import { requireStudent } from '@/lib/auth/student-authorization';
import { db } from '@/lib/db';
import { getStudentLesson } from '@/lib/student-course/queries';
import { setLessonProgressAction } from '@/app/student/progress-actions';
import {
  buildCourseItemSequence,
  calculateDripUnlockStatus,
  isItemUnlocked,
} from '@/lib/student-course/drip-progression';
import { summarizeCumulativeQuizScore } from '@/lib/curriculum/quiz-progress';
import { LessonWorkspace } from '@/components/student/LessonWorkspace';
import type { ItemDripStatus } from '@/components/student/WeeklyCurriculum';
import { readLessonBlocks } from '@/lib/lessons/content-blocks';

type StudentLessonPageProps = {
  params: Promise<{ courseId: string; lessonId: string }>;
};

export default async function StudentLessonPage({ params }: StudentLessonPageProps) {
  const [{ courseId, lessonId }, student] = await Promise.all([params, requireStudent()]);
  const result = await getStudentLesson(student.id, courseId, lessonId);

  if (!result) redirect(`/student/courses/${courseId}`);

  const { enrollment, lesson, previousLesson, nextLesson, isCompleted, progress } = result;

  const [{ completions, attempts: allQuizAttempts, overrides: studentOverrides }, blockRows] =
    await Promise.all([
      getStudentCourseProgress(student.id, enrollment.course),
      db.lessonContentBlock.findMany({
        where: { lessonId: lesson.id, version: 'PUBLISHED' },
        orderBy: { sortOrder: 'asc' },
        select: { blockKey: true, type: true, payload: true },
      }),
    ]);
  const { completedLessonIds, completedSummaryIds, submittedAssignmentIds } = completions;

  // Check if current lesson is unlocked by drip progression
  const unlocked = isItemUnlocked(enrollment.course, lessonId, completions);

  if (!unlocked) {
    redirect(`/student/courses/${courseId}`);
  }

  // Calculate full drip progression status for the weekly outline
  const courseSequence = buildCourseItemSequence(enrollment.course);
  const dripStatusMap = calculateDripUnlockStatus(courseSequence, completions);
  const dripStatusRecord: Record<string, ItemDripStatus> = {};
  for (const [key, value] of dripStatusMap.entries()) {
    dripStatusRecord[key] = value;
  }

  // Calculate quiz best scores
  const quizIds = enrollment.course.weeks.flatMap((w) =>
    w.modules
      .map((m) => m.quiz)
      .filter((q): q is NonNullable<typeof q> => !!q && q.status === 'PUBLISHED')
      .map((q) => q.id)
  );
  const quizProgress = summarizeCumulativeQuizScore(quizIds, allQuizAttempts);
  const quizBestScores: Record<string, number> = {};
  for (const [key, value] of quizProgress.bestByQuiz.entries()) {
    quizBestScores[key] = value.score;
  }

  return (
    <LessonWorkspace
      cacheScope={student.id}
      courseId={courseId}
      courseTitle={enrollment.course.title}
      lesson={lesson}
      contentBlocks={readLessonBlocks(blockRows)}
      weeks={enrollment.course.weeks}
      previousLesson={previousLesson ? { id: previousLesson.id, title: previousLesson.title } : null}
      nextLesson={nextLesson ? { id: nextLesson.id, title: nextLesson.title } : null}
      isCompleted={isCompleted}
      progress={progress}
      completedLessonIds={Array.from(completedLessonIds)}
      completedSummaryIds={Array.from(completedSummaryIds)}
      submittedAssignmentIds={Array.from(submittedAssignmentIds)}
      dripStatusRecord={dripStatusRecord}
      quizAttempts={allQuizAttempts.map((a) => ({
        quizId: a.quizId,
        passed: a.passed,
        score: a.score,
      }))}
      quizBestScores={quizBestScores}
      quizOverrides={studentOverrides.map((o) => ({
        quizId: o.quizId,
        additionalAttempts: o.additionalAttempts,
        progressionGranted: o.progressionGranted,
      }))}
      setLessonProgressAction={setLessonProgressAction}
    />
  );
}
