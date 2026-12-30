import assert from 'node:assert/strict';
import test from 'node:test';
import type { Prisma } from '@prisma/client';
import { persistLessonBlocks } from '../../lib/lessons/persist-blocks';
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
    lesson: { update: async ({ data }: { data: typeof lesson }) => { lesson = { ...lesson, ...data }; } }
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
