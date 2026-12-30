'use server';

import { persistLessonBlocks } from '@/lib/lessons/persist-blocks';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth/authorization';
import { db } from '@/lib/db';
import { draftBlocksSchema, lessonBlocksSchema } from '@/lib/lessons/content-blocks';

export type BlockSaveState = { success?: boolean; message?: string };

export async function saveLessonBlocks(
  courseId: string, lessonId: string, _previous: BlockSaveState, form: FormData
): Promise<BlockSaveState> {
  await requireAdmin();
  const lesson = await db.lesson.findFirst({
    where: { id: lessonId, module: { week: { courseId } } }, select: { id: true }
  });
  if (!lesson) return { message: 'Lesson not found.' };
  let raw: unknown;
  try { raw = JSON.parse(String(form.get('blocks') || '[]')); }
  catch { return { message: 'Could not read the blocks.' }; }
  const publish = form.get('intent') === 'publish';
  const parsed = (publish ? lessonBlocksSchema : draftBlocksSchema).safeParse(raw);
  if (!parsed.success) return { message: 'Check each block. Images need alternative text and media need a valid URL.' };
  try {
    await db.$transaction(tx => persistLessonBlocks(tx, lessonId, parsed.data, publish));
  } catch {
    return { message: 'Could not save the lesson. Please try again.' };
  }
  revalidatePath(`/admin/courses/${courseId}/lessons/${lessonId}/edit`);
  revalidatePath(`/student/courses/${courseId}/lessons/${lessonId}`);
  return { success: true, message: publish ? 'Blocks published.' : 'Draft saved.' };
}

