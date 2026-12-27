import Link from 'next/link';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';

type StudentOnboardingProps = {
  firstName: string;
  hasEnrollment: boolean;
  hasCompletedLesson: boolean;
  learningHref?: string;
};

export function StudentOnboarding({ firstName, hasEnrollment, hasCompletedLesson, learningHref }: StudentOnboardingProps) {
  const steps = [
    { label: 'Create your student account', complete: true },
    { label: 'Enrol in a programme', complete: hasEnrollment },
    { label: 'Complete your first lesson', complete: hasCompletedLesson },
  ];
  const completed = steps.filter((step) => step.complete).length;
  const supportNumber = (process.env.WHATSAPP_SUPPORT_NUMBER || '2349123804561').replace(/\D/g, '');

  return (
    <section aria-label="Student onboarding" className="surface-card space-y-5 p-5 sm:p-6" style={{ order: -4 }}>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="section-kicker">Getting started</p>
          <h2 className="text-xl font-extrabold text-slate-950">Welcome to Syma Tech, {firstName}</h2>
          <p className="mt-1 text-sm text-slate-600">Follow your onboarding progress and find help whenever you need it.</p>
        </div>
        <a href={`https://wa.me/${supportNumber}?text=${encodeURIComponent('Hello Syma Tech, I need help with student onboarding.')}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-sm font-bold text-emerald-800 hover:bg-emerald-100">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp support
        </a>
      </div>
      <div>
        <p className="mb-2 text-sm font-bold text-slate-700">Onboarding checklist · {completed} of {steps.length} complete</p>
        <div role="progressbar" aria-label="Onboarding progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={completed} className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-brand-cerulean" style={{ width: `${completed / steps.length * 100}%` }} />
        </div>
        <ol className="mt-4 grid gap-2 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.label} className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${step.complete ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                {step.complete ? <Check size={16} aria-label="Complete" /> : index + 1}
              </span>
              {step.label}
            </li>
          ))}
        </ol>
      </div>
      {!hasEnrollment && <Link href="/programs" className="text-link">Choose a programme <ArrowRight size={17} /></Link>}
      {hasEnrollment && !hasCompletedLesson && learningHref && <Link href={learningHref} className="text-link">Start learning <ArrowRight size={17} /></Link>}
    </section>
  );
}
