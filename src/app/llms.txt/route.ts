import { NextResponse } from "next/server";
import { buildLlmsTxtContent } from "@/lib/llmsTxt";

export const dynamic = "force-dynamic";

export async function GET() {
  const body = await buildLlmsTxtContent();
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
