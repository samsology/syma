'use server';

import { redirect } from 'next/navigation';
import { requireEnrollment, requireStudent } from '@/lib/auth/student-authorization';
import { db } from '@/lib/db';
import { getCertificateEligibility } from '@/lib/student-course/certificate-data';

export async function claimCertificateAction(formData: FormData) {
  const courseId = String(formData.get('courseId') || '');
  const student = await requireStudent();
  const enrollment = await requireEnrollment(student.id, courseId);
  if (!enrollment.completedAt || enrollment.status !== 'COMPLETED') {
    const eligibility = await getCertificateEligibility(student.id, enrollment.course);
    if (!eligibility.eligible) redirect(`/student/courses/${enrollment.courseId}/certificate`);
    await db.enrollment.updateMany({
      where: { id: enrollment.id, studentId: student.id, status: enrollment.status, completedAt: enrollment.completedAt },
      data: { status: 'COMPLETED', completedAt: enrollment.completedAt ?? new Date() },
    });
  }
  redirect(`/student/courses/${enrollment.courseId}/certificate`);
}
