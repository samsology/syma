import assert from 'node:assert/strict';
import test from 'node:test';
import { blockReferencesResource, replaceBlockResourceUrl } from '../../lib/lessons/resource-block-references';

test('resource references are detected and replacement preserves block metadata', () => {
  const block = { type: 'IMAGE', payload: { url: 'r2://old', alt: 'Chart', caption: 'Before', width: 'full' } };
  assert.equal(blockReferencesResource(block, 'r2://old'), true);
  assert.deepEqual(replaceBlockResourceUrl(block, 'r2://old', 'r2://new'), {
    url: 'r2://new', alt: 'Chart', caption: 'Before', width: 'full',
  });
  assert.equal(blockReferencesResource(block, 'r2://new'), false);
});

test('text and unrelated media blocks are not changed', () => {
  const block = { type: 'TEXT', payload: { text: 'Lesson' } };
  assert.equal(blockReferencesResource(block, 'r2://old'), false);
  assert.deepEqual(replaceBlockResourceUrl(block, 'r2://old', 'r2://new'), block.payload);
});
