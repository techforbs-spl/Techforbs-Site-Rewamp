import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminPermission } from "@/lib/adminAuth";
import { MysqlConfigError } from "@/lib/mysql";
import { sanitizeSlug, saveUploadedMedia } from "@/lib/portfolioStore";

export const runtime = "nodejs";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB (safe for MySQL LONGBLOB & serverless requests)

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
  const auth = await requireAdminPermission(request, [
    "portfolio.manage",
    "navbar",
    "footer",
    "home.hero",
    "home.buildFor",
    "home.brandLogos",
    "home.customers",
    "home.solutions",
    "home.portfolio",
    "home.testimonials",
    "home.team",
    "home.faq",
    "home.contact",
  ]);
  if (!auth.ok) return auth.response;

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
      { ok: false, error: "Image must be between 1 byte and 5 MB." },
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

  const baseName =
    sanitizeSlug(path.basename(file.name || "asset", path.extname(file.name || ""))) ||
    "upload";
  const finalName = `${Date.now()}-${baseName.slice(0, 32)}.${ext}`;
  const mimeType =
    file.type ||
    (ext === "svg" ? "image/svg+xml" : ext === "jpg" ? "image/jpeg" : `image/${ext}`);

  try {
    const buf = Buffer.from(await file.arrayBuffer());
    const provider = await saveUploadedMedia(finalName, mimeType, buf);

    return NextResponse.json(
      {
        ok: true,
        url: `/api/portfolio/media/${finalName}`,
        filename: finalName,
        provider,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof MysqlConfigError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.statusCode }
      );
    }
    const code = (error as NodeJS.ErrnoException | undefined)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Server filesystem is read-only here. Configure Hostinger MySQL (MYSQL_*) env vars to store uploaded images in MySQL.",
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
