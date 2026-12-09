import { NextResponse } from "next/server";
import { isMysqlConfigured, verifyMysqlHealth } from "@/lib/mysql";

export const runtime = "nodejs";

export async function GET() {
  if (!isMysqlConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        connected: false,
        error: "MySQL environment variables (MYSQL_HOST, MYSQL_DATABASE, MYSQL_USER, MYSQL_PASSWORD) are not set.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const status = await verifyMysqlHealth();
    return NextResponse.json(
      {
        ok: true,
        configured: true,
        connected: status.connected,
        tables: {
          portfolio_projects: status.portfolioCount,
          portfolio_case_studies: status.caseStudyCount,
          portfolio_media: status.mediaCount,
          contact_submissions: status.contactCount,
          site_cms_sections: status.cmsSectionCount,
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const code = (error as { code?: string } | undefined)?.code || "MYSQL_ERROR";
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        connected: false,
        errorCode: code,
        error: "Unable to connect or initialize MySQL tables. Verify MYSQL_HOST, credentials, and Hostinger Remote MySQL allowlist.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
