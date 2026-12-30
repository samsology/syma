import type { Prisma } from '@prisma/client';
import type { LessonBlock } from './content-blocks';

export async function persistLessonBlocks(
  tx: Prisma.TransactionClient, lessonId: string, blocks: LessonBlock[], publish: boolean
) {
  await tx.lessonContentBlock.deleteMany({ where: { lessonId, version: publish ? { in: ['DRAFT', 'PUBLISHED'] } : 'DRAFT' } });
  for (const block of blocks) {
    if ((block.type === 'IMAGE' || block.type === 'PDF') && /^r2:\/\/.+/.test(block.payload.url)) {
      const fileUrl = block.payload.url;
      const existing = await tx.lessonResource.findFirst({ where: { lessonId, fileUrl } });
      if (existing?.description === 'Lesson content block asset' && publish && !existing.isActive) {
        await tx.lessonResource.update({ where: { id: existing.id }, data: { isActive: true } });
      } else if (!existing) {
        const storageKey = fileUrl.slice(5);
        const fileType = storageKey.split('.').pop()?.toLowerCase() || (block.type === 'PDF' ? 'pdf' : 'image');
        await tx.lessonResource.create({ data: {
          lessonId, fileUrl, storageKey, fileType, sourceType: 'R2',
          description: 'Lesson content block asset', isActive: publish,
          resourceType: block.type === 'PDF' ? 'DOCUMENT' : 'FILE',
          name: block.type === 'IMAGE' ? block.payload.alt : block.payload.caption || 'Lesson PDF'
        } });
      }
    }
  }
  if (blocks.length) {
    await tx.lessonContentBlock.createMany({ data: blocks.map((block, sortOrder) => ({
      lessonId, blockKey: block.key, type: block.type, version: publish ? 'PUBLISHED' : 'DRAFT',
      payload: block.payload as Prisma.InputJsonValue, sortOrder
    })) });
  }
  await tx.lesson.update({ where: { id: lessonId }, data: {
    blocksDraftUpdatedAt: publish ? null : new Date(),
    ...(publish ? { status: 'PUBLISHED' } : {})
  } });
}
