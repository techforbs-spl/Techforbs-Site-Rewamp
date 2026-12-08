import { NextRequest, NextResponse } from "next/server";
import {
  attachAdminCookie,
  createSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "ADMIN_PASSWORD is not configured on the server. Add ADMIN_PASSWORD to your environment variables.",
      },
      { status: 503 }
    );
  }

  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!password || !verifyAdminPassword(password)) {
    return NextResponse.json({ ok: false, error: "Incorrect admin password." }, { status: 401 });
  }

  const token = createSessionToken();
  const response = NextResponse.json({ ok: true });
  attachAdminCookie(response, request, token);
  return response;
}
