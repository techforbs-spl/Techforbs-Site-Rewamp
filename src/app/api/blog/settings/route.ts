import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  VALID_INDEX_TEMPLATE_IDS,
  type BlogIndexTemplateId,
} from "@/data/blogTemplates";
import { readBlogPageSettings, saveBlogPageSettings } from "@/lib/blogStore";
import { toBlogApiErrorResponse } from "@/lib/blogApiUtils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const settings = await readBlogPageSettings();
    return NextResponse.json(
      { ok: true, settings },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to load blog page settings.");
  }
}

export async function PATCH(request: NextRequest) {
  const authed = isAdminAuthenticated(request);
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to update blog page settings." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid settings payload." },
        { status: 400 }
      );
    }

    const rawTemplate =
      typeof body.indexTemplate === "string"
        ? (body.indexTemplate.trim() as BlogIndexTemplateId)
        : "classic-grid";
    if (!VALID_INDEX_TEMPLATE_IDS.has(rawTemplate)) {
      return NextResponse.json(
        { error: "Unsupported /blog listing template selected." },
        { status: 400 }
      );
    }

    const featuredSlug =
      typeof body.featuredSlug === "string" ? body.featuredSlug.trim() : undefined;

    const { settings, source } = await saveBlogPageSettings({
      indexTemplate: rawTemplate,
      featuredSlug,
    });

    revalidatePath("/blog");

    return NextResponse.json(
      { ok: true, settings, source },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to save blog page settings.");
  }
}
