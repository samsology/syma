import { StudentAuthFrame } from '@/components/student/StudentAuthFrame';
import { redirect } from 'next/navigation';
import { StudentLoginForm } from '@/components/student/StudentAuthForms';
import { getCurrentStudent } from '@/lib/auth/student-session';
import { PUBLIC_STUDENT_ROUTES } from '@/lib/auth/constants';

export const dynamic = 'force-dynamic';

type StudentLoginPageProps = {
  searchParams: Promise<{ courseId?: string; passwordChanged?: string; passwordReset?: string; next?: string }>;
};

export default async function StudentLoginPage({ searchParams }: StudentLoginPageProps) {
  const [params, student] = await Promise.all([searchParams, getCurrentStudent()]);

  if (student) {
    const isPublicRoute =
      params.next &&
      PUBLIC_STUDENT_ROUTES.some((route) => params.next === route || params.next?.startsWith(`${route}/`));

    if (params.next && params.next.startsWith('/student') && !params.next.startsWith('//') && !isPublicRoute) {
      redirect(params.next);
    }
    redirect(params.courseId ? `/student/enroll?courseId=${params.courseId}` : '/student');
  }

  return (
    <StudentAuthFrame title="Student sign in" description={params.courseId
      ? 'Sign in to review enrolment for your selected programme.'
      : 'Sign in to access your courses.'}>
          <StudentLoginForm
            courseId={params.courseId}
            passwordChanged={params.passwordChanged === '1'}
            passwordReset={params.passwordReset === '1'}
            next={params.next}
          />
    </StudentAuthFrame>
  );
}
