import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { MysqlConfigError } from "@/lib/mysql";

/**
 * Revalidates public blog index, individual post slugs, and dynamic sitemap.
 */
export function revalidateBlogPaths(slugs: Array<string | undefined>): void {
  revalidateTag("blog", "max");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");

  const seen = new Set<string>();
  for (const slug of slugs) {
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    revalidatePath(`/blog/${slug}`);
  }
}

/**
 * Maps storage and MySQL errors cleanly to HTTP JSON responses.
 */
export function toBlogApiErrorResponse(
  error: unknown,
  fallbackMessage: string
): NextResponse {
  if (error instanceof MysqlConfigError) {
    return NextResponse.json({ error: error.message }, { status: 503 });
  }

  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";

  if (code === "EROFS" || code === "EACCES") {
    return NextResponse.json(
      {
        error:
          "Server filesystem is read-only. Configure MySQL environment variables to persist changes.",
      },
      { status: 507 }
    );
  }

  console.error(`[blog-api] ${fallbackMessage}:`, error);
  return NextResponse.json({ error: fallbackMessage }, { status: 500 });
}
