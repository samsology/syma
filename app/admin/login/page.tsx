import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { getCurrentAdmin } from '@/lib/auth/session';
import { LoginForm } from './LoginForm';

export const metadata = {
  title: 'Admin Login',
};

export default async function AdminLoginPage() {
  const admin = await getCurrentAdmin();

  if (admin) {
    redirect('/admin/dashboard');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-light px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <Link href="/" className="inline-block transition-opacity hover:opacity-90">
            <Image
              src="/logo/logoo.png"
              alt="Syma Tech Solutions"
              width={180}
              height={36}
              priority
              className="h-[12.8px] w-auto object-contain"
            />
          </Link>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-950 font-heading sm:text-3xl">Admin Login</h1>
          <p className="mt-1.5 text-sm text-slate-500 font-sans">Sign in to manage the Syma Tech admin workspace.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
