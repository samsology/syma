import type { LessonBlock } from './content-blocks';
import { isR2KeyForCourseLesson } from '@/lib/resources/r2-upload-key';

export type BlockAssetResource = { isActive: boolean; description: string | null };
export type BlockAssetMetadata = { size?: number | null; contentType?: string | null };

export async function validatePublishedBlockAssets(
  blocks: LessonBlock[],
  courseId: string,
  lessonId: string,
  lookupResource: (fileUrl: string) => Promise<BlockAssetResource | null>,
  lookupMetadata: (key: string) => Promise<BlockAssetMetadata | null>
): Promise<string | null> {
  for (const block of blocks) {
    if (!('url' in block.payload) || !block.payload.url.startsWith('r2://')) continue;
    const fileUrl = block.payload.url;
    const key = fileUrl.slice(5);
    if (!isR2KeyForCourseLesson(key, courseId, lessonId)) {
      return 'An uploaded file does not belong to this lesson. Remove it and upload it again.';
    }
    const resource = await lookupResource(fileUrl);
    if (resource && !resource.isActive && resource.description !== 'Lesson content block asset') {
      return 'A selected resource is inactive. Reactivate it in Lesson Resources before publishing.';
    }
    const metadata = await lookupMetadata(key);
    if (!metadata || !metadata.size || metadata.size <= 0) {
      return 'An uploaded lesson file is missing from storage. Upload it again before publishing.';
    }
    const contentType = (metadata.contentType || '').toLowerCase();
    const matches = block.type === 'PDF' ? contentType === 'application/pdf'
      : block.type === 'IMAGE' ? contentType.startsWith('image/')
        : block.type === 'VIDEO' && contentType.startsWith('video/');
    if (!matches) return 'An uploaded file type does not match its lesson block.';
  }
  return null;
}
