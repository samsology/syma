import Link from 'next/link';
import Image from 'next/image';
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
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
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
        <h1 className="text-2xl font-extrabold text-slate-950 font-heading">Create student account</h1>
        <p className="mt-1 text-sm text-slate-600 font-sans">Join Syma Tech and start learning from your enrolled courses.</p>
        <div className="mt-6">
          <StudentRegisterForm courseId={params.courseId} />
        </div>
      </section>
    </main>
  );
}
