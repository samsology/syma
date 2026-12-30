import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FormattedLessonText, LessonContentBlocks } from '../../components/lessons/LessonContentBlocks';

test('formatted text renders headings, lists, quotes and tables', () => {
  const html = renderToStaticMarkup(createElement(FormattedLessonText, {
    text: '# Title\n\n**Bold** and *italic*\n\n- One\n- Two\n\n> Note\n\n| A | B |\n| --- | --- |\n| 1 | 2 |'
  }));
  for (const fragment of ['<h2', '<strong>Bold</strong>', '<em>italic</em>', '<ul', '<blockquote', '<table']) {
    assert.ok(html.includes(fragment), fragment);
  }
});

test('media is presented in order and PDF and video wait for interaction', () => {
  const html = renderToStaticMarkup(createElement(LessonContentBlocks, { blocks: [
    { key: 'a', type: 'TEXT', payload: { text: 'First' } },
    { key: 'b', type: 'IMAGE', payload: { url: 'https://example.com/image.webp', alt: 'Diagram', caption: '', width: 'medium' } },
    { key: 'c', type: 'VIDEO', payload: { url: 'https://example.com/video.mp4', caption: '' } },
    { key: 'd', type: 'PDF', payload: { url: 'https://example.com/guide.pdf', caption: '' } },
  ] }));
  assert.ok(html.indexOf('First') < html.indexOf('Diagram'));
  assert.ok(html.indexOf('Diagram') < html.indexOf('Load video'));
  assert.ok(html.includes('Open PDF'));
  assert.ok(!html.includes('<video'));
  assert.ok(!html.includes('<iframe'));
});
