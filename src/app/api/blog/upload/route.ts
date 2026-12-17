import path from "node:path";
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { normalizeBlogSlug, saveBlogUploadedMedia } from "@/lib/blogStore";
import { toBlogApiErrorResponse } from "@/lib/blogApiUtils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const EXT_BY_MIME: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
  "image/svg+xml": ".svg",
};

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated(request);
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to upload blog media." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please attach an image file under the 'file' field." },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "Uploaded image file is empty." },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Image must be 5 MB or smaller." },
        { status: 413 }
      );
    }

    const mimeType = file.type.toLowerCase();
    const rawExt = path.extname(file.name).toLowerCase();
    const ext = EXT_BY_MIME[mimeType] || (MIME_BY_EXT[rawExt] ? rawExt : "");

    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported format. Please upload PNG, JPG, WEBP, AVIF, GIF, or SVG." },
        { status: 400 }
      );
    }

    const resolvedMime = EXT_BY_MIME[mimeType] ? mimeType : MIME_BY_EXT[ext];
    const kindRaw = formData.get("kind");
    const kindPrefix =
      typeof kindRaw === "string" && kindRaw.trim()
        ? normalizeBlogSlug(kindRaw).slice(0, 32)
        : "blog-media";

    const randomHex = crypto.randomBytes(4).toString("hex");
    const filename = `${kindPrefix || "blog-media"}-${Date.now()}-${randomHex}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    const url = await saveBlogUploadedMedia(filename, resolvedMime, bytes);

    return NextResponse.json({
      ok: true,
      url,
      filename,
      sizeBytes: bytes.length,
    });
  } catch (error) {
    return toBlogApiErrorResponse(error, "Failed to upload blog media.");
  }
}
