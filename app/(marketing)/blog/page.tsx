import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { blogArticles } from '@/lib/content/blog';
import { publicMetadata } from '@/lib/seo';

export const metadata = publicMetadata('/blog', 'Data Learning Guides', 'Practical guides to data literacy, Excel, SQL and analytics for learners in Nigeria.');

export default function BlogPage() {
  return <section className="section-space bg-slate-50"><Container>
    <p className="section-kicker">Learning guides</p><h1 className="section-title">Explore data learning guides</h1>
    <p className="mt-3 max-w-2xl text-slate-600">Practical explanations and exercises for your next step in data.</p>
    <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{blogArticles.map((article) => <article key={article.slug} className="surface-card p-6">
      <p className="text-xs font-bold uppercase tracking-wide text-brand-navy">{article.category}</p>
      <h2 className="mt-3 text-xl font-bold"><Link href={`/blog/${article.slug}`} className="hover:underline">{article.title}</Link></h2>
      <p className="mt-2 text-sm text-slate-600">{article.description}</p>
      <Link href={`/blog/${article.slug}`} className="text-link mt-4">Read guide →</Link>
    </article>)}</div>
  </Container></section>;
}
