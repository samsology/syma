import { readLessonBlocks } from './content-blocks';

/** Validate instructional content using published blocks and legacy fields. */
export function validateLessonPublishingContent(lesson: {
  title: string;
  lessonType: string;
  content: string | null;
  videoUrl: string | null;
  contentBlocks: Array<{ blockKey: string; type: string; payload: unknown }>;
}): string[] {
  const errors: string[] = [];
  const blocks = readLessonBlocks(lesson.contentBlocks);
  if (blocks.length !== lesson.contentBlocks.length) {
    errors.push(`Lesson "${lesson.title}" contains an incomplete published block.`);
  }
  const textBlocks = blocks.flatMap((block) => block.type === 'TEXT' ? [block.payload.text.trim()] : []);
  const hasText = Boolean(lesson.content?.trim()) || textBlocks.some(Boolean);
  const hasMedia = blocks.some((block) => block.type !== 'TEXT');
  const hasVideo = Boolean(lesson.videoUrl?.trim()) || blocks.some((block) => block.type === 'VIDEO');

  if (lesson.lessonType === 'TEXT' && !hasText && !hasMedia) {
    errors.push(`Lesson "${lesson.title}" (Text) requires instructional content.`);
  } else if (lesson.lessonType === 'VIDEO' && !hasVideo && !hasText) {
    errors.push(`Lesson "${lesson.title}" (Video) requires a video or instructional content.`);
  } else if (lesson.lessonType === 'ASSIGNMENT' && !hasText) {
    errors.push(`Lesson "${lesson.title}" (Assignment) requires written instructions.`);
  }

  const text = [lesson.content ?? '', ...textBlocks].join('\n');
  if (text.includes('[Instructional content pending]')) {
    errors.push(`Lesson "${lesson.title}" has pending instructional content that must be completed before publishing.`);
  }
  if (text.includes('STATUS: Resource pending')) {
    errors.push(`Lesson "${lesson.title}" has pending resources that must be finalized before publishing.`);
  }
  return errors;
}
