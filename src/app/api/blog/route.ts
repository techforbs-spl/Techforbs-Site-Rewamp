import { NextRequest, NextResponse } from "next/server";
import { getRequestAdminSession, requireAdminPermission } from "@/lib/adminAuth";
import { hasAdminPermission } from "@/lib/adminPermissions";
import {
  readBlogPostsWithSource,
  resetBlogPosts,
  saveAllBlogPosts,
  upsertBlogPost,
  validateBlogPostInput,
} from "@/lib/blogStore";
import type { BlogPost } from "@/data/blogPosts";
import { revalidateBlogPaths, toBlogApiErrorResponse } from "@/lib/blogApiUtils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const session = await getRequestAdminSession(request);
    const authed = hasAdminPermission(session, "blog.manage");
    const { posts, source } = await readBlogPostsWithSource();
    const visiblePosts = authed
      ? posts
      : posts.filter((post) => (post.status ?? "published") === "published");

    return NextResponse.json(
      { posts: visiblePosts, source },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to load blog posts.");
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminPermission(request, "blog.manage");
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (body && body.action === "reset") {
      const { posts, source } = await resetBlogPosts();
      revalidateBlogPaths(posts.map((p) => p.slug));
      return NextResponse.json({ ok: true, posts, source });
    }

    const { posts: existing } = await readBlogPostsWithSource();
    const existingSlugs = new Set(existing.map((p) => p.slug));
    const validated = validateBlogPostInput(body, existingSlugs, {
      isUpdate: false,
    });

    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const source = await upsertBlogPost(validated.post);
    const { posts: updatedPosts } = await readBlogPostsWithSource();

    revalidateBlogPaths([validated.post.slug]);

    return NextResponse.json(
      {
        ok: true,
        post: validated.post,
        posts: updatedPosts,
        source,
      },
      { status: 201 }
    );
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to save blog post.");
  }
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminPermission(request, "blog.manage");
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json().catch(() => null)) as {
      slugs?: unknown;
    } | null;

    if (!body || !Array.isArray(body.slugs)) {
      return NextResponse.json(
        { error: "Expected slugs array to reorder blog posts." },
        { status: 400 }
      );
    }

    const { posts: existing } = await readBlogPostsWithSource();
    const bySlug = new Map(existing.map((p) => [p.slug, p]));
    const reordered: BlogPost[] = [];
    const seen = new Set<string>();

    for (const rawSlug of body.slugs) {
      if (typeof rawSlug !== "string") continue;
      const found = bySlug.get(rawSlug);
      if (found && !seen.has(found.slug)) {
        seen.add(found.slug);
        reordered.push(found);
      }
    }
    for (const post of existing) {
      if (!seen.has(post.slug)) reordered.push(post);
    }

    const source = await saveAllBlogPosts(reordered);
    revalidateBlogPaths(reordered.map((p) => p.slug));

    return NextResponse.json({ ok: true, posts: reordered, source });
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to save blog post order.");
  }
}
