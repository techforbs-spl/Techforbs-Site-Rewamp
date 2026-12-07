import { NextRequest, NextResponse } from "next/server";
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
          "Server storage is read-only here. Persistent local edits require a writable Node.js server (like Hostinger Node.js Web App).",
      },
      { status: 507 }
    );
  }
  const message = error instanceof Error ? error.message : "Failed to update project card.";
  return NextResponse.json({ ok: false, error: message }, { status: 500 });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const current = await readPortfolioShowcase();
  const idx = current.items.findIndex((item) => item.id === id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: "Project card not found." }, { status: 404 });
  }

  const existing = current.items[idx];
  const otherIds = new Set(current.items.filter((item) => item.id !== id).map((item) => item.id));
  const merged = { ...existing, ...body, id: existing.id };
  const validated = validatePortfolioItemInput(merged, otherIds);

  if (!validated.ok) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const nextItems = [...current.items];
  nextItems[idx] = validated.item;

  try {
    await writePortfolioShowcase(nextItems);
    await removeOrphanedUploadIfUnused([existing.image, existing.logoSrc], nextItems);
    return NextResponse.json({ ok: true, item: validated.item, items: nextItems });
  } catch (error) {
    return storageErrorResponse(error);
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  const current = await readPortfolioShowcase();
  const target = current.items.find((item) => item.id === id);
  if (!target) {
    return NextResponse.json({ ok: false, error: "Project card not found." }, { status: 404 });
  }

  const nextItems = current.items.filter((item) => item.id !== id);
  try {
    await writePortfolioShowcase(nextItems);
    await removeOrphanedUploadIfUnused([target.image, target.logoSrc], nextItems);
    return NextResponse.json({ ok: true, items: nextItems });
  } catch (error) {
    return storageErrorResponse(error);
  }
}
