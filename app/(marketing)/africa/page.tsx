import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { publicMetadata } from '@/lib/seo';

export const metadata = publicMetadata('/africa', 'Data Learning Across Africa', 'Explore how to compare online data programmes, plan study time and confirm enrolment options with Syma Tech.');

export default function AfricaPage() {
  return <section className="section-space bg-slate-50"><Container>
    <p className="section-kicker">Learning across Africa</p><h1 className="section-title">Plan your online data learning</h1>
    <div className="mt-5 max-w-3xl space-y-5 text-slate-700">
      <p className="text-lg">Compare programme content and learning requirements before choosing a course. If you are studying outside Nigeria, confirm availability and payment options with our team before enrolling.</p>
      <h2 className="text-2xl font-bold text-slate-950">Before you enrol</h2>
      <ul className="list-disc space-y-2 pl-6"><li>Check the programme level, duration and published fee.</li><li>Plan access to a laptop and a reliable internet connection for practical work.</li><li>Ask which currencies and payment methods are available in your country.</li></ul>
      <h2 className="text-2xl font-bold text-slate-950">Explore your options</h2>
      <div className="flex flex-wrap gap-5"><Link href="/programs" className="text-link">Compare programmes →</Link><Link href="/contact" className="text-link">Ask about availability →</Link><Link href="/nigeria" className="text-link">Learning in Nigeria →</Link></div>
    </div>
  </Container></section>;
}
