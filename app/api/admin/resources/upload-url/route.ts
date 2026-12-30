import { NextResponse } from 'next/server';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { requireAdmin } from '@/lib/auth/authorization';
import { db } from '@/lib/db';
import { sanitizeR2PathSegment } from '@/lib/resources/r2-upload-key';
import { getR2Client, getR2BucketName } from '@/lib/storage/r2Client';
import { validateResourceUpload } from '@/lib/resources/upload-validation';

function sanitizeFilename(fileName: string): string {
  const nameWithoutPath = fileName.split(/[/\\]/).pop() || 'file';
  return nameWithoutPath.replace(/[^a-zA-Z0-9_.-]/g, '_');
}

export async function POST(request: Request) {
  try {
    await requireAdmin();

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'Invalid JSON request body.' }, { status: 400 });
    }

    const { courseId, lessonId, weekId, fileName, fileSize, mimeType, resourceType } = body;

    if (!courseId || typeof courseId !== 'string') {
      return NextResponse.json({ success: false, error: 'courseId is required.' }, { status: 400 });
    }

    if ((!lessonId || typeof lessonId !== 'string') && (!weekId || typeof weekId !== 'string')) {
      return NextResponse.json({ success: false, error: 'lessonId or weekId is required.' }, { status: 400 });
    }

    // Bind the key to an existing course; requiring a persisted lesson/week here blocks draft pre-saves.
    const course = await db.course.findUnique({ where: { id: courseId }, select: { id: true } });
    if (!course) {
      return NextResponse.json({ success: false, error: 'Course not found.' }, { status: 404 });
    }

    if (!fileName || typeof fileName !== 'string') {
      return NextResponse.json({ success: false, error: 'fileName is required.' }, { status: 400 });
    }

    const safeFilename = sanitizeFilename(fileName);
    const validation = validateResourceUpload({ fileName: safeFilename, fileSize, mimeType, resourceType });
    if (validation.error) return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
    const fileExt = validation.extension!;
    const category = validation.category!;

    // Sanitize course and lesson/week IDs for the key path
    const safeCourseId = sanitizeR2PathSegment(courseId);
    const uniqueId = crypto.randomUUID();
    const folderType = category;
    let storageKey: string;
    if (weekId) {
      const safeWeekId = sanitizeR2PathSegment(weekId);
      storageKey = `courses/${safeCourseId}/weeks/${safeWeekId}/assignment/datasets/${uniqueId}-${safeFilename}`;
    } else {
      const safeLessonId = sanitizeR2PathSegment(lessonId!);
      storageKey = `courses/${safeCourseId}/lessons/${safeLessonId}/${folderType}/${uniqueId}-${safeFilename}`;
    }

    const client = getR2Client();
    const bucket = getR2BucketName();

    // Default MIME type mapping if not provided or generic
    let resolvedMimeType = validation.mimeType || ((mimeType && mimeType !== 'application/octet-stream') ? mimeType : '');
    if (!resolvedMimeType) {
      if (fileExt === 'mp4') resolvedMimeType = 'video/mp4';
      else if (fileExt === 'webm') resolvedMimeType = 'video/webm';
      else if (fileExt === 'ogg') resolvedMimeType = 'video/ogg';
      else if (fileExt === 'mov') resolvedMimeType = 'video/quicktime';
      else if (fileExt === 'pdf') resolvedMimeType = 'application/pdf';
      else if (fileExt === 'pptx') resolvedMimeType = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
      else if (fileExt === 'ppt') resolvedMimeType = 'application/vnd.ms-powerpoint';
      else if (fileExt === 'png') resolvedMimeType = 'image/png';
      else if (fileExt === 'jpg' || fileExt === 'jpeg') resolvedMimeType = 'image/jpeg';
      else if (fileExt === 'webp') resolvedMimeType = 'image/webp';
      else if (fileExt === 'csv') resolvedMimeType = 'text/csv';
      else if (fileExt === 'json') resolvedMimeType = 'application/json';
      else resolvedMimeType = 'application/octet-stream';
    }

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: storageKey,
      ContentType: resolvedMimeType,
    });

    const expiresInSeconds = 900; // 15 minutes
    const uploadUrl = await getSignedUrl(client, command, { expiresIn: expiresInSeconds });

    return NextResponse.json({
      success: true,
      data: {
        uploadUrl,
        storageKey,
        key: storageKey,
        expiresInSeconds,
        method: 'PUT',
        headers: {
          'Content-Type': resolvedMimeType,
        },
      },
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Error generating R2 upload URL:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to generate upload URL.' },
      { status: 500 }
    );
  }
}
