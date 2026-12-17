import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  readBlogPostsWithSource,
  resetBlogPosts,
  upsertBlogPost,
  validateBlogPostInput,
} from "@/lib/blogStore";
import { revalidateBlogPaths, toBlogApiErrorResponse } from "@/lib/blogApiUtils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const authed = await isAdminAuthenticated(request);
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
  const authed = await isAdminAuthenticated(request);
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to Blog Studio." },
      { status: 401 }
    );
  }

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
