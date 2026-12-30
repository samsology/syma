'use server';

import { LessonContentConflictError, persistLessonBlocksIfCurrent } from '@/lib/lessons/persist-blocks';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth/authorization';
import { db } from '@/lib/db';
import { draftBlocksSchema, lessonBlocksSchema } from '@/lib/lessons/content-blocks';
import { r2Storage } from '@/lib/storage/r2Storage';
import { validatePublishedBlockAssets } from '@/lib/lessons/validate-block-assets';

export type BlockSaveState = { success?: boolean; message?: string; updatedAt?: string };

export async function saveLessonBlocks(
  courseId: string, lessonId: string, _previous: BlockSaveState, form: FormData
): Promise<BlockSaveState> {
  await requireAdmin();
  const lesson = await db.lesson.findFirst({
    where: { id: lessonId, module: { week: { courseId } } }, select: { id: true, updatedAt: true }
  });
  if (!lesson) return { message: 'Lesson not found.' };
  const expectedUpdatedAt = new Date(String(form.get('expectedUpdatedAt') || ''));
  if (!Number.isFinite(expectedUpdatedAt.getTime())) return { message: 'Reload the lesson before saving these changes.' };
  let raw: unknown;
  try { raw = JSON.parse(String(form.get('blocks') || '[]')); }
  catch { return { message: 'Could not read the blocks.' }; }
  const publish = form.get('intent') === 'publish';
  const parsed = (publish ? lessonBlocksSchema : draftBlocksSchema).safeParse(raw);
  if (!parsed.success) return { message: 'Check each block. Images need alternative text and media need a valid URL.' };
  try {
    if (publish) {
      const assetError = await validatePublishedBlockAssets(
        parsed.data, courseId, lessonId,
        fileUrl => db.lessonResource.findFirst({ where: { lessonId, fileUrl }, select: { isActive: true, description: true } }),
        key => r2Storage.getMetadata(key)
      );
      if (assetError) return { message: assetError };
    }
    const updatedAt = await db.$transaction(tx =>
      persistLessonBlocksIfCurrent(tx, lessonId, expectedUpdatedAt, parsed.data, publish)
    );
    revalidatePath(`/admin/courses/${courseId}/lessons/${lessonId}/edit`);
    revalidatePath(`/student/courses/${courseId}/lessons/${lessonId}`);
    return { success: true, updatedAt: updatedAt.toISOString(), message: publish ? 'Blocks published.' : 'Draft saved.' };
  } catch (error) {
    if (error instanceof LessonContentConflictError) {
      return { message: 'This lesson changed after you opened it. Reload the lesson to review the latest content before saving.' };
    }
    return { message: 'Could not save the lesson. Please try again.' };
  }
}

