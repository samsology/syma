import { z } from 'zod';
import { parseYouTubeId } from '@/lib/resources/embed';

const webUrl = z.string().trim().max(2048).url().refine(v => /^https?:\/\//i.test(v), 'Use a web URL.');
const assetUrl = z.string().trim().max(2048).refine(v => /^r2:\/\//i.test(v) || webUrl.safeParse(v).success, 'Provide an uploaded file or web URL.');
const caption = z.string().max(500);

const DIRECT_VIDEO_HOSTS = new Set(['symatechs.com', 'www.symatechs.com']);
const VIDEO_EXTENSIONS = /\.(mp4|webm|ogg|m4v)$/i;

export function isSupportedLessonVideoUrl(raw: string): boolean {
  const value = raw.trim();
  if (/^r2:\/\//i.test(value)) {
    const key = value.slice(5);
    return /^courses\/[a-zA-Z0-9_-]+\/lessons\/[a-zA-Z0-9_-]+\/video\/[a-zA-Z0-9_.-]+$/i.test(key) &&
      !key.split('/').some(part => part === '.' || part === '..') && VIDEO_EXTENSIONS.test(key);
  }

  let url: URL;
  try { url = new URL(value); } catch { return false; }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return false;
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') ||
      /^\d+(?:\.\d+){3}$/.test(host) || host.includes(':')) return false;

  const youtube = parseYouTubeId(value);
  if (youtube?.videoId && ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(host)) return true;
  return DIRECT_VIDEO_HOSTS.has(host) && VIDEO_EXTENSIONS.test(url.pathname);
}

const videoUrl = z.string().trim().max(2048).refine(isSupportedLessonVideoUrl,
  'Use a valid HTTPS YouTube URL, a direct video hosted on symatechs.com, or an uploaded lesson video.');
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
