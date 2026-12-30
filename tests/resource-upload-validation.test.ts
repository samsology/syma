import assert from 'node:assert/strict';
import test from 'node:test';
import { validateResourceUpload } from '../lib/resources/upload-validation';

test('JPEG, PNG, WebP and optimized WebP image uploads keep extension and MIME aligned', () => {
  for (const [fileName, mimeType] of [
    ['photo.jpg', 'image/jpeg'], ['photo.jpeg', 'image/jpeg'], ['photo.png', 'image/png'], ['optimized.webp', 'image/webp'],
  ]) {
    const result = validateResourceUpload({ fileName, fileSize: 1024, mimeType, resourceType: 'FILE' });
    assert.equal(result.error, undefined, fileName);
    assert.equal(result.mimeType, mimeType);
  }
});

test('unsupported extensions and mismatched image MIME types are rejected', () => {
  assert.match(validateResourceUpload({ fileName: 'payload.svg', fileSize: 100, mimeType: 'image/svg+xml', resourceType: 'FILE' }).error || '', /Invalid file extension/);
  assert.match(validateResourceUpload({ fileName: 'photo.webp', fileSize: 100, mimeType: 'image/png', resourceType: 'FILE' }).error || '', /must use/);
  assert.match(validateResourceUpload({ fileName: 'lecture.mp4', fileSize: 100, mimeType: 'image/jpeg', resourceType: 'VIDEO' }).error || '', /Content type/);
});

test('image extension can supply canonical MIME when browser reports a generic type', () => {
  assert.equal(validateResourceUpload({ fileName: 'photo.webp', fileSize: 100, mimeType: 'application/octet-stream', resourceType: 'FILE' }).mimeType, 'image/webp');
});
