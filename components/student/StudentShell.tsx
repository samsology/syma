import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, FolderOpen, MessageSquareText, LayoutDashboard, LogOut, Receipt, Shield, User } from 'lucide-react';
import { MobileDisclosure } from '@/components/ui/MobileDisclosure';
import { logoutStudentAction } from '@/app/student/actions';
import type { StudentSessionUser } from '@/lib/auth/student-session';

const links = [
  { href: '/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/programs', label: 'Programmes', icon: BookOpen },
  { href: '/student/resources', label: 'Resources', icon: FolderOpen },
  { href: '/student/feedback', label: 'Feedback', icon: MessageSquareText },
  { href: '/student/orders', label: 'Orders', icon: Receipt },
  { href: '/student/profile', label: 'Profile', icon: User },
  { href: '/student/profile/security', label: 'Account settings', icon: Shield },
];

export function StudentShell({ student, children }: { student: StudentSessionUser; children: React.ReactNode }) {
  const navigation = (
    <>
      {links.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-brand-navy">
          <Icon size={17} aria-hidden="true" /> {label}
        </Link>
      ))}
      <form action={logoutStudentAction}>
        <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100">
          <LogOut size={17} aria-hidden="true" /> Sign out
        </button>
      </form>
    </>
  );
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white print:hidden">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/student" className="flex items-center gap-3">
            <Image src="/logo/logo.png" alt="" width={36} height={36} className="h-[14.4px] w-[14.4px] rounded-lg object-contain" />
            <span><span className="block text-sm font-extrabold text-slate-950">Syma Tech</span><span className="block text-xs font-semibold text-brand-navy">Student portal</span></span>
          </Link>
          <nav aria-label="Student navigation" className="hidden items-center gap-1 lg:flex">{navigation}</nav>
          <MobileDisclosure label="Student navigation menu">
            <nav aria-label="Mobile student navigation" className="surface-card absolute right-0 top-full mt-2 flex w-56 flex-col p-2">{navigation}</nav>
          </MobileDisclosure>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <p className="mb-4 text-sm text-slate-600 print:hidden">Signed in as <span className="font-semibold text-slate-900">{student.firstName} {student.lastName}</span></p>
        {children}
      </div>
    </div>
  );
}

