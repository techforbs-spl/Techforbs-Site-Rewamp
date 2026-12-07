import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getPortfolioUploadsDir, sanitizeSlug } from "@/lib/portfolioStore";

export const runtime = "nodejs";

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB

const MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};

const ALLOWED_EXTS = new Set(["png", "jpg", "jpeg", "webp", "avif", "svg"]);

export async function POST(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Expected multipart form-data upload." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "No image file provided." }, { status: 400 });
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Image must be between 1 byte and 8 MB." },
      { status: 400 }
    );
  }

  const rawExt = path.extname(file.name || "").replace(/^\./, "").toLowerCase();
  const extFromMime = MIME_TO_EXT[file.type.toLowerCase()];
  const ext = extFromMime || (ALLOWED_EXTS.has(rawExt) ? rawExt : "");

  if (!ext || !ALLOWED_EXTS.has(ext)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unsupported file format. Upload PNG, JPG, WebP, AVIF, or SVG.",
      },
      { status: 400 }
    );
  }

  const baseName = sanitizeSlug(path.basename(file.name || "asset", path.extname(file.name || ""))) || "upload";
  const finalName = `${Date.now()}-${baseName.slice(0, 32)}.${ext}`;
  const uploadsDir = getPortfolioUploadsDir();

  try {
    await fs.mkdir(uploadsDir, { recursive: true });
    const buf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadsDir, finalName), buf);
    return NextResponse.json(
      { ok: true, url: `/api/portfolio/media/${finalName}`, filename: finalName },
      { status: 201 }
    );
  } catch (error) {
    const code = (error as NodeJS.ErrnoException | undefined)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Server filesystem is read-only here. Upload images on a writable Node.js host (like Hostinger) or paste an existing image URL.",
        },
        { status: 507 }
      );
    }
    return NextResponse.json(
      { ok: false, error: "Failed to save uploaded image." },
      { status: 500 }
    );
  }
}
