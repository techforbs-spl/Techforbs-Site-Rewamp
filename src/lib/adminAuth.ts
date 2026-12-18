import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  ALL_PERMISSION_KEYS,
  MASTER_ADMIN_EMAIL,
  hasAdminPermission,
  type AdminPermissionKey,
  type AdminSessionSummary,
} from "@/lib/adminPermissions";
import {
  getAdminUserById,
  normalizeAccountId,
  verifyHashedAdminPassword,
} from "@/lib/adminUsersStore";

export const ADMIN_COOKIE_NAME = "tf_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

interface TokenPayload {
  uid: string;
  isMaster: boolean;
  iat: number;
  exp: number;
}

export function getMasterAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || MASTER_ADMIN_EMAIL).trim().toLowerCase();
}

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
  return getAdminPassword().length > 0 || (process.env.ADMIN_SESSION_SECRET || "").trim().length > 0;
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

export function createSessionToken(identity: { uid: string; isMaster: boolean }): string {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error("Admin session secret is not configured.");
  }
  const nowSec = Math.floor(Date.now() / 1000);
  const payloadObj: TokenPayload = {
    uid: identity.uid,
    isMaster: identity.isMaster,
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const payload = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function parseVerifiedToken(token: string | undefined): TokenPayload | null {
  if (!token) return null;
  const secret = getSigningSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  if (!payload || !signature) return null;

  const expectedSig = signPayload(payload, secret);
  if (signature.length !== expectedSig.length) return null;
  if (!timingSafeEqualStr(signature, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as Partial<TokenPayload>;
    const nowSec = Math.floor(Date.now() / 1000);
    if (typeof parsed.exp !== "number" || parsed.exp <= nowSec) return null;
    if (typeof parsed.uid !== "string" || !parsed.uid.trim()) return null;
    return {
      uid: parsed.uid.trim().toLowerCase(),
      isMaster: Boolean(parsed.isMaster),
      iat: typeof parsed.iat === "number" ? parsed.iat : nowSec,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}

export function getMasterAdminSession(): AdminSessionSummary {
  const masterEmail = getMasterAdminEmail();
  return {
    id: masterEmail,
    email: masterEmail,
    displayName: "Super Admin",
    role: "super_admin",
    isMaster: true,
    permissions: [...ALL_PERMISSION_KEYS],
  };
}

export async function authenticateAdminCredentials(
  idOrEmail: string,
  password: string
): Promise<
  | { ok: true; session: AdminSessionSummary }
  | { ok: false; error: string; status: number }
> {
  const accountId = normalizeAccountId(idOrEmail);
  const rawPassword = typeof password === "string" ? password : "";
  if (!accountId || !rawPassword) {
    return {
      ok: false,
      error: "Please enter both your Account ID / Email and Password.",
      status: 400,
    };
  }

  const masterEmail = getMasterAdminEmail();
  if (accountId === masterEmail || accountId === MASTER_ADMIN_EMAIL) {
    if (!getAdminPassword()) {
      return {
        ok: false,
        error: "ADMIN_PASSWORD is not configured on the server environment.",
        status: 503,
      };
    }
    if (!verifyAdminPassword(rawPassword)) {
      return { ok: false, error: "Incorrect password for Master Admin.", status: 401 };
    }
    return { ok: true, session: getMasterAdminSession() };
  }

  const user = await getAdminUserById(accountId);
  if (!user) {
    return { ok: false, error: "Invalid Account ID or password.", status: 401 };
  }
  if (!user.active) {
    return {
      ok: false,
      error: "This account has been deactivated by an administrator.",
      status: 403,
    };
  }
  if (!verifyHashedAdminPassword(rawPassword, user.passwordHash)) {
    return { ok: false, error: "Invalid Account ID or password.", status: 401 };
  }

  return {
    ok: true,
    session: {
      id: user.id,
      email: user.id,
      displayName: user.displayName,
      role: user.role,
      isMaster: false,
      permissions: user.permissions,
    },
  };
}

export async function resolveAdminSession(
  token: string | undefined
): Promise<AdminSessionSummary | null> {
  const parsed = parseVerifiedToken(token);
  if (!parsed) return null;

  const masterEmail = getMasterAdminEmail();
  if (parsed.isMaster && (parsed.uid === masterEmail || parsed.uid === MASTER_ADMIN_EMAIL)) {
    return getMasterAdminSession();
  }

  const user = await getAdminUserById(parsed.uid);
  if (!user || !user.active) return null;

  return {
    id: user.id,
    email: user.id,
    displayName: user.displayName,
    role: user.role,
    isMaster: false,
    permissions: user.permissions,
  };
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const session = await resolveAdminSession(token);
  return session !== null;
}

export async function getRequestAdminSession(
  request: NextRequest
): Promise<AdminSessionSummary | null> {
  const cookieVal = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return resolveAdminSession(cookieVal);
}

export async function isAdminAuthenticated(request: NextRequest): Promise<boolean> {
  return (await getRequestAdminSession(request)) !== null;
}

export async function requireAdminPermission(
  request: NextRequest,
  permission: AdminPermissionKey | "master" | AdminPermissionKey[]
): Promise<
  | { ok: true; session: AdminSessionSummary }
  | { ok: false; response: NextResponse }
> {
  const session = await getRequestAdminSession(request);
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Unauthorized. Please sign in to the Admin Studio." },
        { status: 401 }
      ),
    };
  }

  if (permission === "master") {
    if (!session.isMaster) {
      return {
        ok: false,
        response: NextResponse.json(
          { ok: false, error: "Forbidden. Only Super Admin can manage team accounts." },
          { status: 403 }
        ),
      };
    }
    return { ok: true, session };
  }

  const keys = Array.isArray(permission) ? permission : [permission];
  const allowed = keys.some((k) => hasAdminPermission(session, k));
  if (!allowed) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Forbidden. Your account does not have access to this section." },
        { status: 403 }
      ),
    };
  }

  return { ok: true, session };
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
