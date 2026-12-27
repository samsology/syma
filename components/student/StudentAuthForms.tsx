'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import {
  loginStudentAction,
  registerStudentAction,
  requestPasswordResetAction,
  resetStudentPasswordAction,
  type StudentActionState,
} from '@/app/student/actions';
import { PasswordInput } from '@/components/ui/PasswordInput';

const initialState: StudentActionState = {};

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p role="alert" className="mt-1 text-sm font-semibold text-error">{errors[0]}</p>;
}

export function StudentLoginForm({
  courseId,
  passwordChanged,
  passwordReset,
  next,
}: {
  courseId?: string;
  passwordChanged?: boolean;
  passwordReset?: boolean;
  next?: string;
}) {
  const [state, formAction, pending] = useActionState(loginStudentAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      {courseId ? <input type="hidden" name="courseId" value={courseId} /> : null}
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {passwordChanged ? (
        <p className="rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm font-semibold text-success">
          Password changed successfully. Please sign in again.
        </p>
      ) : null}
      {passwordReset ? (
        <p className="rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm font-semibold text-success">
          Your password has been reset successfully. Please sign in with your new password.
        </p>
      ) : null}
      {state.formError ? (
        <p className="rounded-lg border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-error">
          {state.formError}
        </p>
      ) : null}
      {state.fieldErrors?.courseId ? (
        <p className="rounded-lg border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-error">
          {state.fieldErrors.courseId[0]}
        </p>
      ) : null}
      <label className="block text-sm font-semibold text-slate-700">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          required
        />
        <FieldError errors={state.fieldErrors?.email} />
      </label>
      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="login-password" className="text-sm font-semibold text-slate-700">
            Password
          </label>
          <Link
            href="/student/forgot-password"
            className="text-xs font-semibold text-primary transition-colors hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <PasswordInput
          id="login-password"
          name="password"
          autoComplete="current-password"
          required
          className="mt-2"
        />
        <FieldError errors={state.fieldErrors?.password} />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-black text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? 'Signing in...' : 'Sign in'}
      </button>
      <p className="text-center text-sm text-slate-600">
        New student?{' '}
        <Link
          className="font-black text-primary"
          href={courseId ? `/student/register?courseId=${courseId}` : '/student/register'}
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function StudentRegisterForm({ courseId }: { courseId?: string }) {
  const [state, formAction, pending] = useActionState(registerStudentAction, initialState);

  if (state.success) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-8 text-center space-y-4 shadow-xs">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Mail className="h-7 w-7" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">Check Your Email</h3>
          <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            We&apos;ve sent a continuation link to{' '}
            <strong className="text-slate-900">{state.values?.email || 'your email'}</strong>.
            Please check your inbox (and spam folder) and click the link to continue your registration and activate your student account.
          </p>
        </div>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={courseId ? `/student/login?courseId=${courseId}` : '/student/login'}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
          >
            Return to Sign In
          </Link>
          <Link
            href="/student/registration/resend"
            className="rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-primary/90 transition shadow-xs"
          >
            Resend Registration Link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {courseId ? <input type="hidden" name="courseId" value={courseId} /> : null}
      {state.formError ? (
        <p className="rounded-lg border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-error">
          {state.formError}
        </p>
      ) : null}
      {state.fieldErrors?.courseId ? (
        <p className="rounded-lg border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-error">
          {state.fieldErrors.courseId[0]}
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">
          First name
          <input
            name="firstName"
            type="text"
            autoComplete="given-name"
            defaultValue={state.values?.firstName}
            className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            required
          />
          <FieldError errors={state.fieldErrors?.firstName} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Last name
          <input
            name="lastName"
            type="text"
            autoComplete="family-name"
            defaultValue={state.values?.lastName}
            className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            required
          />
          <FieldError errors={state.fieldErrors?.lastName} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-slate-700">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          required
        />
        <FieldError errors={state.fieldErrors?.email} />
      </label>
      <details open={Boolean(state.fieldErrors?.phone)} className="rounded-lg border border-slate-200 p-3">
        <summary className="cursor-pointer text-sm font-semibold text-slate-700">Optional phone number</summary>
        <label className="mt-3 block text-sm font-semibold text-slate-700">
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={state.values?.phone}
            className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <FieldError errors={state.fieldErrors?.phone} />
        </label>
      </details>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-password" className="block text-sm font-semibold text-slate-700">
            Password
          </label>
          <PasswordInput
            id="reg-password"
            name="password"
            autoComplete="new-password"
            required
            placeholder="Min. 12 characters"
            className="mt-2"
          />
          <p className="mt-1 text-xs text-slate-600">Use at least 12 characters.</p>
          <FieldError errors={state.fieldErrors?.password} />
        </div>
        <div>
          <label htmlFor="reg-confirm-password" className="block text-sm font-semibold text-slate-700">
            Confirm password
          </label>
          <PasswordInput
            id="reg-confirm-password"
            name="confirmPassword"
            autoComplete="new-password"
            required
            placeholder="Re-enter password"
            className="mt-2"
          />
          <FieldError errors={state.fieldErrors?.confirmPassword} />
        </div>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-black text-white hover:bg-primary/90 disabled:opacity-60"
      >
        {pending ? 'Creating account...' : 'Create account'}
      </button>
      <p className="text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link
          className="font-black text-primary"
          href={courseId ? `/student/login?courseId=${courseId}` : '/student/login'}
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}

export function StudentForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(requestPasswordResetAction, initialState);

  return (
    <div className="space-y-5">
      {state.success ? (
        <div className="space-y-4">
          <p className="rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm font-semibold text-success">
            {state.success}
          </p>
          <p className="text-sm text-slate-600">
            Please check your inbox (and spam folder) for the password reset email. The link will expire in 1 hour.
          </p>
          <div className="pt-2 text-center">
            <Link
              href="/student/login"
              className="inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary/90"
            >
              Return to sign in
            </Link>
          </div>
        </div>
      ) : (
        <form action={formAction} className="space-y-5">
          {state.formError ? (
            <p className="rounded-lg border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-error">
              {state.formError}
            </p>
          ) : null}
          <label className="block text-sm font-semibold text-slate-700">
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={state.values?.email}
              placeholder="name@example.com"
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
            <FieldError errors={state.fieldErrors?.email} />
          </label>
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-black text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? 'Sending reset link...' : 'Send reset link'}
          </button>
          <p className="text-center text-sm text-slate-600">
            Remembered your password?{' '}
            <Link className="font-black text-primary hover:underline" href="/student/login">
              Sign in
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}

export function StudentResetPasswordForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(resetStudentPasswordAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      {state.formError ? (
        <p className="rounded-lg border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-error">
          {state.formError}
        </p>
      ) : null}
      <div>
        <label htmlFor="reset-password" className="block text-sm font-semibold text-slate-700">
          New password
        </label>
        <PasswordInput
          id="reset-password"
          name="password"
          autoComplete="new-password"
          required
          placeholder="At least 12 characters"
          className="mt-2"
        />
        <FieldError errors={state.fieldErrors?.password} />
      </div>
      <div>
        <label htmlFor="reset-confirm-password" className="block text-sm font-semibold text-slate-700">
          Confirm new password
        </label>
        <PasswordInput
          id="reset-confirm-password"
          name="confirmPassword"
          autoComplete="new-password"
          required
          placeholder="Re-enter new password"
          className="mt-2"
        />
        <FieldError errors={state.fieldErrors?.confirmPassword} />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-black text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? 'Resetting password...' : 'Reset password'}
      </button>
      <p className="text-center text-sm text-slate-600">
        <Link className="font-black text-primary hover:underline" href="/student/login">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
