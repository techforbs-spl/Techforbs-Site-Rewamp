import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/adminAuth";
import { isMysqlConfigured } from "@/lib/mysql";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  return NextResponse.json(
    {
      ok: true,
      configured: isAdminConfigured(),
      authenticated: isAdminAuthenticated(request),
      databaseConfigured: isMysqlConfigured(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
