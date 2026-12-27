import Link from 'next/link';
import Image from 'next/image';

export function StudentAuthFrame({ title, description, children }: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg lg:grid-cols-[0.9fr_1fr]">
        <aside className="hero-surface hidden flex-col justify-between p-10 text-white lg:flex">
          <Link href="/" className="inline-flex w-fit rounded-xl bg-white p-3">
            <Image src="/logo/logoo.png" alt="Syma Tech home" width={180} height={36} className="h-[12.8px] w-auto" />
          </Link>
          <div className="my-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-200">Student portal</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight">Your learning starts here.</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200">Access your programmes, lessons and learning progress in one place.</p>
          </div>
          <Link href="/programs" className="w-fit text-sm font-semibold text-sky-200 hover:underline">Explore programmes →</Link>
        </aside>
        <section className="p-6 sm:p-10">
          <Link href="/" className="mb-6 inline-flex lg:hidden">
            <Image src="/logo/logoo.png" alt="Syma Tech home" width={180} height={36} className="h-[12.8px] w-auto" />
          </Link>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">Syma Tech Learning</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
          <div className="student-auth-form mt-6">{children}</div>
        </section>
      </div>
    </main>
  );
}

