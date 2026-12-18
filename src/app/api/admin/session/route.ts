import { NextRequest, NextResponse } from "next/server";
import { getRequestAdminSession, isAdminConfigured } from "@/lib/adminAuth";
import { isMysqlConfigured } from "@/lib/mysql";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getRequestAdminSession(request);
  return NextResponse.json(
    {
      ok: true,
      configured: isAdminConfigured(),
      authenticated: session !== null,
      session,
      databaseConfigured: isMysqlConfigured(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
