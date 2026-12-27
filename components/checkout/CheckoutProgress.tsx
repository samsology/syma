const steps = ['Course selected', 'Paystack payment', 'Confirmation', 'Course access'];

export function CheckoutProgress({ current }: { current: 1 | 2 | 3 }) {
  return (
    <nav aria-label="Checkout progress" className="mt-5">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((label, index) => (
          <li
            key={label}
            aria-current={index === current ? 'step' : undefined}
            className={`rounded-xl border px-3 py-2 text-xs font-bold ${
              index === current
                ? 'border-brand-cerulean bg-brand-cerulean/10 text-brand-navy'
                : index < current
                  ? 'border-slate-200 bg-slate-50 text-slate-700'
                  : 'border-slate-200 text-slate-500'
            }`}
          >
            <span className="mr-1">{index + 1}.</span> {label}
          </li>
        ))}
      </ol>
    </nav>
  );
}
