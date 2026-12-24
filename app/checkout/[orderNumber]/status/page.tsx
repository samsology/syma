import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { StatusPill } from '@/components/admin/StatusPill';
import { CheckoutPayButton } from '@/components/checkout/CheckoutPayButton';
import { requireStudent } from '@/lib/auth/student-authorization';
import { db } from '@/lib/db';
import { formatMoney } from '@/lib/payments/rules';
import { PAYMENT_VERIFICATION_MISMATCH_REASON, verifyAndSettlePayment } from '@/lib/payments/service';
import { retryOrderPaymentAction, verifyPaymentAction } from '@/app/checkout/actions';

type CheckoutStatusPageProps = {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<{ reference?: string }>;
};

export default async function CheckoutStatusPage({ params, searchParams }: CheckoutStatusPageProps) {
  const [{ orderNumber }, query, student] = await Promise.all([params, searchParams, requireStudent()]);

  let order = await db.order.findUnique({
    where: { orderNumber },
    include: { course: true, payments: { orderBy: { createdAt: 'desc' } } },
  });

  if (!order || order.studentId !== student.id) notFound();

  const recoveryReference = query.reference ?? order.payments.find((payment) =>
    payment.status === 'SUCCESS' || payment.failureReason === PAYMENT_VERIFICATION_MISMATCH_REASON
  )?.providerReference;
  let verification: Awaited<ReturnType<typeof verifyAndSettlePayment>> | null = null;
  let verificationError = false;
  if (recoveryReference) {
    try {
      verification = await verifyAndSettlePayment(recoveryReference, { studentId: student.id, orderNumber });
    } catch {
      verificationError = true;
    }
  }
  if (verification && !('error' in verification)) {
    order = await db.order.findUnique({ where: { orderNumber }, include: { course: true, payments: { orderBy: { createdAt: 'desc' } } } });
    if (!order || order.studentId !== student.id) notFound();
  }
  const paymentAlreadySuccessful = order.payments.some((payment) => payment.status === 'SUCCESS');
  const paymentVerificationMismatch = Boolean(
    (verification && 'verificationMismatch' in verification && verification.verificationMismatch) ||
    order.payments.some((payment) => payment.failureReason === PAYMENT_VERIFICATION_MISMATCH_REASON)
  );
  const enrollmentRecoveryPending = verificationError || Boolean(verification && 'enrollmentPending' in verification && verification.enrollmentPending);
  const enrollmentSuspended = Boolean(verification && 'enrollmentSuspended' in verification && verification.enrollmentSuspended);

  if (
    verification &&
    !('error' in verification) &&
    !('pending' in verification && verification.pending) &&
    !('verificationMismatch' in verification && verification.verificationMismatch) &&
    !('enrollmentPending' in verification && verification.enrollmentPending) &&
    !('enrollmentSuspended' in verification && verification.enrollmentSuspended) &&
    order.status === 'PAID'
  ) {
    redirect(`/student/courses/${order.courseId}`);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wide text-primary">Payment Status</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950">{order.course.title}</h1>
        <p className="mt-2 text-sm text-slate-500">{order.orderNumber} · {formatMoney(order.amountMinor, order.currency)}</p>
        {!paymentVerificationMismatch ? <div className="mt-5"><StatusPill status={order.status} /></div> : null}
        {paymentVerificationMismatch ? <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Paystack reports a successful payment, but some transaction details do not match this order yet. We are checking it. Please do not pay again.</p> : null}
        {paymentAlreadySuccessful && enrollmentRecoveryPending ? <p className="mt-4 text-sm text-amber-700">Your payment succeeded. We are restoring course access; please refresh this page shortly.</p> : null}
        {paymentAlreadySuccessful && enrollmentSuspended ? <p className="mt-4 text-sm text-amber-700">Your payment succeeded, but course access is currently restricted. Please contact support for assistance.</p> : null}
        {!paymentAlreadySuccessful && verificationError ? <p className="mt-4 text-sm text-amber-700">We could not update the payment status yet. Please refresh this page shortly.</p> : null}
        {!paymentAlreadySuccessful && verification && 'error' in verification ? <p className="mt-4 text-sm text-amber-700">We could not confirm the payment yet. Your course access remains unchanged; check again shortly.</p> : null}
        {verification && 'pending' in verification && verification.pending ? <p className="mt-4 text-sm text-amber-700">Payment is still being confirmed. Course access will appear after the provider confirms it.</p> : null}
        {(order.status === 'PENDING' || paymentVerificationMismatch) && !paymentAlreadySuccessful && order.payments.find((payment) => payment.failureReason === PAYMENT_VERIFICATION_MISMATCH_REASON || payment.status === 'PENDING')?.providerReference ? <form action={verifyPaymentAction} className="mt-5"><input type="hidden" name="reference" value={order.payments.find((payment) => payment.failureReason === PAYMENT_VERIFICATION_MISMATCH_REASON || payment.status === 'PENDING')!.providerReference} /><CheckoutPayButton label="Check payment status" loadingLabel="Checking..." /></form> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {order.status === 'PAID' && !paymentAlreadySuccessful && enrollmentRecoveryPending ? <p className="mt-4 text-sm text-amber-700">Course access is still being restored. Please refresh this page shortly.</p> : null}
        {order.status === 'PAID' && !paymentAlreadySuccessful && enrollmentSuspended ? <p className="mt-4 text-sm text-amber-700">Course access is currently restricted by an administrator.</p> : null}
        {order.status === 'PAID' && !enrollmentRecoveryPending && !enrollmentSuspended ? (
            <>
              <Link href={`/student/courses/${order.courseId}`} className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-black text-white">Continue Learning</Link>
            </>
          ) : null}
          {order.status === 'PENDING' && !paymentAlreadySuccessful ? (
            <Link href={`/checkout/${order.orderNumber}`} className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-black text-white hover:bg-primary/90">
              Continue Payment
            </Link>
          ) : null}
          {order.status === 'FAILED' && !paymentVerificationMismatch ? (
            <form action={retryOrderPaymentAction}>
              <input type="hidden" name="orderNumber" value={order.orderNumber} />
              <CheckoutPayButton label="Retry Payment" loadingLabel="Preparing Order..." />
            </form>
          ) : null}
          <Link href="/student/orders" className="rounded-lg border border-slate-200 px-5 py-3 text-center text-sm font-black text-slate-700">My Orders</Link>
        </div>
      </section>
    </main>
  );
}

