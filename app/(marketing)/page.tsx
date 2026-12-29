import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroSection } from '@/components/sections/home/HeroSection';
import { AcademySection } from '@/components/sections/home/AcademySection';
import { StudentFaqSection } from '@/components/sections/home/StudentFaqSection';
import { Container } from '@/components/ui/Container';
import { publicMetadata } from '@/lib/seo';

// Course prices and durations come from the current published catalogue.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = publicMetadata('/', 'Data Analytics & Data Science Training in Nigeria', 'Explore practical online data analytics, data science and healthcare analytics programmes for Nigerian graduates and professionals.');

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
      <section className="section-space bg-white">
        <Container>
          <p className="section-kicker">Learning experience</p>
          <h2 className="section-title">Why learn with Syma Tech?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ['Structured learning', 'Follow lessons and assessments in your course dashboard.'],
              ['Practical work', 'Apply concepts through course exercises and assignment submissions.'],
              ['Instructor feedback', 'Review comments on submitted assignments as you progress.'],
            ].map(([title, description]) => <article key={title} className="surface-card p-5"><h3 className="font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm text-slate-600">{description}</p></article>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-5"><Link href="/nigeria" className="text-link">Learning in Nigeria →</Link><Link href="/blog" className="text-link">Read learning guides →</Link></div>
        </Container>
      </section>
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

