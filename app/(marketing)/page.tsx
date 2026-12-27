import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroSection } from '@/components/sections/home/HeroSection';
import { AcademySection } from '@/components/sections/home/AcademySection';
import { StudentFaqSection } from '@/components/sections/home/StudentFaqSection';
import { Container } from '@/components/ui/Container';

// Course prices and durations come from the current published catalogue.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Syma Tech | Practical Data Learning in Nigeria' },
  description: 'Explore Syma Tech data programmes, compare course fees and duration, and learn through practical lessons and assessments.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Syma Tech | Practical Data Learning',
    description: 'Explore practical data programmes and discover your next learning step.',
    url: '/',
  },
};

const steps = [
  ['Choose a programme', 'Compare the course information and learning outcomes.'],
  ['Create your account', 'Register and follow the email instructions.'],
  ['Complete enrolment', 'Review the enrolment steps for your chosen course.'],
  ['Start learning', 'Open your dashboard to find lessons and assessments.'],
];

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <AcademySection />
      <section id="how-it-works" className="section-space scroll-mt-24 bg-white">
        <Container>
          <p className="section-kicker">Getting started</p>
          <h2 className="section-title">How learning works</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, description], index) => (
              <li key={title} className="surface-card p-5">
                <span className="icon-tile font-bold">{index + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <StudentFaqSection />
      <section className="section-space hero-surface">
        <Container className="flex flex-wrap items-center justify-between gap-5">
          <div><h2 className="text-2xl font-bold text-white">Ready to explore?</h2><p className="mt-2 text-slate-200">Find a programme or talk to our team about business solutions.</p></div>
          <div className="flex flex-wrap gap-3"><Link className="primary-action" href="/programs">Explore programmes</Link><Link className="secondary-action" href="/solutions">Business solutions</Link></div>
        </Container>
      </section>
    </div>
  );
}
