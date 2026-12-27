import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, GraduationCap } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { formatCoursePrice } from '@/lib/courses/catalog';
import type { getPublishedCourseCards } from '@/lib/courses/public-catalog';

type CourseCard = Awaited<ReturnType<typeof getPublishedCourseCards>>[number];

export default function ProgramsPageContent({
  publishedCourses,
  enrolledCourseIds = [],
}: {
  publishedCourses: CourseCard[] | null;
  enrolledCourseIds?: string[];
}) {
  const enrolled = new Set(enrolledCourseIds);
  return (
    <div>
      <section className="hero-surface section-space">
        <Container>
          <p className="text-sm font-bold uppercase tracking-wider text-sky-200">Syma Tech Learning</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Explore programmes</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">Compare learning outcomes, duration and fees to find your next programme.</p>
        </Container>
      </section>
      <section className="section-space bg-slate-50">
        <Container>
          {publishedCourses?.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {publishedCourses.map((course) => (
                <article key={course.id} className="surface-card flex flex-col p-6">
                  <span className="icon-tile"><BookOpen size={21} /></span>
                  <h2 className="mt-4 text-xl font-bold text-slate-950">{course.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.shortDescription}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1"><Clock size={16} /> {course.duration}</span>
                    <span className="inline-flex items-center gap-1"><GraduationCap size={16} /> {course.level}</span>
                  </div>
                  {course.benefits.length > 0 && (
                    <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600">
                      {course.benefits.slice(0, 3).map((benefit) => <li key={benefit}>{benefit}</li>)}
                    </ul>
                  )}
                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                      <strong>{formatCoursePrice(course.priceMinor, course.currency, { showDecimals: false })}</strong>
                      <Link className="text-link" href={'/programs/' + course.slug}>Details <ArrowRight size={16} /></Link>
                    </div>
                    {enrolled.has(course.id) && <Link className="text-link mt-3" href={'/student/courses/' + course.id}>Continue learning <ArrowRight size={16} /></Link>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="surface-card p-6">
              <h2 className="text-lg font-bold">{publishedCourses === null ? 'Programme information is temporarily unavailable' : 'No programmes currently published'}</h2>
              <p className="mt-2 text-slate-600">Please check back or contact our team.</p>
              <Link href="/contact" className="text-link mt-3">Contact us <ArrowRight size={16} /></Link>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
