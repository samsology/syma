'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { springDrawer } from '@/lib/motion';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/programs', label: 'Programs' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/insights', label: 'Insights' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  // Handle escape key to close mobile drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white text-slate-900"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cerulean focus-visible:ring-offset-2"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/logo/logo.png"
            alt="Syma Tech Solutions"
            width={64}
            height={48}
            priority
            className="h-10 w-[3.35rem] shrink-0 object-contain sm:h-11 sm:w-[3.7rem]"
          />
          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand-navy sm:text-[10px]">
            Intelligence
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cerulean',
                  isActive
                    ? 'bg-brand-cerulean/10 text-brand-navy font-bold'
                    : 'text-slate-600 hover:text-brand-navy hover:bg-slate-50'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/student/login"
            className={cn(
              'rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cerulean',
              'text-slate-600 hover:text-brand-navy hover:bg-slate-50'
            )}
          >
            Student Login
          </Link>
          <Link href="/consultation" className="inline-flex min-h-11 items-center rounded-full bg-brand-cerulean px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cerulean focus-visible:ring-offset-2">
            Discuss a Project
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          ref={toggleRef}
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cerulean',
            'text-slate-800 hover:bg-slate-50'
          )}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={springDrawer}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-3 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(`${link.href}/`));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex min-h-12 items-center rounded-lg px-4 py-3 text-base font-semibold transition-colors',
                      isActive
                        ? 'bg-brand-cerulean/10 text-brand-navy font-bold'
                        : 'text-slate-800 hover:bg-slate-50'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-5">
                <Link
                  href="/student/login"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex h-12 items-center justify-center rounded-lg text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Student Portal Login
                </Link>
                <Link
                  href="/consultation"
                  onClick={() => setIsOpen(false)}
                  className="w-full"
                >
                  <span className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-brand-cerulean px-6 text-base font-semibold text-white transition-colors hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cerulean focus-visible:ring-offset-2">
                    Discuss a Project
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
