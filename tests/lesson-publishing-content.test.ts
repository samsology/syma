import assert from 'node:assert/strict';
import test from 'node:test';
import { validateLessonPublishingContent } from '../lib/lessons/publishing-content';

const lesson = { title: 'Introduction', lessonType: 'TEXT', content: null, videoUrl: null, contentBlocks: [] };

test('published text and media can supply lesson content', () => {
  assert.deepEqual(validateLessonPublishingContent({ ...lesson, contentBlocks: [
    { blockKey: 't', type: 'TEXT', payload: { text: 'Introduction to data' } },
  ] }), []);
  assert.deepEqual(validateLessonPublishingContent({ ...lesson, contentBlocks: [
    { blockKey: 'p', type: 'PDF', payload: { url: 'https://example.com/guide.pdf', caption: '' } },
  ] }), []);
  assert.deepEqual(validateLessonPublishingContent({ ...lesson, lessonType: 'VIDEO', contentBlocks: [
    { blockKey: 'v', type: 'VIDEO', payload: { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', caption: '' } },
  ] }), []);
});

test('empty and incomplete blocks do not satisfy publishing', () => {
  assert.ok(validateLessonPublishingContent(lesson).length);
  assert.ok(validateLessonPublishingContent({ ...lesson, contentBlocks: [
    { blockKey: 't', type: 'TEXT', payload: { text: '   ' } },
  ] }).length);
  assert.ok(validateLessonPublishingContent({ ...lesson, contentBlocks: [
    { blockKey: 'p', type: 'PDF', payload: { url: '', caption: '' } },
  ] }).length);
});

test('legacy content remains supported and pending text still blocks publishing', () => {
  assert.deepEqual(validateLessonPublishingContent({ ...lesson, content: 'Legacy lesson' }), []);
  assert.ok(validateLessonPublishingContent({ ...lesson, contentBlocks: [
    { blockKey: 't', type: 'TEXT', payload: { text: '[Instructional content pending]' } },
  ] }).length);
  assert.ok(validateLessonPublishingContent({ ...lesson, lessonType: 'ASSIGNMENT', contentBlocks: [
    { blockKey: 'p', type: 'PDF', payload: { url: 'https://example.com/guide.pdf', caption: '' } },
  ] }).length);
});
