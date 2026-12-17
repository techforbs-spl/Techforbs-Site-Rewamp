import { NextRequest, NextResponse } from "next/server";
import {
  PDF_CHUNK_SIZE_BYTES,
  getPrivatePortfolioPdfSizeBytes,
  readActivePortfolioPdfConfig,
  readPrivatePortfolioPdfChunk,
} from "@/lib/portfolioPdfStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_CACHE_PRIVATE_HEADERS: Record<string, string> = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const requestedSlug = (searchParams.get("slug") || "")
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.pdf$/i, "");

  if (!requestedSlug) {
    return NextResponse.json(
      { ok: false, error: "Link not found or expired." },
      { status: 404, headers: NO_CACHE_PRIVATE_HEADERS }
    );
  }

  const activeConfig = await readActivePortfolioPdfConfig();
  if (requestedSlug !== activeConfig.slug) {
    return NextResponse.json(
      { ok: false, error: "This portfolio link has expired or been rotated." },
      { status: 404, headers: NO_CACHE_PRIVATE_HEADERS }
    );
  }

  const totalSize = activeConfig.fileSizeBytes || getPrivatePortfolioPdfSizeBytes();
  if (!totalSize) {
    return NextResponse.json(
      { ok: false, error: "Portfolio PDF document is currently unavailable." },
      { status: 404, headers: NO_CACHE_PRIVATE_HEADERS }
    );
  }

  const totalChunks = Math.max(1, Math.ceil(totalSize / PDF_CHUNK_SIZE_BYTES));

  if (searchParams.get("meta") === "1") {
    return NextResponse.json(
      {
        ok: true,
        displayName: activeConfig.displayName,
        size: totalSize,
        chunkSize: PDF_CHUNK_SIZE_BYTES,
        totalChunks,
        filename: "TechForbs-Company-Profile.pdf",
      },
      { status: 200, headers: NO_CACHE_PRIVATE_HEADERS }
    );
  }

  const partRaw = searchParams.get("part");
  const partIndex = partRaw === null ? 0 : Number.parseInt(partRaw, 10);
  if (!Number.isInteger(partIndex) || partIndex < 0 || partIndex >= totalChunks) {
    return NextResponse.json(
      { ok: false, error: "Invalid document chunk index." },
      { status: 400, headers: NO_CACHE_PRIVATE_HEADERS }
    );
  }

  const chunk = await readPrivatePortfolioPdfChunk(partIndex);
  if (!chunk) {
    return NextResponse.json(
      { ok: false, error: "Document chunk unavailable." },
      { status: 404, headers: NO_CACHE_PRIVATE_HEADERS }
    );
  }

  return new NextResponse(new Uint8Array(chunk.bytes), {
    status: 200,
    headers: {
      ...NO_CACHE_PRIVATE_HEADERS,
      "Content-Type": "application/octet-stream",
      "Content-Length": String(chunk.bytes.byteLength),
    },
  });
}
