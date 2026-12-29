'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackPublicEvent } from '@/lib/analytics/public-events';

export function PublicDiscoveryEvents() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname === '/programs') trackPublicEvent('view_programme_catalogue');
    const match = /^\/programs\/([^/]+)$/.exec(pathname);
    if (match) {
      trackPublicEvent('view_programme', match[1]);
      trackPublicEvent('view_course', match[1]);
    }
  }, [pathname]);
  return null;
}
