import { NextRequest, NextResponse } from "next/server";
import { PORTFOLIO_SHOWCASE_DATA, type PortfolioShowcaseItem } from "@/data/siteData";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  readPortfolioShowcase,
  removeOrphanedUploadIfUnused,
  validatePortfolioItemInput,
  writePortfolioShowcase,
} from "@/lib/portfolioStore";

export const runtime = "nodejs";

function storageErrorResponse(error: unknown) {
  const code = (error as NodeJS.ErrnoException | undefined)?.code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Server storage is read-only here. Persistent local edits require a writable Node.js server (like Hostinger Node.js Web App). You can still export JSON backups.",
      },
      { status: 507 }
    );
  }
  const message = error instanceof Error ? error.message : "Failed to save portfolio data.";
  return NextResponse.json({ ok: false, error: message }, { status: 500 });
}

export async function GET() {
  const data = await readPortfolioShowcase();
  return NextResponse.json(
    { ok: true, items: data.items, source: data.source },
    { headers: { "Cache-Control": "no-store" } }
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

  const current = await readPortfolioShowcase();
  const existingIds = new Set(current.items.map((item) => item.id));
  const validated = validatePortfolioItemInput(body, existingIds);

  if (!validated.ok) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const updated = [validated.item, ...current.items];
  try {
    await writePortfolioShowcase(updated);
    return NextResponse.json(
      { ok: true, item: validated.item, items: updated },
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

  const previous = await readPortfolioShowcase();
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
    await writePortfolioShowcase(nextItems);
    const prevAssets = previous.items.flatMap((it) => [it.image, it.logoSrc]);
    await removeOrphanedUploadIfUnused(prevAssets, nextItems);
    return NextResponse.json({ ok: true, items: nextItems });
  } catch (error) {
    return storageErrorResponse(error);
  }
}
