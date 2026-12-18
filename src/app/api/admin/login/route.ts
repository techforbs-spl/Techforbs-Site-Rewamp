import { NextRequest, NextResponse } from "next/server";
import {
  attachAdminCookie,
  authenticateAdminCredentials,
  createSessionToken,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: { id?: unknown; email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as {
      id?: unknown;
      email?: unknown;
      password?: unknown;
    };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const rawId =
    typeof body.email === "string"
      ? body.email
      : typeof body.id === "string"
        ? body.id
        : "";
  const password = typeof body.password === "string" ? body.password : "";

  try {
    const auth = await authenticateAdminCredentials(rawId, password);
    if (!auth.ok) {
      return NextResponse.json(
        { ok: false, error: auth.error },
        { status: auth.status }
      );
    }

    const token = createSessionToken({
      uid: auth.session.id,
      isMaster: auth.session.isMaster,
    });
    const response = NextResponse.json({ ok: true, session: auth.session });
    attachAdminCookie(response, request, token);
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Authentication failed.",
      },
      { status: 500 }
    );
  }
}
