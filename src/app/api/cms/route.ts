import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import type { SiteCmsSectionKey } from "@/data/siteCmsDefaults";
import { getRequestAdminSession } from "@/lib/adminAuth";
import { hasAdminPermission } from "@/lib/adminPermissions";
import {
  collectCmsAssetUrls,
  readSiteCmsConfig,
  resetSiteCmsConfig,
  writeSiteCmsConfig,
} from "@/lib/cmsStore";
import { MysqlConfigError } from "@/lib/mysql";
import {
  collectCaseStudyAssetUrls,
  readAllPortfolioCaseStudies,
  readPortfolioShowcase,
  removeOrphanedUploadIfUnused,
} from "@/lib/portfolioStore";

export const runtime = "nodejs";

const VALID_SECTION_KEYS = new Set<SiteCmsSectionKey>([
  "navbar",
  "home.hero",
  "home.buildFor",
  "home.brandLogos",
  "home.customers",
  "home.solutions",
  "home.portfolio",
  "home.testimonials",
  "home.team",
  "home.faq",
  "home.contact",
  "footer",
]);

function revalidateSiteRoutes() {
  try {
    revalidateTag("site-cms", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/portfolio");
  } catch {
    // Ignore outside request lifecycle
  }
}

function errorResponse(error: unknown) {
  if (error instanceof MysqlConfigError) {
    return NextResponse.json({ ok: false, error: error.message }, { status: error.statusCode });
  }
  const code = (error as NodeJS.ErrnoException | undefined)?.code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Server filesystem is read-only here. Configure Hostinger MySQL (MYSQL_*) env vars for live CMS persistence.",
      },
      { status: 507 }
    );
  }
  return NextResponse.json(
    { ok: false, error: error instanceof Error ? error.message : "Failed to save site CMS." },
    { status: 500 }
  );
}

export async function GET() {
  const { config, source } = await readSiteCmsConfig();
  return NextResponse.json(
    { ok: true, config, source },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function PUT(request: NextRequest) {
  const session = await getRequestAdminSession(request);
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let body: {
    sectionKey?: unknown;
    payload?: unknown;
    config?: unknown;
  };
  try {
    body = (await request.json()) as {
      sectionKey?: unknown;
      payload?: unknown;
      config?: unknown;
    };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const sectionKey =
    typeof body.sectionKey === "string" && VALID_SECTION_KEYS.has(body.sectionKey as SiteCmsSectionKey)
      ? (body.sectionKey as SiteCmsSectionKey)
      : undefined;

  if (!sectionKey && !body.config) {
    return NextResponse.json(
      { ok: false, error: "Expected valid sectionKey + payload or full config object." },
      { status: 400 }
    );
  }

  const permitted = sectionKey
    ? hasAdminPermission(session, sectionKey)
    : session.isMaster;
  if (!permitted) {
    return NextResponse.json(
      { ok: false, error: "Forbidden. You do not have permission to edit this section." },
      { status: 403 }
    );
  }

  const previous = await readSiteCmsConfig();
  const prevUrls = collectCmsAssetUrls(previous.config);

  try {
    const result = await writeSiteCmsConfig(
      sectionKey ? body.payload : body.config,
      sectionKey
    );

    const { items } = await readPortfolioShowcase();
    const caseStudies = await readAllPortfolioCaseStudies(items);
    await removeOrphanedUploadIfUnused(
      prevUrls.concat(
        Object.values(caseStudies).flatMap((st) => collectCaseStudyAssetUrls(st))
      ),
      items,
      caseStudies
    );

    revalidateSiteRoutes();
    return NextResponse.json({ ok: true, config: result.config, source: result.source });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const session = await getRequestAdminSession(request);
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let body: { action?: unknown; sectionKey?: unknown };
  try {
    body = (await request.json()) as { action?: unknown; sectionKey?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  if (body.action !== "reset") {
    return NextResponse.json({ ok: false, error: "Unsupported action." }, { status: 400 });
  }

  const sectionKey =
    typeof body.sectionKey === "string" && VALID_SECTION_KEYS.has(body.sectionKey as SiteCmsSectionKey)
      ? (body.sectionKey as SiteCmsSectionKey)
      : undefined;

  const permitted = sectionKey
    ? hasAdminPermission(session, sectionKey)
    : session.isMaster;
  if (!permitted) {
    return NextResponse.json(
      { ok: false, error: "Forbidden. You do not have permission to reset this section." },
      { status: 403 }
    );
  }

  try {
    const result = await resetSiteCmsConfig(sectionKey);
    revalidateSiteRoutes();
    return NextResponse.json({ ok: true, config: result.config, source: result.source });
  } catch (error) {
    return errorResponse(error);
  }
}
