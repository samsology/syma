export type StoredLessonBlock = { type: string; payload: unknown };

export function blockReferencesResource(block: StoredLessonBlock, fileUrl: string): boolean {
  if (!block.payload || typeof block.payload !== 'object' || Array.isArray(block.payload)) return false;
  const payload = block.payload as Record<string, unknown>;
  return (block.type === 'IMAGE' || block.type === 'PDF' || block.type === 'VIDEO') && payload.url === fileUrl;
}

export function replaceBlockResourceUrl(block: StoredLessonBlock, oldUrl: string, newUrl: string): unknown {
  if (!blockReferencesResource(block, oldUrl)) return block.payload;
  return { ...(block.payload as Record<string, unknown>), url: newUrl };
}
