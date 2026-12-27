'use client';

import { useRef, type ReactNode } from 'react';
import { Menu } from 'lucide-react';

export function MobileDisclosure({ label, children }: { label: string; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={details}
      className="relative lg:hidden"
      onClick={(event) => {
        if ((event.target as Element).closest('a') && details.current) details.current.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && details.current) {
          details.current.open = false;
          details.current.querySelector('summary')?.focus();
        }
      }}
    >
      <summary aria-label={label} className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 text-brand-navy">
        <Menu size={22} aria-hidden="true" />
      </summary>
      {children}
    </details>
  );
}
