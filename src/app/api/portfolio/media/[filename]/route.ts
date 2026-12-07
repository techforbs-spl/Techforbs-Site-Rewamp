import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getPortfolioUploadsDir } from "@/lib/portfolioStore";

export const runtime = "nodejs";

const SAFE_FILENAME_RE = /^[a-z0-9][a-z0-9._-]*\.(png|jpe?g|webp|avif|svg)$/i;

const EXT_TO_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  svg: "image/svg+xml",
};

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!SAFE_FILENAME_RE.test(filename)) {
    return NextResponse.json({ ok: false, error: "Invalid filename." }, { status: 400 });
  }

  const ext = path.extname(filename).replace(/^\./, "").toLowerCase();
  const contentType = EXT_TO_MIME[ext] || "application/octet-stream";
  const filePath = path.join(getPortfolioUploadsDir(), filename);

  try {
    const data = await fs.readFile(filePath);
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        ...(ext === "svg" ? { "Content-Security-Policy": "sandbox" } : {}),
      },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Image not found." }, { status: 404 });
  }
}
