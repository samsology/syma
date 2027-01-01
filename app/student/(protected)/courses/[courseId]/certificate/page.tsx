import Link from 'next/link';
import { requireEnrollment, requireStudent } from '@/lib/auth/student-authorization';
import { getCertificateEligibility } from '@/lib/student-course/certificate-data';
import { claimCertificateAction } from '@/app/student/certificate-actions';
import { PrintCertificateButton } from '@/components/student/PrintCertificateButton';

export default async function CertificatePage({ params }: { params: Promise<{ courseId: string }> }) {
  const [{ courseId }, student] = await Promise.all([params, requireStudent()]);
  const enrollment = await requireEnrollment(student.id, courseId);
  const issued = enrollment.status === 'COMPLETED' && !!enrollment.completedAt;
  const eligibility = issued ? null : await getCertificateEligibility(student.id, enrollment.course);

  return (
    <main className="space-y-6">
      <div className="flex flex-wrap items-center gap-4 print:hidden">
        <Link href={`/student/courses/${enrollment.courseId}`} className="text-link">Back to curriculum</Link>
        {issued && <PrintCertificateButton />}
      </div>
      {issued ? (
        <section className="rounded-2xl border-4 border-brand-navy bg-white px-6 py-16 text-center print:border-2">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-navy">Syma Tech Solutions</p>
          <h1 className="mt-6 text-3xl font-black text-slate-950 sm:text-5xl">Certificate of Completion</h1>
          <p className="mt-6 text-slate-600">Presented to</p>
          <p className="mt-3 text-2xl font-extrabold text-brand-navy sm:text-4xl">{student.firstName} {student.lastName}</p>
          <p className="mt-4 text-slate-600">for completing</p>
          <h2 className="mt-2 text-xl font-bold text-slate-950">{enrollment.course.title}</h2>
          <p className="mt-8 text-sm text-slate-600">Issued {enrollment.completedAt?.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</p>
          <p className="mt-2 break-all text-xs text-slate-500">Certificate reference {enrollment.id}</p>
        </section>
      ) : (
        <section className="surface-card p-6">
          <h1 className="text-2xl font-black text-slate-950">Course certificate</h1>
          <p className="mt-2 text-slate-600">{enrollment.course.title}</p>
          <p className="mt-4 text-sm text-slate-700">{eligibility?.completedCount} of {eligibility?.totalCount} required activities complete.</p>
          <p className="mt-2 text-sm text-slate-600">Complete lessons and summaries, meet quiz requirements or receive instructor progression approval, and have assignments reviewed to claim your certificate.</p>
          {eligibility?.eligible && <form action={claimCertificateAction} className="mt-5"><input type="hidden" name="courseId" value={enrollment.courseId} /><button className="rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-white">Claim certificate</button></form>}
        </section>
      )}
    </main>
  );
}
