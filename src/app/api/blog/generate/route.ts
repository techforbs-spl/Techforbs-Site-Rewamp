import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  VALID_DETAIL_TEMPLATE_IDS,
  type BlogDetailTemplateId,
} from "@/data/blogTemplates";
import { generateOriginalBlogDraft } from "@/lib/blogGenerator";
import { readBlogPostsWithSource, upsertBlogPost } from "@/lib/blogStore";
import { revalidateBlogPaths, toBlogApiErrorResponse } from "@/lib/blogApiUtils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  const authed = isAdminAuthenticated(request);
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

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid auto-generator request payload." },
        { status: 400 }
      );
    }

    const category =
      typeof body.category === "string" && body.category.trim()
        ? body.category.trim().slice(0, 80)
        : "AI & Automation";
    const topic =
      typeof body.topic === "string" && body.topic.trim()
        ? body.topic.trim().slice(0, 200)
        : "";
    if (topic.length < 4) {
      return NextResponse.json(
        { error: "Please choose or enter a blog topic (at least 4 characters)." },
        { status: 400 }
      );
    }

    const domainAnswer =
      typeof body.domainAnswer === "string" ? body.domainAnswer.trim().slice(0, 140) : "";
    const audience =
      typeof body.audience === "string" ? body.audience.trim().slice(0, 120) : "";
    const format =
      typeof body.format === "string" ? body.format.trim().slice(0, 120) : "";
    const tone =
      typeof body.tone === "string" ? body.tone.trim().slice(0, 120) : "";
    const customKeywords =
      typeof body.customKeywords === "string" ? body.customKeywords.trim().slice(0, 200) : "";
    const author =
      typeof body.author === "string" && body.author.trim()
        ? body.author.trim().slice(0, 100)
        : "TechForbs Editorial";

    const rawTemplate =
      typeof body.templateId === "string"
        ? (body.templateId.trim() as BlogDetailTemplateId)
        : "magazine-toc";
    const templateId: BlogDetailTemplateId = VALID_DETAIL_TEMPLATE_IDS.has(rawTemplate)
      ? rawTemplate
      : "magazine-toc";

    const { posts: existing } = await readBlogPostsWithSource();
    const existingSlugs = new Set(existing.map((p) => p.slug));

    const generated = await generateOriginalBlogDraft(
      {
        category,
        topic,
        domainAnswer,
        audience,
        format,
        tone,
        customKeywords,
        templateId,
        author,
      },
      existingSlugs
    );

    const source = await upsertBlogPost(generated.post);
    const { posts: updatedPosts } = await readBlogPostsWithSource();
    revalidateBlogPaths([generated.post.slug]);

    return NextResponse.json(
      {
        ok: true,
        post: generated.post,
        posts: updatedPosts,
        source,
        originalityScore: generated.originalityScore,
        matchedOverlapCount: generated.matchedOverlapCount,
        sourcesAnalyzed: generated.researchBrief.sources.length,
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return toBlogApiErrorResponse(
      error,
      "Failed to research sources and generate blog article."
    );
  }
}
