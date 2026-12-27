import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, GraduationCap } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { getPublishedCourseCards } from '@/lib/courses/public-catalog';
import { formatCoursePrice } from '@/lib/courses/catalog';

export async function AcademySection() {
  const courses = await getPublishedCourseCards().catch(() => null);

  return (
    <section className="section-space bg-slate-50" id="programmes">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="section-kicker">Cohort 2027</p>
            <h2 className="section-title">Explore programmes</h2>
            <p className="mt-3 text-slate-600">Compare fees, duration and learning outcomes before you enrol.</p>
          </div>
          <Link href="/programs" className="text-link">View all programmes <ArrowRight size={18} /></Link>
        </div>
        {courses?.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <article key={course.id} className="surface-card flex flex-col p-6">
                <div className="mb-4 flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-600">
                  <span className="icon-tile"><BookOpen size={20} /></span>
                  <span className="inline-flex items-center gap-1"><GraduationCap size={16} /> {course.level}</span>
                  <span className="inline-flex items-center gap-1"><Clock size={16} /> {course.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-950">{course.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.shortDescription}</p>
                {course.benefits.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600">
                    {course.benefits.slice(0, 2).map((benefit) => <li key={benefit}>{benefit}</li>)}
                  </ul>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 mt-5">
                  <strong className="text-slate-950">{formatCoursePrice(course.priceMinor, course.currency, { showDecimals: false })}</strong>
                  <Link href={'/programs/' + course.slug} className="text-link">Details <ArrowRight size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="surface-card p-6 text-slate-600">
            {courses === null ? 'Programme information is temporarily unavailable. Please try again later.' : 'No programmes are currently published.'}
            <Link className="text-link mt-3" href="/contact">Contact us <ArrowRight size={16} /></Link>
          </div>
        )}
      </Container>
    </section>
  );
}
