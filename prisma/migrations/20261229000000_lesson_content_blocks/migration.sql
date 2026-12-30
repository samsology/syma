-- Additive migration. Existing lesson text, resources and progress remain unchanged.
ALTER TABLE "Lesson" ADD COLUMN "blocksDraftUpdatedAt" TIMESTAMP(3);

CREATE TABLE "LessonContentBlock" (
    "id" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "blockKey" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LessonContentBlock_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "LessonContentBlock_lessonId_version_blockKey_key" ON "LessonContentBlock"("lessonId", "version", "blockKey");
CREATE INDEX "LessonContentBlock_lessonId_version_sortOrder_idx" ON "LessonContentBlock"("lessonId", "version", "sortOrder");
ALTER TABLE "LessonContentBlock" ADD CONSTRAINT "LessonContentBlock_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
