'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu } from 'lucide-react';

const primaryLinks = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'Programmes' },
  { href: '/blog', label: 'Learning guides' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
const moreLinks = [
  { href: '/solutions', label: 'Solutions' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/insights', label: 'Insights' },
  { href: '/nigeria', label: 'Learning in Nigeria' },
  { href: '/faq', label: 'FAQs' },
];

export default function Navbar() {
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const moreMenu = useRef<HTMLDetailsElement>(null);
  const closeMenus = () => {
    if (mobileMenu.current) mobileMenu.current.open = false;
    if (moreMenu.current) moreMenu.current.open = false;
  };
  const navLink = (link: { href: string; label: string }) => {
    const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href + '/'));
    return (
      <Link key={link.href} href={link.href} onClick={closeMenus} aria-current={active ? 'page' : undefined}
        className={'rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ' + (active ? 'bg-sky-50 text-brand-navy' : 'text-slate-700 hover:bg-slate-50 hover:text-brand-navy')}>
        {link.label}
      </Link>
    );
  };
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeMenus} className="shrink-0">
          <Image src="/logo/logoo.png" alt="Syma Tech Solutions home" width={180} height={36} priority className="h-[12.8px] w-auto object-contain" />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1 lg:flex">
          {primaryLinks.map(navLink)}
          <details ref={moreMenu} className="relative" onKeyDown={(e) => { if (e.key === 'Escape') closeMenus(); }}>
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              More <ChevronDown size={15} />
            </summary>
            <div className="surface-card absolute left-0 top-full mt-2 flex min-w-40 flex-col p-2">{moreLinks.map(navLink)}</div>
          </details>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/student/login" className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Student login</Link>
          <Link href="/programs" className="rounded-xl bg-brand-navy px-4 py-3 text-sm font-bold text-white hover:bg-marketing-dark-bg">Explore programmes</Link>
        </div>
        <details ref={mobileMenu} className="relative lg:hidden" onKeyDown={(e) => { if (e.key === 'Escape') closeMenus(); }}>
          <summary aria-label="Navigation menu" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 text-brand-navy"><Menu size={22} /></summary>
          <nav aria-label="Mobile navigation" className="surface-card absolute right-0 top-full mt-2 flex w-56 flex-col p-2">
            {[...primaryLinks, ...moreLinks, { href: '/student/login', label: 'Student login' }].map(navLink)}
          </nav>
        </details>
      </div>
    </header>
  );
}

