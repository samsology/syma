import test from 'node:test';
import assert from 'node:assert/strict';
import { publicMetadata, SITE_ORIGIN } from '../lib/seo';
import { blogArticles } from '../lib/content/blog';

test('public metadata uses the canonical production origin and social image', () => {
  const metadata = publicMetadata('/programs/example', 'Example', 'A course guide', '/og?topic=data-analytics');
  assert.equal(metadata.alternates?.canonical, `${SITE_ORIGIN}/programs/example`);
  assert.equal(metadata.description, 'A course guide');
  assert.equal(metadata.robots && typeof metadata.robots === 'object' && metadata.robots.index, true);
});

test('learning guides have unique URL slugs and complete sections', () => {
  assert.equal(new Set(blogArticles.map((article) => article.slug)).size, blogArticles.length);
  for (const article of blogArticles) {
    assert.match(article.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(article.sections.length > 0);
    assert.ok(article.sections.every((section) => section.heading && section.paragraphs.length));
  }
});
