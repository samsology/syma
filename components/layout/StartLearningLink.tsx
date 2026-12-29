'use client';

import Link from 'next/link';
import { trackPublicEvent } from '@/lib/analytics/public-events';

export function StartLearningLink() {
  return <Link href="/student/register" className="light-action" onClick={() => trackPublicEvent('begin_registration')}>Start Learning</Link>;
}
