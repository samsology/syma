import { StudentAuthFrame } from '@/components/student/StudentAuthFrame';
import { redirect } from 'next/navigation';
import { StudentRegisterForm } from '@/components/student/StudentAuthForms';
import { getCurrentStudent } from '@/lib/auth/student-session';

type StudentRegisterPageProps = {
  searchParams: Promise<{ courseId?: string }>;
};

export default async function StudentRegisterPage({ searchParams }: StudentRegisterPageProps) {
  const [params, student] = await Promise.all([searchParams, getCurrentStudent()]);

  if (student) redirect(params.courseId ? `/student/enroll?courseId=${params.courseId}` : '/student');

  return (
    <StudentAuthFrame title="Create student account" description={params.courseId
      ? 'Your selected programme will be available after you complete the email instructions.'
      : 'Enter your details, then check your email to continue registration.'}>
      <StudentRegisterForm courseId={params.courseId} />
    </StudentAuthFrame>
  );
}
