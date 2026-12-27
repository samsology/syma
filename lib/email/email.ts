export type EmailResult = {
  success: boolean;
  messageId?: string;
  error?: string;
  skipped?: boolean;
};

type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

function getEmailConfig() {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim() || 'symatechsolutions@gmail.com';
  const senderName = process.env.BREVO_SENDER_NAME?.trim() || 'Syma Tech Solutions';

  if (!apiKey) {
    return null;
  }

  return { apiKey, senderEmail, senderName };
}

export async function sendTransactionalEmail({
  to,
  subject,
  html,
  text,
  replyTo,
}: SendEmailInput): Promise<EmailResult> {
  const trimmedTo = to?.trim();
  if (!trimmedTo || !trimmedTo.includes('@')) {
    console.error('Email provider request failed. Provider: Brevo. Reason: Invalid or missing recipient email address.');
    return {
      success: false,
      error: 'Invalid recipient email address.',
    };
  }

  const config = getEmailConfig();

  if (!config) {
    console.warn('Email skipped. Provider: Brevo. Reason: BREVO_API_KEY is not configured in environment.');
    return {
      success: false,
      skipped: true,
      error: 'Email service is not configured.',
    };
  }

  const payload: {
    sender: { name: string; email: string };
    to: { email: string }[];
    subject: string;
    htmlContent: string;
    textContent: string;
    replyTo?: { email: string };
  } = {
    sender: {
      name: config.senderName,
      email: config.senderEmail,
    },
    to: [
      {
        email: trimmedTo,
      },
    ],
    subject,
    htmlContent: html,
    textContent: text,
  };

  const trimmedReplyTo = replyTo?.trim();
  if (trimmedReplyTo) {
    payload.replyTo = {
      email: trimmedReplyTo,
    };
  }

  try {
    const response = await fetch(BREVO_API_URL, {
      method: 'POST',
      headers: {
        'api-key': config.apiKey,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data: Record<string, unknown> = {};
    const rawText = await response.text();
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      data = { message: rawText || `HTTP ${response.status} ${response.statusText}` };
    }

    if (!response.ok) {
      const reason = typeof data?.message === 'string' ? data.message : `HTTP ${response.status} ${response.statusText}`;
      console.error(`Email provider request failed. Provider: Brevo. Status: ${response.status}. Reason: ${reason}`);
      return {
        success: false,
        error: reason,
      };
    }

    const messageId = typeof data?.messageId === 'string' ? data.messageId : undefined;
    console.log(`Email accepted by provider. Provider: Brevo. MessageId: ${messageId || 'acknowledged'}`);

    return {
      success: true,
      messageId,
    };
  } catch (err) {
    const error = err as Error;
    console.error(`Email provider request failed. Provider: Brevo. Reason: ${error.message || 'Network failure'}`);
    return {
      success: false,
      error: error.message || 'Network failure contacting email provider.',
    };
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function sendStudentWelcomeEmail(input: { firstName: string; email: string }) {
  const origin = process.env.APP_URL?.trim().replace(/\/$/, '');
  const dashboardUrl = origin ? `${origin}/student` : undefined;
  const name = escapeHtml(input.firstName);
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:24px;color:#1e293b;line-height:1.6">
    <h2 style="color:#0f172a">Welcome to Syma Tech, ${name}</h2>
    <p>Your student account is ready. Visit your dashboard to choose a programme, follow your onboarding checklist and start learning.</p>
    ${dashboardUrl ? `<p><a href="${escapeHtml(dashboardUrl)}" style="background:#0284c7;color:white;padding:12px 20px;border-radius:8px;display:inline-block;text-decoration:none">Open student dashboard</a></p>` : '<p>Visit the student dashboard on the Syma Tech website to get started.</p>'}
    <p>Syma Tech Solutions</p></div>`;
  const text = `Welcome to Syma Tech, ${input.firstName}.\n\nYour student account is ready. Visit your dashboard to choose a programme and follow your onboarding checklist.${dashboardUrl ? `\n${dashboardUrl}` : ''}\n\nSyma Tech Solutions`;
  return sendTransactionalEmail({ to: input.email, subject: 'Welcome to Syma Tech', html, text });
}

export async function sendEnrollmentConfirmation(input: {
  fullName: string;
  email: string;
  program: string;
  continuationUrl?: string;
}) {
  const name = escapeHtml(input.fullName);
  const program = escapeHtml(input.program);
  const continuationUrl = input.continuationUrl ? escapeHtml(input.continuationUrl) : undefined;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b; line-height: 1.6;">
      <h2 style="color: #0f172a; margin-bottom: 16px;">Your Syma Tech application has been received</h2>
      <p>Hi ${name},</p>
      <p>Thank you for applying to Syma Tech Solutions.</p>
      <p>We have received your application for <strong>${program}</strong>.</p>
      ${
        continuationUrl
          ? `
      <p style="margin-top: 20px;">To continue your registration and create your student profile, use the button below:</p>
      <div style="margin: 28px 0;">
        <a href="${continuationUrl}" style="background-color: #0284c7; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; font-size: 15px;">
          Continue Registration
        </a>
      </div>
      <p style="font-size: 13px; color: #64748b;">
        This link is unique to your application and will expire after 48 hours.<br />
        If you did not submit this application, you can safely ignore this email.
      </p>
      `
          : `<p>Our team will review your submission and follow up with the next steps.</p>`
      }
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 32px 0 20px;" />
      <p style="font-size: 13px; color: #94a3b8;">Syma Tech Solutions — Health &amp; Research Intelligence</p>
    </div>
  `;

  const text = continuationUrl
    ? `Hi ${input.fullName},\n\nThank you for applying to Syma Tech Solutions. We have received your application for ${input.program}.\n\nTo continue your registration and create your student profile, visit the link below:\n${input.continuationUrl}\n\nThis link is unique to your application and will expire after 48 hours. If you did not submit this application, you can safely ignore this email.\n\nSyma Tech Solutions`
    : `Hi ${input.fullName},\n\nThank you for applying to Syma Tech Solutions. We have received your application for ${input.program}.\n\nOur team will review your submission and follow up with the next steps.\n\nSyma Tech Solutions`;

  return sendTransactionalEmail({
    to: input.email,
    subject: 'Your Syma Tech application has been received',
    html,
    text,
  });
}

export async function sendConsultationConfirmation(input: {
  fullName: string;
  email: string;
  consultationType: string;
}) {
  const name = escapeHtml(input.fullName);
  const consultationType = escapeHtml(input.consultationType);

  return sendTransactionalEmail({
    to: input.email,
    subject: 'Your Syma Tech consultation request has been received',
    html: `
      <p>Hi ${name},</p>
      <p>Thank you for requesting a consultation with Syma Tech Solutions.</p>
      <p>We have received your request for <strong>${consultationType}</strong>. Our team will review your details and contact you with the next step.</p>
      <p>Syma Tech Solutions</p>
    `,
    text: `Hi ${input.fullName},\n\nThank you for requesting a consultation with Syma Tech Solutions. We have received your request for ${input.consultationType}. Our team will review your details and contact you with the next step.\n\nSyma Tech Solutions`,
  });
}

export async function sendContactConfirmation(input: {
  name: string;
  email: string;
  subject: string;
}) {
  const name = escapeHtml(input.name);
  const subject = escapeHtml(input.subject);

  return sendTransactionalEmail({
    to: input.email,
    subject: 'Syma Tech Solutions received your message',
    html: `
      <p>Hi ${name},</p>
      <p>Thank you for contacting Syma Tech Solutions.</p>
      <p>We have received your message about <strong>${subject}</strong>. Our team will reply as soon as possible.</p>
      <p>Syma Tech Solutions</p>
    `,
    text: `Hi ${input.name},\n\nThank you for contacting Syma Tech Solutions. We have received your message about ${input.subject}. Our team will reply as soon as possible.\n\nSyma Tech Solutions`,
    replyTo: process.env.SYMA_REPLY_TO_EMAIL,
  });
}

export async function sendPasswordResetEmail(input: {
  fullName: string;
  email: string;
  resetUrl: string;
}) {
  const name = escapeHtml(input.fullName);
  const resetUrl = escapeHtml(input.resetUrl);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b; line-height: 1.6;">
      <h2 style="color: #0f172a; margin-bottom: 16px;">Reset your Syma Tech password</h2>
      <p>Hi ${name},</p>
      <p>We received a request to reset the password for your Syma Tech Solutions student account.</p>
      <p>To choose a new password, click the button below:</p>
      <div style="margin: 28px 0;">
        <a href="${resetUrl}" style="background-color: #0284c7; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; font-size: 15px;">
          Reset Password
        </a>
      </div>
      <p style="font-size: 13px; color: #64748b;">
        This password reset link will expire in 1 hour and can only be used once.<br />
        If you did not request this password reset, you can safely ignore this email. Your password will remain unchanged and your account is secure.
      </p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 32px 0 20px;" />
      <p style="font-size: 13px; color: #94a3b8;">Syma Tech Solutions — Health &amp; Research Intelligence</p>
    </div>
  `;

  const text = `Hi ${input.fullName},\n\nWe received a request to reset the password for your Syma Tech Solutions student account.\n\nTo choose a new password, visit the link below:\n${input.resetUrl}\n\nThis link will expire in 1 hour and can only be used once.\n\nIf you did not request this reset, you can safely ignore this email. Your password will remain unchanged.\n\nSyma Tech Solutions — Health & Research Intelligence`;

  return sendTransactionalEmail({
    to: input.email,
    subject: 'Reset your Syma Tech password',
    html,
    text,
  });
}

