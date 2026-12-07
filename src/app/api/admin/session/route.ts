import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  return NextResponse.json(
    {
      ok: true,
      configured: isAdminConfigured(),
      authenticated: isAdminAuthenticated(request),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
