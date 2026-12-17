import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  deleteBlogPost,
  readBlogPostsWithSource,
  removeOrphanedBlogMediaIfUnused,
  upsertBlogPost,
  validateBlogPostInput,
} from "@/lib/blogStore";
import { revalidateBlogPaths, toBlogApiErrorResponse } from "@/lib/blogApiUtils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const authed = await isAdminAuthenticated(request);
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to Blog Studio." },
      { status: 401 }
    );
  }

  try {
    const { slug: routeSlug } = await context.params;
    const { posts: existing } = await readBlogPostsWithSource();
    const current = existing.find((post) => post.slug === routeSlug);

    if (!current) {
      return NextResponse.json(
        { error: `Blog post "${routeSlug}" was not found.` },
        { status: 404 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid update payload." },
        { status: 400 }
      );
    }

    // Merge current post fields so partial actions (e.g. publish/draft toggle) stay clean
    const merged = {
      ...current,
      ...body,
    };

    const existingSlugs = new Set(existing.map((p) => p.slug));
    const validated = validateBlogPostInput(merged, existingSlugs, {
      isUpdate: true,
      currentSlug: current.slug,
    });

    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const source = await upsertBlogPost(validated.post, current.slug);
    await removeOrphanedBlogMediaIfUnused([
      current.coverImage,
      current.contentHtml,
    ]);

    const { posts: updatedPosts } = await readBlogPostsWithSource();
    revalidateBlogPaths([current.slug, validated.post.slug]);

    return NextResponse.json({
      ok: true,
      post: validated.post,
      posts: updatedPosts,
      source,
    });
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to update blog post.");
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const authed = await isAdminAuthenticated(request);
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to Blog Studio." },
      { status: 401 }
    );
  }

  try {
    const { slug: routeSlug } = await context.params;
    const result = await deleteBlogPost(routeSlug);

    if (!result.deleted) {
      return NextResponse.json(
        { error: `Blog post "${routeSlug}" was not found.` },
        { status: 404 }
      );
    }

    const { posts: remainingPosts } = await readBlogPostsWithSource();
    revalidateBlogPaths([routeSlug]);

    return NextResponse.json({
      ok: true,
      deleted: true,
      posts: remainingPosts,
      source: result.source,
    });
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to delete blog post.");
  }
}
