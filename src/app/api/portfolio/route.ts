import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { PORTFOLIO_SHOWCASE_DATA, type PortfolioShowcaseItem } from "@/data/siteData";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { CloudinaryError } from "@/lib/cloudinary";
import {
  readPortfolioShowcase,
  removeOrphanedUploadIfUnused,
  validatePortfolioItemInput,
  writePortfolioShowcase,
} from "@/lib/portfolioStore";

export const runtime = "nodejs";

const PUBLIC_CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
  "Access-Control-Max-Age": "86400",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: PUBLIC_CORS_HEADERS,
  });
}

function storageErrorResponse(error: unknown) {
  if (error instanceof CloudinaryError) {
    return NextResponse.json({ ok: false, error: error.message }, { status: error.statusCode });
  }
  const code = (error as NodeJS.ErrnoException | undefined)?.code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Server filesystem is read-only here. Configure Cloudinary env vars (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) for cloud persistence on Vercel.",
      },
      { status: 507 }
    );
  }
  const message = error instanceof Error ? error.message : "Failed to save portfolio data.";
  return NextResponse.json({ ok: false, error: message }, { status: 500 });
}

function invalidatePortfolioCaches() {
  try {
    revalidateTag("portfolio-showcase", "max");
    revalidatePath("/portfolio");
  } catch {
    // Ignore outside Next request lifecycle
  }
}

export async function GET(request: NextRequest) {
  const fresh = request.nextUrl.searchParams.get("fresh") === "1" || isAdminAuthenticated(request);
  const data = await readPortfolioShowcase({ fresh });
  return NextResponse.json(
    { ok: true, items: data.items, source: data.source },
    {
      headers: {
        ...PUBLIC_CORS_HEADERS,
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const current = await readPortfolioShowcase({ fresh: true });
  const existingIds = new Set(current.items.map((item) => item.id));
  const validated = validatePortfolioItemInput(body, existingIds);

  if (!validated.ok) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const updated = [validated.item, ...current.items];
  try {
    const source = await writePortfolioShowcase(updated);
    invalidatePortfolioCaches();
    return NextResponse.json(
      { ok: true, item: validated.item, items: updated, source },
      { status: 201 }
    );
  } catch (error) {
    return storageErrorResponse(error);
  }
}

export async function PUT(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let body: { action?: string; items?: unknown[] };
  try {
    body = (await request.json()) as { action?: string; items?: unknown[] };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const previous = await readPortfolioShowcase({ fresh: true });
  let nextItems: PortfolioShowcaseItem[];

  if (body.action === "reset") {
    nextItems = PORTFOLIO_SHOWCASE_DATA.map((item) => ({
      ...item,
      logoMode: "white-filter",
    }));
  } else if (Array.isArray(body.items)) {
    const validatedList: PortfolioShowcaseItem[] = [];
    const seenIds = new Set<string>();
    for (const rawEntry of body.items) {
      const checked = validatePortfolioItemInput(rawEntry, seenIds);
      if (!checked.ok) {
        return NextResponse.json({ ok: false, error: checked.error }, { status: 400 });
      }
      seenIds.add(checked.item.id);
      validatedList.push(checked.item);
    }
    nextItems = validatedList;
  } else {
    return NextResponse.json(
      { ok: false, error: "Expected items array or reset action." },
      { status: 400 }
    );
  }

  try {
    const source = await writePortfolioShowcase(nextItems);
    const prevAssets = previous.items.flatMap((it) => [it.image, it.logoSrc]);
    const prevPublicIds = previous.items.flatMap((it) => [
      it.imagePublicId,
      it.logoPublicId,
    ]);
    await removeOrphanedUploadIfUnused(prevAssets, nextItems, prevPublicIds);
    invalidatePortfolioCaches();
    return NextResponse.json({ ok: true, items: nextItems, source });
  } catch (error) {
    return storageErrorResponse(error);
  }
}
