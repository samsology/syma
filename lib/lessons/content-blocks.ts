import { z } from 'zod';
import { parseYouTubeId } from '@/lib/resources/embed';

const webUrl = z.string().trim().max(2048).url().refine(v => /^https?:\/\//i.test(v), 'Use a web URL.');
const assetUrl = z.string().trim().max(2048).refine(v => /^r2:\/\//i.test(v) || webUrl.safeParse(v).success, 'Provide an uploaded file or web URL.');
const caption = z.string().max(500);
const videoUrl = webUrl.refine(v => !!parseYouTubeId(v)?.videoId || /\.(mp4|webm|ogg|m4v)(\?|#|$)/i.test(v), 'Use a YouTube or direct video URL.');
const base = { key: z.string().min(1).max(100) };
export const lessonBlockSchema = z.discriminatedUnion('type', [
  z.object({ ...base, type: z.literal('TEXT'), payload: z.object({ text: z.string().max(100000) }) }),
  z.object({ ...base, type: z.literal('IMAGE'), payload: z.object({ url: assetUrl, alt: z.string().min(1).max(300), caption, width: z.enum(['small', 'medium', 'full']) }) }),
  z.object({ ...base, type: z.literal('VIDEO'), payload: z.object({ url: videoUrl, caption }) }),
  z.object({ ...base, type: z.literal('PDF'), payload: z.object({ url: assetUrl, caption }) }),
]);
export const lessonBlocksSchema = z.array(lessonBlockSchema).max(100).refine(v => new Set(v.map(b => b.key)).size === v.length, 'Block keys must be unique.');
const draftBlockSchema = z.discriminatedUnion('type', [
  z.object({ ...base, type: z.literal('TEXT'), payload: z.object({ text: z.string().max(100000) }) }),
  z.object({ ...base, type: z.literal('IMAGE'), payload: z.object({ url: z.string().max(2048), alt: z.string().max(300), caption, width: z.enum(['small', 'medium', 'full']) }) }),
  z.object({ ...base, type: z.literal('VIDEO'), payload: z.object({ url: z.string().max(2048), caption }) }),
  z.object({ ...base, type: z.literal('PDF'), payload: z.object({ url: z.string().max(2048), caption }) }),
]);
export const draftBlocksSchema = z.array(draftBlockSchema).max(100).refine(v => new Set(v.map(b => b.key)).size === v.length);
export type LessonBlock = z.infer<typeof lessonBlockSchema>;
export function readLessonBlocks(rows: { blockKey: string; type: string; payload: unknown }[], draft = false): LessonBlock[] {
  return rows.flatMap(row => {
    const parsed = (draft ? draftBlockSchema : lessonBlockSchema).safeParse({ key: row.blockKey, type: row.type, payload: row.payload });
    return parsed.success ? [parsed.data] : [];
  });
}
