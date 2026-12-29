import Link from 'next/link';
import Image from 'next/image';
import { StartLearningLink } from '@/components/layout/StartLearningLink';

export function HeroSection() {
  return (
    <section className="learning-hero overflow-hidden text-center">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-20 lg:px-8">
        <p className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-1.5 text-sm font-semibold text-brand-navy">SYMA TECH · Online learning</p>
        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
          Learn. Practise.
          <span className="block text-brand-navy">Build. Apply.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-xl">
          Practical data skills for graduates and professionals across Africa. Learn through structured programmes, real-world projects and guided instruction.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/programs" className="primary-action">Explore Our Programmes <span aria-hidden="true">→</span></Link>
          <StartLearningLink />
        </div>
        <Image src="/images/learning-islands.webp" alt="Illustration of Syma Tech learning, data analytics and healthcare research hubs" width={1600} height={668} priority
          sizes="(max-width: 768px) 100vw, 1100px"
          className="mx-auto mt-8 block h-auto w-full max-w-[1100px]" />
      </div>
    </section>
  );
}

