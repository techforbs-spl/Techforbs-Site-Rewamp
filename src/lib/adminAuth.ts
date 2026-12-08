import crypto from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "tf_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

function getAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD || "").trim();
}

function getSigningSecret(): string {
  const explicit = (process.env.ADMIN_SESSION_SECRET || "").trim();
  if (explicit) return explicit;
  const pwd = getAdminPassword();
  return pwd ? `tf-admin-derived:${pwd}` : "";
}

export function isAdminConfigured(): boolean {
  return getAdminPassword().length > 0;
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const digestA = crypto.createHash("sha256").update(a).digest();
  const digestB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  if (!expected) return false;
  return timingSafeEqualStr(candidate.trim(), expected);
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(encodedPayload).digest("base64url");
}

export function createSessionToken(): string {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error("Admin session secret is not configured.");
  }
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({ iat: nowSec, exp: nowSec + SESSION_TTL_SECONDS }),
    "utf8"
  ).toString("base64url");
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSigningSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;

  const expectedSig = signPayload(payload, secret);
  if (signature.length !== expectedSig.length) return false;
  if (!timingSafeEqualStr(signature, expectedSig)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      exp?: number;
    };
    const nowSec = Math.floor(Date.now() / 1000);
    return typeof parsed.exp === "number" && parsed.exp > nowSec;
  } catch {
    return false;
  }
}

export function isAdminAuthenticated(request: NextRequest): boolean {
  const cookieVal = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(cookieVal);
}

function isSecureRequest(request: NextRequest): boolean {
  const proto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol;
  return proto.replace(":", "").toLowerCase() === "https";
}

export function attachAdminCookie(
  response: NextResponse,
  request: NextRequest,
  token: string
): void {
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: isSecureRequest(request),
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearAdminCookie(response: NextResponse, request: NextRequest): void {
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: isSecureRequest(request),
    maxAge: 0,
  });
}
