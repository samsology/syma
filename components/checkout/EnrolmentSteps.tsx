export function EnrolmentSteps({ isFree }: { isFree: boolean }) {
  const steps = [
    ['Sign in or create an account', 'Use your student account to continue. New students will receive email instructions.'],
    ['Review enrolment', 'Check the programme details and fee before continuing.'],
    isFree
      ? ['Confirm enrolment', 'Complete the free enrolment step to access the course.']
      : ['Pay with Paystack', 'Complete checkout with Paystack, then check your payment status.'],
    ['Open your course', 'After enrolment is confirmed, find your course in the student portal.'],
  ];
  return (
    <section aria-label="Enrolment steps" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <h2 className="font-bold text-slate-950">What happens next</h2>
      <p className="mt-2 text-sm">
        <a href="https://symatechs.com/programs" className="text-link">Programme information</a>
      </p>
      <ol className="mt-3 space-y-3">
        {steps.map(([title, detail], index) => (
          <li key={title} className="flex gap-3">
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">{index + 1}</span>
            <div><p className="text-sm font-bold text-slate-900">{title}</p><p className="mt-0.5 text-sm leading-relaxed text-slate-600">{detail}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
