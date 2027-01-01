'use client';

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const mobileQuery = '(max-width: 767px)';
function subscribe(callback: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}
function isMobile() { return window.matchMedia(mobileQuery).matches; }
function serverSnapshot() { return false; }

export function MobileReadingFrame({ title, onClose, children }: {
  title: string; onClose: () => void; children: ReactNode;
}) {
  const mobile = useSyncExternalStore(subscribe, isMobile, serverSnapshot);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mobile) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [mobile]);

  if (!mobile) return <>{children}</>;
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`Reading ${title}`}
      onKeyDown={event => {
        if (event.key === 'Escape') { event.stopPropagation(); onClose(); }
        if (event.key === 'Tab') {
          const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          )).filter(element => element.getClientRects().length > 0);
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        }
      }}
      className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col bg-slate-950 text-white">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/15 bg-slate-900 px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
        <span className="min-w-0 truncate text-sm font-semibold">{title}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close reading mode"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 focus-visible:ring-2 focus-visible:ring-white">
          <X className="h-5 w-5" />
        </button>
      </header>
      <main className="flex min-h-0 flex-1 flex-col overflow-auto pb-[env(safe-area-inset-bottom)]">{children}</main>
    </div>, document.body,
  );
}
