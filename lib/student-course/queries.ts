import { db } from '@/lib/db';
import { summarizeLessonProgress } from './progress';
import { buildCourseItemSequence, getNextLearningActivity } from './drip-progression';
import { getStudentProgressForItems } from './progression-data';

export async function getStudentDashboard(studentId: string) {
  const enrollments = await db.enrollment.findMany({
    where: {
      studentId,
      status: { in: ['ACTIVE', 'COMPLETED'] },
      course: { status: 'PUBLISHED' },
    },
    orderBy: { enrolledAt: 'desc' },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          slug: true,
          shortDescription: true,
          category: true,
          level: true,
          duration: true,
          weeks: {
            orderBy: [{ sortOrder: 'asc' }, { weekNumber: 'asc' }],
            select: {
              id: true,
              weekNumber: true,
              sortOrder: true,
              assignment: { select: { id: true, title: true, status: true } },
              modules: {
                orderBy: { sortOrder: 'asc' },
                select: {
                  id: true,
                  sortOrder: true,
                  summary: { select: { id: true, title: true } },
                  quiz: { select: { id: true, title: true, status: true, requirePassingToProgress: true, allowLearningAfterExhausted: true } },
                  lessons: {
                    where: { status: 'PUBLISHED' },
                    orderBy: { sortOrder: 'asc' },
                    select: { id: true, title: true, sortOrder: true },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  const sequences = enrollments.map((enrollment) => buildCourseItemSequence(enrollment.course));
  const { completions } = await getStudentProgressForItems(studentId, sequences.flat());
  const completedLessonIds = completions.completedLessonIds;

  return enrollments.map((enrollment, index) => {
    const courseLessonIds = enrollment.course.weeks.flatMap((week) =>
      week.modules.flatMap((module) => module.lessons.map((lesson) => lesson.id))
    );

    return {
      ...enrollment,
      progress: summarizeLessonProgress(courseLessonIds, completedLessonIds),
      nextActivity: getNextLearningActivity(enrollment.course.id, sequences[index], completions),
    };
  });
}

export async function getStudentLesson(studentId: string, courseId: string, lessonId: string) {
  const enrollment = await db.enrollment.findFirst({
    where: {
      studentId,
      OR: [
        { courseId },
        { course: { id: courseId } },
        { course: { slug: courseId } },
      ],
      status: { in: ['ACTIVE', 'COMPLETED'] },
      course: {
        weeks: {
          some: {
            modules: {
              some: {
                lessons: {
                  some: {
                    id: lessonId,
                    status: 'PUBLISHED',
                  },
                },
              },
            },
          },
        },
      },
    },
    include: {
      course: {
        include: {
          weeks: {
            orderBy: [{ sortOrder: 'asc' }, { weekNumber: 'asc' }],
            include: {
              assignment: true,
              modules: {
                orderBy: { sortOrder: 'asc' },
                include: {
                  summary: true,
                  quiz: true,
                  lessons: {
                    where: { status: 'PUBLISHED' },
                    orderBy: { sortOrder: 'asc' },
                    include: {
                      resources: {
                        where: { isActive: true },
                        orderBy: { sortOrder: 'asc' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!enrollment) return null;

  const lessons = enrollment.course.weeks.flatMap((week) =>
    week.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({
        ...lesson,
        weekTitle: week.title,
        weekNumber: week.weekNumber,
        moduleTitle: module.title,
      }))
    )
  );

  const lessonIndex = lessons.findIndex((lesson) => lesson.id === lessonId);
  if (lessonIndex < 0) return null;

  const completedProgress = await db.lessonProgress.findMany({
    where: { studentId, lessonId: { in: lessons.map((lesson) => lesson.id) }, isCompleted: true },
    select: { lessonId: true },
  });
  const completedLessonIds = new Set(completedProgress.map((progress) => progress.lessonId));

  return {
    enrollment,
    lesson: lessons[lessonIndex],
    previousLesson: lessons[lessonIndex - 1] ?? null,
    nextLesson: lessons[lessonIndex + 1] ?? null,
    isCompleted: completedLessonIds.has(lessonId),
    progress: summarizeLessonProgress(
      lessons.map((lesson) => lesson.id),
      completedLessonIds
    ),
  };
}
