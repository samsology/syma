import assert from 'node:assert/strict';
import test from 'node:test';
import { draftBlocksSchema, isSupportedLessonVideoUrl, lessonBlocksSchema, readLessonBlocks } from '../../lib/lessons/content-blocks';

const blocks = [
  { key: 'intro', type: 'TEXT', payload: { text: '# Introduction\n\n**Data**' } },
  { key: 'diagram', type: 'IMAGE', payload: { url: 'r2://courses/example/diagram.webp', alt: 'Data flow', caption: '', width: 'medium' } },
  { key: 'demo', type: 'VIDEO', payload: { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', caption: 'Demo' } },
  { key: 'reading', type: 'PDF', payload: { url: 'https://example.com/reading.pdf', caption: 'Reading' } },
];

test('mixed blocks retain their order through the database representation', () => {
  const parsed = lessonBlocksSchema.parse(blocks);
  const rows = parsed.map(b => ({ blockKey: b.key, type: b.type, payload: b.payload }));
  assert.deepEqual(readLessonBlocks(rows), parsed);
});

test('drafts can be incomplete and publication requires completed media', () => {
  const draft = [{ key: 'image', type: 'IMAGE', payload: { url: '', alt: '', caption: '', width: 'medium' } }];
  assert.equal(draftBlocksSchema.safeParse(draft).success, true);
  assert.equal(lessonBlocksSchema.safeParse(draft).success, false);
  assert.deepEqual(readLessonBlocks([{ blockKey: 'image', type: 'IMAGE', payload: draft[0].payload }], true), draft);
});

test('duplicate keys and unsupported video URLs are rejected for publication', () => {
  assert.equal(lessonBlocksSchema.safeParse([blocks[0], blocks[0]]).success, false);
  assert.equal(lessonBlocksSchema.safeParse([{ key: 'v', type: 'VIDEO', payload: { url: 'https://untrusted.example/video.mp4', caption: '' } }]).success, false);
});

test('video URLs accept secure YouTube, approved direct media, and scoped R2 uploads only', () => {
  for (const url of [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtu.be/dQw4w9WgXcQ',
    'https://symatechs.com/media/lesson.mp4',
    'r2://courses/c1/lessons/l1/video/lesson.webm',
  ]) assert.equal(isSupportedLessonVideoUrl(url), true, url);
  for (const url of [
    'http://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ',
    'https://untrusted.example/lesson.mp4',
    'https://symatechs.com/lesson.mov',
    'https://localhost/lesson.mp4',
    'https://127.0.0.1/lesson.mp4',
    'https://192.168.1.5/lesson.mp4',
    'https://vimeo.com/12345678',
    'not a url',
    'r2://courses/c1/lessons/l1/file/lesson.mp4',
    'r2://courses/c1/lessons/../video/lesson.mp4',
  ]) assert.equal(isSupportedLessonVideoUrl(url), false, url);
});

test('unknown stored blocks are skipped without dropping valid content', () => {
  const rows = [{ blockKey: 'bad', type: 'UNKNOWN', payload: {} }, { blockKey: 'intro', type: 'TEXT', payload: blocks[0].payload }];
  assert.deepEqual(readLessonBlocks(rows), [blocks[0]]);
});
