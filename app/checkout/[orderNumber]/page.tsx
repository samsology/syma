import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { initializePaymentAction, retryOrderPaymentAction } from '@/app/checkout/actions';
import { StatusPill } from '@/components/admin/StatusPill';
import { CheckoutPayButton } from '@/components/checkout/CheckoutPayButton';
import { CheckoutProgress } from '@/components/checkout/CheckoutProgress';
import { requireStudent } from '@/lib/auth/student-authorization';
import { db } from '@/lib/db';
import { formatMoney } from '@/lib/payments/rules';
import { PAYMENT_VERIFICATION_MISMATCH_REASON } from '@/lib/payments/service';

type CheckoutPageProps = {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function CheckoutPage({ params, searchParams }: CheckoutPageProps) {
  const [{ orderNumber }, query, student] = await Promise.all([params, searchParams, requireStudent()]);
  const order = await db.order.findUnique({
    where: { orderNumber },
    include: {
      course: { select: { title: true, shortDescription: true } },
      student: { select: { firstName: true, lastName: true, email: true } },
      payments: { orderBy: { createdAt: 'desc' }, take: 3 },
    },
  });

  if (!order || order.studentId !== student.id) notFound();
  if (order.status === 'PAID') redirect(`/checkout/${order.orderNumber}/status`);
  const paymentNeedsReview = order.payments.some((payment) => payment.failureReason === PAYMENT_VERIFICATION_MISMATCH_REASON);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wide text-primary">Checkout</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950">{order.course.title}</h1>
        <p className="mt-2 text-slate-600">{order.course.shortDescription}</p>
        <CheckoutProgress current={1} />
        {paymentNeedsReview ? <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">Paystack reports a successful payment, but some transaction details do not match this order yet. Check the payment status again; please do not pay again.</p> : null}
        {query.error ? <p className="mt-4 rounded-lg border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-error">{({ provider: 'Payment provider is temporarily unavailable. Please retry shortly.', PAYMENT_PROVIDER_UNAVAILABLE: 'Payment provider is temporarily unavailable. Please retry shortly.', PAYMENT_INITIALIZATION_PENDING: 'Payment setup is still processing. Please wait briefly, then try again.', PAYMENT_INITIALIZATION_FAILED: 'Paystack could not prepare checkout. Please retry.', APP_URL_UNCONFIGURED: 'Checkout is not configured for this deployment. Contact support.', UNSUPPORTED_CURRENCY: 'This course currency is not enabled for online payment.', ORDER_EXPIRED: 'This checkout expired. Return to My Orders and start checkout again.', PRICE_CHANGED: 'The course price changed. Review the updated amount and start a new checkout.', ALREADY_ENROLLED: 'You already have access to this course.' } as Record<string, string>)[query.error] ?? 'Checkout could not be started. Please retry.'}</p> : null}
        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
          <div><dt className="font-black text-slate-500">Order</dt><dd>{order.orderNumber}</dd></div>
          <div><dt className="font-black text-slate-500">Amount</dt><dd>{formatMoney(order.amountMinor, order.currency)}</dd></div>
          <div><dt className="font-black text-slate-500">Student</dt><dd>{order.student.firstName} {order.student.lastName}</dd></div>
          <div><dt className="font-black text-slate-500">Status</dt><dd><StatusPill status={order.status} /></dd></div>
        </dl>
        <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-slate-700">
          <h2 className="font-bold text-brand-navy">Before you pay</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Check the course and amount above.</li>
            <li>Continue to Paystack to complete payment.</li>
            <li>Check your order status after payment. If you have already paid, check the status before trying again.</li>
          </ol>
          <Link href={`/checkout/${order.orderNumber}/status`} className="text-link mt-3">Check payment status</Link>
          <a href="https://symatechs.com/programs" className="text-link mt-3 ml-4">Programme information</a>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {paymentNeedsReview ? (
            <Link href={`/checkout/${order.orderNumber}/status`} className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-black text-white">Check Payment Status</Link>
          ) : order.status === 'PENDING' ? (
            <form action={initializePaymentAction}>
              <input type="hidden" name="orderNumber" value={order.orderNumber} />
              <CheckoutPayButton label="Pay Now with Paystack" loadingLabel="Connecting to Paystack..." />
            </form>
          ) : order.status === 'FAILED' ? (
            <form action={retryOrderPaymentAction}>
              <input type="hidden" name="orderNumber" value={order.orderNumber} />
              <CheckoutPayButton label="Retry Payment" loadingLabel="Preparing Order..." />
            </form>
          ) : (
            <button disabled className="rounded-lg bg-primary px-5 py-3 text-sm font-black text-white opacity-60">Order {order.status}</button>
          )}
          <Link href="/student/orders" className="rounded-lg border border-slate-200 px-5 py-3 text-center text-sm font-black text-slate-700">My Orders</Link>
        </div>
      </section>
    </main>
  );
}
