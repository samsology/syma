import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Container } from '@/components/ui/Container';
import EnrollmentForm from '@/components/forms/EnrollmentForm';

export const metadata: Metadata = {
  title: 'Programme applications',
  description: 'Contact Syma Tech about a programme application or continue to student enrolment.',
  alternates: { canonical: '/enroll' },
};

export default function EnrollPage() {
  return (
    <div className="section-space min-h-screen bg-slate-50">
      <Container>
        <div className="mx-auto mb-8 max-w-3xl">
          <p className="section-kicker">Admissions</p>
          <h1 className="section-title">Programme application</h1>
          <p className="mt-3 text-slate-600">Send an application to the admissions team, or choose a published programme to enrol through your student account.</p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="surface-card p-6">
            <h2 className="text-xl font-bold text-slate-950">Ready to enrol?</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">View a programme to compare its current fee and duration. Select Continue to enrolment to sign in or create an account.</p>
            <a href="https://symatechs.com/programs" className="text-link mt-4">Programme information →</a>
          </aside>
          <Suspense fallback={<p className="surface-card p-6">Loading application form…</p>}>
            <EnrollmentForm />
          </Suspense>
        </div>
      </Container>
    </div>
  );
}
