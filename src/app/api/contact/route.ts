import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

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

async function sendViaBrevo(params: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const brevoKey = (
    process.env.BREVO_SMTP_KEY ||
    process.env.BREVO_API_KEY ||
    process.env.SMTP_PASS ||
    ""
  ).trim();

  if (!brevoKey) {
    throw new Error("Missing BREVO_SMTP_KEY environment variable.");
  }

  const toEmail = (process.env.CONTACT_TO_EMAIL || "info@techforbs.com").trim();
  const fromEmail = (
    process.env.BREVO_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    process.env.BREVO_SMTP_USER ||
    toEmail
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

  // Support both Brevo API v3 keys (xkeysib-...) and Brevo SMTP keys (xsmtpsib-...)
  if (brevoKey.startsWith("xkeysib-")) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": brevoKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: fromName, email: fromEmail },
        to: [{ email: toEmail, name: "TechForbs Team" }],
        replyTo: { email: params.email, name: params.name },
        subject,
        htmlContent,
        textContent,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Brevo API error (${res.status}): ${errText}`);
    }
    return;
  }

  const smtpHost = (process.env.BREVO_SMTP_HOST || "smtp-relay.brevo.com").trim();
  const smtpPort = Number.parseInt(process.env.BREVO_SMTP_PORT || "587", 10) || 587;
  const smtpUser = (
    process.env.BREVO_SMTP_USER ||
    process.env.SMTP_USER ||
    fromEmail
  ).trim();

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: brevoKey,
    },
  });

  await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: toEmail,
    replyTo: `"${params.name}" <${params.email}>`,
    subject,
    text: textContent,
    html: htmlContent,
  });
}

export async function POST(request: NextRequest) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const message = (payload.message ?? "").trim();
  const recaptchaToken = (payload.recaptchaToken ?? "").trim();

  if (!name || name.length > 256) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }
  if (!email || email.length > 256 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!message || message.length > 5000) {
    return NextResponse.json(
      { ok: false, error: "Please enter your project details or message." },
      { status: 400 }
    );
  }

  const recaptchaSecret = (process.env.RECAPTCHA_SECRET_KEY || "").trim();
  if (!recaptchaSecret) {
    console.error("[contact] Missing RECAPTCHA_SECRET_KEY environment variable.");
    return NextResponse.json(
      { ok: false, error: "Server security configuration is incomplete." },
      { status: 500 }
    );
  }

  if (!recaptchaToken) {
    return NextResponse.json(
      { ok: false, error: "Security verification token is missing. Please try again." },
      { status: 400 }
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const remoteIp = forwardedFor ? forwardedFor.split(",")[0]?.trim() : undefined;

  try {
    const captchaCheck = await verifyRecaptchaToken(recaptchaToken, recaptchaSecret, remoteIp);
    if (!captchaCheck.ok) {
      return NextResponse.json(
        { ok: false, error: captchaCheck.error || "Security verification failed." },
        { status: 403 }
      );
    }

    await sendViaBrevo({ name, email, message });

    return NextResponse.json({
      ok: true,
      message: "Thank you so much for contacting us!",
    });
  } catch (error) {
    console.error("[contact] Failed to deliver contact inquiry:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send your request right now. Please try again or email info@techforbs.com directly.",
      },
      { status: 500 }
    );
  }
}
