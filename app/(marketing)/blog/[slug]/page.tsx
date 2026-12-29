import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { blogArticles } from '@/lib/content/blog';
import { publicMetadata, SITE_ORIGIN } from '@/lib/seo';
import { getPublishedCourseCards } from '@/lib/courses/public-catalog';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return blogArticles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const match = blogArticles.find((row) => row.slug === slug);
  if (!match) notFound();
  return publicMetadata(`/blog/${slug}`, match.title, match.description);
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((row) => row.slug === slug);
  if (!article) notFound();
  const courses = await getPublishedCourseCards().catch(() => []);
  const programme = courses.find((course) => course.category === article.nextProgramme);
  const structuredData = { '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.description,
    datePublished: article.publishedAt, dateModified: article.updatedAt, author: { '@type': 'Organization', name: 'Syma Tech Solutions', url: SITE_ORIGIN },
    mainEntityOfPage: `${SITE_ORIGIN}/blog/${slug}` };
  return <section className="section-space bg-white"><Container><article className="mx-auto max-w-3xl">
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600"><Link href="/blog" className="hover:underline">Learning guides</Link> / {article.category}</nav>
    <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">{article.title}</h1>
    <p className="mt-4 text-lg text-slate-600">{article.description}</p>
    <p className="mt-3 text-sm text-slate-500">Syma Tech Solutions · <time dateTime={article.publishedAt}>{article.publishedAt}</time></p>
    {article.sections.map((section) => <section key={section.heading} className="mt-8"><h2 className="text-2xl font-bold text-slate-950">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 leading-7 text-slate-700">{paragraph}</p>)}</section>)}
    <div className="surface-card mt-8 p-5"><h2 className="font-bold">Your next step</h2><Link className="text-link mt-2" href={programme ? `/programs/${programme.slug}` : '/programs'}>{programme ? `Explore ${programme.title}` : 'Explore programmes'} →</Link></div>
    <h2 className="mt-8 text-xl font-bold">Related guides</h2><ul className="mt-3 space-y-2">{blogArticles.filter((row) => row.slug !== slug).slice(0, 3).map((row) => <li key={row.slug}><Link className="text-link" href={`/blog/${row.slug}`}>{row.title}</Link></li>)}</ul>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
  </article></Container></section>;
}
