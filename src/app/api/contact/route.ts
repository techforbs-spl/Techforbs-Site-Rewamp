import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { recordContactSubmission } from "@/lib/mysql";

export const runtime = "nodejs";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
  "Access-Control-Max-Age": "86400",
};

function jsonCors(body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: {
      ...CORS_HEADERS,
      ...(init?.headers ?? {}),
    },
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function GET() {
  const siteKey = (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "").trim();
  return jsonCors(
    { ok: true, siteKey },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  recaptchaToken?: string;
}

interface RecaptchaVerifyResponse {
  success: boolean;
  score?: number;
  action?: string;
  "error-codes"?: string[];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(name: string, email: string, message: string): string {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f121c; color: #f8fafc; padding: 28px; border-radius: 12px; border: 1px solid #1e293b;">
      <h2 style="margin: 0 0 8px; color: #00d2ff; font-size: 20px;">New Project Inquiry — TechForbs</h2>
      <p style="margin: 0 0 20px; color: #94a3b8; font-size: 13px;">Submitted via website Contact Us form (reCAPTCHA v3 verified)</p>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #94a3b8; width: 90px; font-size: 14px;">Name:</td>
          <td style="padding: 8px 0; color: #ffffff; font-weight: 600; font-size: 14px;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #94a3b8; font-size: 14px;">Email:</td>
          <td style="padding: 8px 0; color: #38bdf8; font-size: 14px;"><a href="mailto:${safeEmail}" style="color: #38bdf8; text-decoration: none;">${safeEmail}</a></td>
        </tr>
      </table>
      <div style="background: #161b2a; padding: 16px; border-radius: 8px; border: 1px solid #243047;">
        <div style="color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px;">Project Details / Message</div>
        <div style="color: #f1f5f9; font-size: 14px; line-height: 1.6;">${safeMessage}</div>
      </div>
    </div>
  `.trim();
}

async function verifyRecaptchaToken(
  token: string,
  secretKey: string,
  remoteIp?: string
): Promise<{ ok: boolean; error?: string }> {
  const params = new URLSearchParams();
  params.append("secret", secretKey);
  params.append("response", token);
  if (remoteIp) {
    params.append("remoteip", remoteIp);
  }

  const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
    cache: "no-store",
  });

  if (!verifyRes.ok) {
    return { ok: false, error: "Unable to verify security check right now." };
  }

  const data = (await verifyRes.json()) as RecaptchaVerifyResponse;
  if (!data.success) {
    const codes = data["error-codes"] ?? [];
    console.error("[contact] reCAPTCHA verification failed:", codes);
    if (codes.includes("invalid-input-secret")) {
      return { ok: false, error: "Server reCAPTCHA configuration mismatch. Please contact info@techforbs.com." };
    }
    return { ok: false, error: "Security verification failed. Please refresh and try again." };
  }

  if (data.action && data.action !== "contact_submit") {
    return { ok: false, error: "Invalid security verification action." };
  }

  if (typeof data.score === "number" && data.score < 0.5) {
    return { ok: false, error: "Automated submission detected. Please try again." };
  }

  return { ok: true };
}

interface ResendDomainListResponse {
  data?: Array<{
    name?: string;
    status?: string;
    capabilities?: { sending?: string };
  }>;
}

async function postToResendApi(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to: string;
    subject: string;
    html: string;
    text: string;
  }
): Promise<{ ok: boolean; status: number; bodyText: string }> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  const bodyText = await res.text().catch(() => "");
  return { ok: res.ok, status: res.status, bodyText };
}

async function sendViaResend(params: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  if (!apiKey || /^your_/i.test(apiKey)) {
    throw new Error("Missing RESEND_API_KEY environment variable.");
  }

  const toEmail = (process.env.CONTACT_TO_EMAIL || "info@techforbs.com").trim();
  const fromName = (
    process.env.RESEND_FROM_NAME ||
    process.env.CONTACT_FROM_NAME ||
    "TechForbs Website"
  ).trim();
  const configuredFrom = (
    process.env.RESEND_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    "noreply@bodhihealth.com"
  ).trim();
  const subject = `New Project Inquiry from ${params.name} | TechForbs`;
  const html = buildEmailHtml(params.name, params.email, params.message);
  const text = [
    `New Project Inquiry - TechForbs`,
    ``,
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    ``,
    `Message:`,
    params.message,
  ].join("\n");

  const firstAttempt = await postToResendApi(apiKey, {
    from: `${fromName} <${configuredFrom}>`,
    to: [toEmail],
    reply_to: params.email,
    subject,
    html,
    text,
  });

  if (firstAttempt.ok) return;

  // If the configured sender domain isn't verified in Resend yet, discover an active verified domain dynamically.
  if (
    firstAttempt.status === 403 ||
    firstAttempt.status === 422 ||
    /domain is not verified|not verified/i.test(firstAttempt.bodyText)
  ) {
    try {
      const domRes = await fetch("https://api.resend.com/domains", {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(10000),
      });
      if (domRes.ok) {
        const domJson = (await domRes.json()) as ResendDomainListResponse;
        const verified = domJson.data?.find(
          (d) =>
            d.name &&
            d.status === "verified" &&
            d.capabilities?.sending !== "disabled"
        );
        if (verified?.name && !configuredFrom.endsWith(`@${verified.name}`)) {
          const fallbackFrom = `noreply@${verified.name}`;
          const retry = await postToResendApi(apiKey, {
            from: `${fromName} <${fallbackFrom}>`,
            to: [toEmail],
            reply_to: params.email,
            subject,
            html,
            text,
          });
          if (retry.ok) return;
          throw new Error(`Resend API error (${retry.status}): ${retry.bodyText}`);
        }
      }
    } catch (fallbackErr) {
      if (fallbackErr instanceof Error && fallbackErr.message.startsWith("Resend API error")) {
        throw fallbackErr;
      }
    }
  }

  throw new Error(`Resend API error (${firstAttempt.status}): ${firstAttempt.bodyText}`);
}

async function sendContactEmail(params: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const resendKey = (process.env.RESEND_API_KEY || "").trim();
  if (resendKey && !/^your_/i.test(resendKey)) {
    await sendViaResend(params);
    return;
  }
  await sendViaBrevo(params);
}

interface EmailDispatchParams {
  fromEmail: string;
  fallbackFromEmail?: string;
  fromName: string;
  toEmail: string;
  replyToEmail: string;
  replyToName: string;
  smtpUser: string;
  subject: string;
  htmlContent: string;
  textContent: string;
}

async function sendWithBrevoApi(apiKey: string, emailParams: EmailDispatchParams): Promise<void> {
  const candidates =
    emailParams.fallbackFromEmail && emailParams.fallbackFromEmail !== emailParams.fromEmail
      ? [emailParams.fromEmail, emailParams.fallbackFromEmail]
      : [emailParams.fromEmail];

  let lastError = "";
  for (const senderEmail of candidates) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: emailParams.fromName, email: senderEmail },
        to: [{ email: emailParams.toEmail, name: "TechForbs Team" }],
        replyTo: { email: emailParams.replyToEmail, name: emailParams.replyToName },
        subject: emailParams.subject,
        htmlContent: emailParams.htmlContent,
        textContent: emailParams.textContent,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (res.ok) return;
    lastError = `Brevo API error (${res.status}): ${await res.text().catch(() => "")}`;
    console.warn(`[contact] ${lastError} (sender=${senderEmail})`);
  }

  throw new Error(lastError || "Brevo API delivery failed.");
}

async function sendWithBrevoSmtp(smtpPass: string, emailParams: EmailDispatchParams): Promise<void> {
  const smtpHost = (process.env.BREVO_SMTP_HOST || "smtp-relay.brevo.com").trim();
  const smtpPort = Number.parseInt(process.env.BREVO_SMTP_PORT || "587", 10) || 587;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: emailParams.smtpUser,
      pass: smtpPass,
    },
  });

  const candidates =
    emailParams.fallbackFromEmail && emailParams.fallbackFromEmail !== emailParams.fromEmail
      ? [emailParams.fromEmail, emailParams.fallbackFromEmail]
      : [emailParams.fromEmail];

  let lastErr: unknown = null;
  for (const senderEmail of candidates) {
    try {
      await transporter.sendMail({
        from: `"${emailParams.fromName}" <${senderEmail}>`,
        to: emailParams.toEmail,
        replyTo: `"${emailParams.replyToName}" <${emailParams.replyToEmail}>`,
        subject: emailParams.subject,
        text: emailParams.textContent,
        html: emailParams.htmlContent,
      });
      return;
    } catch (err) {
      lastErr = err;
      console.warn(`[contact] Brevo SMTP attempt failed (sender=${senderEmail}):`, err);
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error("Brevo SMTP delivery failed.");
}

async function sendViaBrevo(params: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const rawPrimaryKey = (process.env.BREVO_SMTP_KEY || process.env.SMTP_PASS || "").trim();
  const rawApiFallback = (process.env.BREVO_API_KEY || "").trim();
  const smtpOrPrimaryKey = /^your_/i.test(rawPrimaryKey) ? "" : rawPrimaryKey;
  const apiKeyFallback = /^your_/i.test(rawApiFallback) ? "" : rawApiFallback;

  if (!smtpOrPrimaryKey && !apiKeyFallback) {
    throw new Error("Missing BREVO_SMTP_KEY or BREVO_API_KEY environment variable.");
  }

  const toEmail = (process.env.CONTACT_TO_EMAIL || "info@techforbs.com").trim();
  const smtpUser = (
    process.env.BREVO_SMTP_USER ||
    process.env.SMTP_USER ||
    "techforbs@gmail.com"
  ).trim();
  const fromEmail = (
    process.env.BREVO_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    smtpUser
  ).trim();
  const fromName = (process.env.BREVO_FROM_NAME || "TechForbs Website").trim();
  const subject = `New Project Inquiry from ${params.name} | TechForbs`;
  const htmlContent = buildEmailHtml(params.name, params.email, params.message);
  const textContent = [
    `New Project Inquiry - TechForbs`,
    ``,
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    ``,
    `Message:`,
    params.message,
  ].join("\n");

  const smtpHostOverride = (process.env.SMTP_HOST || "").trim();
  const smtpPassOverride = (process.env.SMTP_PASS || "").trim();
  const smtpUserOverride = (process.env.SMTP_USER || "").trim();

  // Order verified Brevo sender first if configured BREVO_FROM_EMAIL matches destination domain
  // without domain authentication, avoiding DMARC/SPF bounce on info@techforbs.com.
  const orderedFrom =
    fromEmail.toLowerCase() === toEmail.toLowerCase() && smtpUser && smtpUser !== fromEmail
      ? smtpUser
      : fromEmail;
  const fallbackFrom =
    orderedFrom !== fromEmail ? fromEmail : smtpUser !== orderedFrom ? smtpUser : undefined;

  const dispatchParams: EmailDispatchParams = {
    fromEmail: orderedFrom,
    fallbackFromEmail: fallbackFrom,
    fromName,
    toEmail,
    replyToEmail: params.email,
    replyToName: params.name,
    smtpUser,
    subject,
    htmlContent,
    textContent,
  };

  if (smtpOrPrimaryKey.startsWith("xkeysib-")) {
    try {
      await sendWithBrevoApi(smtpOrPrimaryKey, dispatchParams);
      return;
    } catch (err) {
      if (apiKeyFallback && apiKeyFallback !== smtpOrPrimaryKey) {
        console.warn("[contact] Primary Brevo API key failed, retrying fallback key.");
        await sendWithBrevoApi(apiKeyFallback, dispatchParams);
        return;
      }
      if (smtpHostOverride && smtpUserOverride && smtpPassOverride && !smtpPassOverride.startsWith("xkeysib-")) {
        console.warn("[contact] Brevo API failed, falling back to configured custom SMTP transport.");
        const transporter = nodemailer.createTransport({
          host: smtpHostOverride,
          port: Number.parseInt(process.env.SMTP_PORT || "587", 10) || 587,
          secure: Number.parseInt(process.env.SMTP_PORT || "587", 10) === 465,
          auth: { user: smtpUserOverride, pass: smtpPassOverride },
        });
        await transporter.sendMail({
          from: `"${fromName}" <${smtpUserOverride}>`,
          to: toEmail,
          replyTo: `"${params.name}" <${params.email}>`,
          subject,
          text: textContent,
          html: htmlContent,
        });
        return;
      }
      throw err;
    }
  }

  if (smtpOrPrimaryKey) {
    try {
      await sendWithBrevoSmtp(smtpOrPrimaryKey, dispatchParams);
      return;
    } catch (err) {
      if (apiKeyFallback) {
        console.warn("[contact] Brevo SMTP failed, falling back to Brevo API v3.");
        await sendWithBrevoApi(apiKeyFallback, dispatchParams);
        return;
      }
      throw err;
    }
  }

  await sendWithBrevoApi(apiKeyFallback, dispatchParams);
}

export async function POST(request: NextRequest) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonCors(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const message = (payload.message ?? "").trim();
  const recaptchaToken = (payload.recaptchaToken ?? "").trim();

  if (!name || name.length > 256) {
    return jsonCors(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }
  if (!email || email.length > 256 || !EMAIL_PATTERN.test(email)) {
    return jsonCors(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!message || message.length > 5000) {
    return jsonCors(
      { ok: false, error: "Please enter your project details or message." },
      { status: 400 }
    );
  }

  const recaptchaSecret = (process.env.RECAPTCHA_SECRET_KEY || "").trim();
  if (!recaptchaSecret) {
    console.error("[contact] Missing RECAPTCHA_SECRET_KEY environment variable.");
    return jsonCors(
      { ok: false, error: "Server security configuration is incomplete." },
      { status: 500 }
    );
  }

  if (!recaptchaToken) {
    return jsonCors(
      { ok: false, error: "Security verification token is missing. Please try again." },
      { status: 400 }
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const remoteIp = forwardedFor ? forwardedFor.split(",")[0]?.trim() : undefined;

  try {
    const captchaCheck = await verifyRecaptchaToken(recaptchaToken, recaptchaSecret, remoteIp);
    if (!captchaCheck.ok) {
      return jsonCors(
        { ok: false, error: captchaCheck.error || "Security verification failed." },
        { status: 403 }
      );
    }

    await sendContactEmail({ name, email, message });
    await recordContactSubmission({
      name,
      email,
      message,
      remoteIp,
      deliveryStatus: "sent",
    });

    return jsonCors({
      ok: true,
      message: "Thank you so much for contacting us!",
    });
  } catch (error) {
    const rawMsg = error instanceof Error ? error.message : String(error);
    const safeDetail = rawMsg
      .replace(/x(?:key|smtp)sib-[A-Za-z0-9-]+/gi, "[redacted]")
      .replace(/re_[A-Za-z0-9_-]+/gi, "[redacted]")
      .slice(0, 240);
    console.error("[contact] Failed to deliver contact inquiry:", safeDetail);
    await recordContactSubmission({
      name,
      email,
      message,
      remoteIp,
      deliveryStatus: "failed",
      errorDetail: safeDetail,
    });

    return jsonCors(
      {
        ok: false,
        error: "Unable to send your request right now. Please try again or email info@techforbs.com directly.",
      },
      { status: 500 }
    );
  }
}
