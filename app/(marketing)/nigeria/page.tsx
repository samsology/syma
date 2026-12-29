import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { getPublishedCourseCards } from '@/lib/courses/public-catalog';
import { formatCoursePrice } from '@/lib/courses/catalog';
import { publicMetadata } from '@/lib/seo';

export const metadata = publicMetadata('/nigeria', 'Online Data Training in Nigeria', 'Compare Syma Tech online data programmes, fees in naira and enrolment steps for Nigerian learners.');
export const dynamic = 'force-dynamic';

export default async function NigeriaPage() {
  const courses = await getPublishedCourseCards().catch(() => null);
  return <section className="section-space bg-slate-50"><Container>
    <p className="section-kicker">Online learning in Nigeria</p>
    <h1 className="section-title">Practical data training for Nigerian learners</h1>
    <p className="mt-4 max-w-3xl text-lg text-slate-600">Compare published Syma Tech programmes by level, duration and fee. Study online through your student dashboard and work through lessons and assessments.</p>
    <h2 className="mt-10 text-2xl font-bold text-slate-950">Compare programmes</h2>
    {courses?.length ? <div className="mt-5 grid gap-4 md:grid-cols-2">{courses.map((course) => <article key={course.id} className="surface-card p-5">
      <p className="text-sm font-semibold text-brand-navy">{course.level} · {course.duration}</p>
      <h3 className="mt-2 text-xl font-bold">{course.title}</h3><p className="mt-2 text-sm text-slate-600">{course.shortDescription}</p>
      <p className="mt-3 font-bold">{formatCoursePrice(course.priceMinor, course.currency, { showDecimals: false })}</p>
      <Link className="text-link mt-3" href={`/programs/${course.slug}`}>View programme →</Link>
    </article>)}</div> : <p className="mt-4 text-slate-600">Programme information is currently unavailable. Please <Link href="/contact" className="underline">contact our team</Link>.</p>}
    <div className="mt-10 max-w-3xl space-y-3"><h2 className="text-2xl font-bold">How to enrol from Nigeria</h2>
      <ol className="list-decimal space-y-2 pl-5 text-slate-700"><li>Review the programme details and current fee.</li><li>Create an account or sign in, then follow the enrolment steps.</li><li>For a paid course, continue to Paystack and review the amount and currency at checkout.</li><li>After confirmation, open your student dashboard to begin.</li></ol>
      <Link href="/contact" className="text-link">Ask our team for help →</Link>
    </div>
  </Container></section>;
}
