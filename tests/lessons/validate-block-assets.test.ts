import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePublishedBlockAssets } from '../../lib/lessons/validate-block-assets';
import type { LessonBlock } from '../../lib/lessons/content-blocks';

const image: LessonBlock = { key: 'image', type: 'IMAGE', payload: { url: 'r2://courses/c1/lessons/l1/file/image.webp', alt: 'Chart', caption: '', width: 'medium' } };
const pdf: LessonBlock = { key: 'pdf', type: 'PDF', payload: { url: 'r2://courses/c1/lessons/l1/document/guide.pdf', caption: '' } };

test('published R2 image and PDF blocks require lesson-scoped objects of the right media type', async () => {
  const metadata = new Map([
    [image.payload.url.slice(5), { size: 20, contentType: 'image/webp' }],
    [pdf.payload.url.slice(5), { size: 40, contentType: 'application/pdf' }],
  ]);
  const error = await validatePublishedBlockAssets([image, pdf], 'c1', 'l1', async () => null, async key => metadata.get(key) || null);
  assert.equal(error, null);
});

test('inactive existing resources are rejected while block-managed drafts may publish intentionally', async () => {
  const inactive = { isActive: false, description: null };
  const selectedError = await validatePublishedBlockAssets([pdf], 'c1', 'l1', async () => inactive, async () => ({ size: 40, contentType: 'application/pdf' }));
  assert.match(selectedError || '', /inactive/);
  const draftAssetError = await validatePublishedBlockAssets([pdf], 'c1', 'l1', async () => ({ isActive: false, description: 'Lesson content block asset' }), async () => ({ size: 40, contentType: 'application/pdf' }));
  assert.equal(draftAssetError, null);
});

test('missing, wrong-type and cross-lesson R2 objects are rejected', async () => {
  const missing = await validatePublishedBlockAssets([pdf], 'c1', 'l1', async () => null, async () => null);
  assert.match(missing || '', /missing from storage/);
  const wrongType = await validatePublishedBlockAssets([pdf], 'c1', 'l1', async () => null, async () => ({ size: 40, contentType: 'image/png' }));
  assert.match(wrongType || '', /does not match/);
  const crossLesson: LessonBlock = { ...image, payload: { ...image.payload, url: 'r2://courses/c2/lessons/l2/file/image.webp' } };
  const scopeError = await validatePublishedBlockAssets([crossLesson], 'c1', 'l1', async () => null, async () => ({ size: 20, contentType: 'image/webp' }));
  assert.match(scopeError || '', /does not belong/);
});
