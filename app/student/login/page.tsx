import Link from 'next/link';
import Image from 'next/image';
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
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <Link href="/" className="inline-block mb-5 transition-opacity hover:opacity-90">
          <Image
            src="/logo/logoo.png"
            alt="Syma Tech Solutions"
            width={180}
            height={36}
            priority
            className="h-8 w-auto object-contain"
          />
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-950 font-heading">Student sign in</h1>
        <p className="mt-1 text-sm text-slate-600 font-sans">Access your enrolled Syma Tech courses.</p>
        <div className="mt-6">
          <StudentLoginForm
            courseId={params.courseId}
            passwordChanged={params.passwordChanged === '1'}
            passwordReset={params.passwordReset === '1'}
            next={params.next}
          />
        </div>
      </section>
    </main>
  );
}
