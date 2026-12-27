'use client';

export function PrintCertificateButton() {
  return <button type="button" onClick={() => window.print()} className="rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-white">Print or save PDF</button>;
}
