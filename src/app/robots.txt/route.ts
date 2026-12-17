import { NextResponse } from "next/server";
import { readActivePortfolioPdfConfig } from "@/lib/portfolioPdfStore";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

/**
 * Generates clean UTF-8 robots.txt explicitly allowing public & AI crawlers,
 * blocking admin/API/private-PDF URLs dynamically, and declaring both
 * Sitemap and LLMs-Txt locations directly per technical SEO audit requirements.
 */
export async function GET() {
  let dynamicPdfDisallows: string[] = [];
  try {
    const pdfCfg = await readActivePortfolioPdfConfig();
    if (pdfCfg?.slug) {
      const bare = pdfCfg.slug.replace(/\.pdf$/i, "");
      dynamicPdfDisallows = Array.from(
        new Set([`/${pdfCfg.slug}`, `/${pdfCfg.slug}/`, `/${bare}.pdf`])
      );
    }
  } catch {
    dynamicPdfDisallows = [];
  }

  const disallowLines = [
    "Disallow: /api/",
    "Disallow: /admin",
    "Disallow: /admin/",
    "Disallow: /blog-admin",
    "Disallow: /blog-admin/",
    "Disallow: /profile/",
    "Disallow: /Portfolio-PDF/",
    ...dynamicPdfDisallows.map((p) => `Disallow: ${p}`),
    "Disallow: /*.pdf",
    "Disallow: /*.pdf$",
  ];

  const blocks = [
    [
      "User-Agent: *",
      "Allow: /",
      "Allow: /llms.txt",
      "Allow: /llm.txt",
      ...disallowLines,
    ].join("\n"),
    "",
    [
      "User-Agent: GPTBot",
      "User-Agent: ChatGPT-User",
      "User-Agent: ClaudeBot",
      "User-Agent: PerplexityBot",
      "User-Agent: Google-Extended",
      "Allow: /",
      "Allow: /llms.txt",
      "Allow: /llm.txt",
      ...disallowLines,
    ].join("\n"),
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `LLMs-Txt: ${SITE_URL}/llms.txt`,
    `# llms-txt: ${SITE_URL}/llms.txt`,
    `# llm-txt: ${SITE_URL}/llm.txt`,
  ];

  return new NextResponse(`${blocks.join("\n")}\n`, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
