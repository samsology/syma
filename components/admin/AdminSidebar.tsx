import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, ClipboardList, CreditCard, FolderOpen, LayoutDashboard, LogOut, Receipt, Settings, Users, FileText } from 'lucide-react';
import { logoutAdminAction } from '@/app/admin/actions';
import { AdminNavLink } from './AdminNavLink';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/courses', label: 'Courses', icon: BookOpen },
  { href: '/admin/assignments', label: 'Assignments', icon: FileText },
  { href: '/admin/students', label: 'Students', icon: Users },
  { href: '/admin/enrollments', label: 'Enrollments', icon: ClipboardList },
  { href: '/admin/orders', label: 'Orders', icon: Receipt },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/resources', label: 'Resources', icon: FolderOpen },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

type AdminSidebarProps = {
  onNavigate?: () => void;
};

export function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  return (
    <aside className="flex h-full w-72 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <Link href="/admin/dashboard" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <Image
              src="/logo/logo.png"
              alt="Syma Tech Logo"
              width={36}
              height={36}
              className="h-[10.4px] w-[10.4px] object-contain"
            />
          </div>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-slate-900 font-heading">Syma Tech</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-primary">Admin CMS</p>
          </div>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-5" aria-label="Admin navigation">
        {navItems.map((item) => (
          <AdminNavLink key={item.href} {...item} onNavigate={onNavigate} />
        ))}
      </nav>
      <form action={logoutAdminAction} className="border-t border-slate-200 p-4">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-error transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-error/30"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </form>
    </aside>
  );
}
