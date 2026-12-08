import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { CloudinaryError } from "@/lib/cloudinary";
import {
  readPortfolioShowcase,
  removeOrphanedUploadIfUnused,
  validatePortfolioItemInput,
  writePortfolioShowcase,
} from "@/lib/portfolioStore";

export const runtime = "nodejs";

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
  const message = error instanceof Error ? error.message : "Failed to update project card.";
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

  const current = await readPortfolioShowcase({ fresh: true });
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
    const source = await writePortfolioShowcase(nextItems);
    await removeOrphanedUploadIfUnused(
      [existing.image, existing.logoSrc],
      nextItems,
      [existing.imagePublicId, existing.logoPublicId]
    );
    invalidatePortfolioCaches();
    return NextResponse.json({ ok: true, item: validated.item, items: nextItems, source });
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
  const current = await readPortfolioShowcase({ fresh: true });
  const target = current.items.find((item) => item.id === id);
  if (!target) {
    return NextResponse.json({ ok: false, error: "Project card not found." }, { status: 404 });
  }

  const nextItems = current.items.filter((item) => item.id !== id);
  try {
    const source = await writePortfolioShowcase(nextItems);
    await removeOrphanedUploadIfUnused(
      [target.image, target.logoSrc],
      nextItems,
      [target.imagePublicId, target.logoPublicId]
    );
    invalidatePortfolioCaches();
    return NextResponse.json({ ok: true, items: nextItems, source });
  } catch (error) {
    return storageErrorResponse(error);
  }
}
