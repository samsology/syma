import assert from 'node:assert/strict';
import test from 'node:test';
import type { Prisma } from '@prisma/client';
import { LessonContentConflictError, persistLessonBlocks, persistLessonBlocksIfCurrent } from '../../lib/lessons/persist-blocks';
import type { LessonBlock } from '../../lib/lessons/content-blocks';

type Row = { lessonId: string; version: string; blockKey: string; sortOrder: number };
type Asset = { id: string; lessonId: string; fileUrl: string; description: string; isActive: boolean };

test('draft saves preserve published content; publish replaces it in order and reuses assets', async () => {
  let rows: Row[] = [];
  const assets: Asset[] = [];
  let lesson: { blocksDraftUpdatedAt?: Date | null; status?: string } = {};
  const tx = {
    lessonContentBlock: {
      deleteMany: async ({ where }: { where: { lessonId: string; version: string | { in: string[] } } }) => {
        const versions = typeof where.version === 'string' ? [where.version] : where.version.in;
        rows = rows.filter(r => r.lessonId !== where.lessonId || !versions.includes(r.version));
      },
      createMany: async ({ data }: { data: Row[] }) => { rows.push(...data); }
    },
    lessonResource: {
      findFirst: async ({ where }: { where: { lessonId: string; fileUrl: string } }) =>
        assets.find(a => a.lessonId === where.lessonId && a.fileUrl === where.fileUrl),
      create: async ({ data }: { data: Omit<Asset, 'id'> }) => { assets.push({ ...data, id: String(assets.length) }); },
      update: async ({ where, data }: { where: { id: string }; data: { isActive: boolean } }) => {
        Object.assign(assets.find(a => a.id === where.id)!, data);
      }
    },
    lesson: { update: async ({ data }: { data: typeof lesson }) => { lesson = { ...lesson, ...data }; return { updatedAt: new Date() }; } }
  } as unknown as Prisma.TransactionClient;
  const blocks: LessonBlock[] = [
    { key: 'text', type: 'TEXT', payload: { text: 'Intro' } },
    { key: 'image', type: 'IMAGE', payload: { url: 'r2://courses/example/image.webp', alt: 'Diagram', caption: '', width: 'medium' } }
  ];
  await persistLessonBlocks(tx, 'lesson', blocks, true);
  assert.equal(lesson.status, 'PUBLISHED');
  assert.equal(assets.length, 1);
  assert.equal(assets[0].isActive, true);
  await persistLessonBlocks(tx, 'lesson', [...blocks].reverse(), false);
  assert.deepEqual(rows.filter(r => r.version === 'PUBLISHED').map(r => r.blockKey), ['text', 'image']);
  assert.ok(lesson.blocksDraftUpdatedAt);
  await persistLessonBlocks(tx, 'lesson', [...blocks].reverse(), true);
  assert.deepEqual(rows.map(r => [r.blockKey, r.sortOrder]), [['image', 0], ['text', 1]]);
  assert.equal(assets.length, 1);
  assert.equal(lesson.blocksDraftUpdatedAt, null);
});

test('optimistic save rejects stale lesson versions before changing block rows', async () => {
  let blockMutationCalled = false;
  const tx = {
    lesson: { updateMany: async () => ({ count: 0 }) },
    lessonContentBlock: {
      deleteMany: async () => { blockMutationCalled = true; },
      createMany: async () => { blockMutationCalled = true; },
    },
  } as unknown as Prisma.TransactionClient;
  await assert.rejects(
    persistLessonBlocksIfCurrent(tx, 'lesson', new Date('2026-01-01T00:00:00.000Z'), [], true),
    LessonContentConflictError
  );
  assert.equal(blockMutationCalled, false);
});

test('optimistic save proceeds when the expected lesson version is current', async () => {
  let blockCount = 0;
  const tx = {
    lesson: {
      updateMany: async () => ({ count: 1 }),
      update: async () => ({ updatedAt: new Date('2026-01-02T00:00:00.000Z') }),
    },
    lessonContentBlock: {
      deleteMany: async () => undefined,
      createMany: async ({ data }: { data: unknown[] }) => { blockCount = data.length; },
    },
    lessonResource: { findFirst: async () => null, create: async () => undefined, update: async () => undefined },
  } as unknown as Prisma.TransactionClient;
  const result = await persistLessonBlocksIfCurrent(tx, 'lesson', new Date('2026-01-01T00:00:00.000Z'), [
    { key: 'intro', type: 'TEXT', payload: { text: 'Hello' } },
  ], true);
  assert.equal(result.toISOString(), '2026-01-02T00:00:00.000Z');
  assert.equal(blockCount, 1);
});
