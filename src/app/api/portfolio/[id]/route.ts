import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { MysqlConfigError } from "@/lib/mysql";
import {
  collectCaseStudyAssetUrls,
  deletePortfolioCaseStudy,
  readAllPortfolioCaseStudies,
  readPortfolioCaseStudyById,
  readPortfolioShowcase,
  removeOrphanedUploadIfUnused,
  validateCaseStudyInput,
  validatePortfolioItemInput,
  writePortfolioCaseStudy,
  writePortfolioShowcase,
} from "@/lib/portfolioStore";

export const runtime = "nodejs";

function storageErrorResponse(error: unknown) {
  if (error instanceof MysqlConfigError) {
    return NextResponse.json({ ok: false, error: error.message }, { status: error.statusCode });
  }
  const code = (error as NodeJS.ErrnoException | undefined)?.code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Server filesystem is read-only here. Configure MySQL (MYSQL_*) environment variables for live database persistence.",
      },
      { status: 507 }
    );
  }
  const message = error instanceof Error ? error.message : "Failed to update project card.";
  return NextResponse.json({ ok: false, error: message }, { status: 500 });
}

function revalidatePortfolioRoutes(slug: string) {
  try {
    revalidateTag("portfolio", { expire: 0 });
    revalidateTag("site-cms", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${slug}`);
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

  const current = await readPortfolioShowcase();
  const idx = current.items.findIndex((item) => item.id === id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: "Project card not found." }, { status: 404 });
  }

  const existing = current.items[idx];
  const existingStudy = await readPortfolioCaseStudyById(id);
  const otherIds = new Set(current.items.filter((item) => item.id !== id).map((item) => item.id));
  const merged = { ...existing, ...body, id: existing.id };
  const validated = validatePortfolioItemInput(merged, otherIds);

  if (!validated.ok) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const updatedStudy = validateCaseStudyInput(
    body.caseStudy ?? existingStudy,
    validated.item
  );

  const nextItems = [...current.items];
  nextItems[idx] = validated.item;

  try {
    const source = await writePortfolioShowcase(nextItems);
    await writePortfolioCaseStudy(updatedStudy);
    const caseStudies = await readAllPortfolioCaseStudies(nextItems);

    const candidateUrls = [
      existing.image,
      existing.logoSrc,
      ...collectCaseStudyAssetUrls(existingStudy),
    ];
    await removeOrphanedUploadIfUnused(candidateUrls, nextItems, caseStudies);
    revalidatePortfolioRoutes(id);

    return NextResponse.json({
      ok: true,
      item: validated.item,
      caseStudy: updatedStudy,
      items: nextItems,
      caseStudies,
      source,
    });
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

  const existingStudy = await readPortfolioCaseStudyById(id);
  const nextItems = current.items.filter((item) => item.id !== id);

  try {
    const source = await writePortfolioShowcase(nextItems);
    await deletePortfolioCaseStudy(id);
    const caseStudies = await readAllPortfolioCaseStudies(nextItems);

    const candidateUrls = [
      target.image,
      target.logoSrc,
      ...collectCaseStudyAssetUrls(existingStudy),
    ];
    await removeOrphanedUploadIfUnused(candidateUrls, nextItems, caseStudies);
    revalidatePortfolioRoutes(id);

    return NextResponse.json({ ok: true, items: nextItems, caseStudies, source });
  } catch (error) {
    return storageErrorResponse(error);
  }
}
