import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  CloudinaryError,
  getCloudinaryConfig,
  uploadImageToCloudinary,
} from "@/lib/cloudinary";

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

  const config = getCloudinaryConfig();
  if (!config) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Cloudinary upload is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in environment variables.",
      },
      { status: 503 }
    );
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

  const kindRaw = formData.get("kind");
  const folder =
    kindRaw === "logo" ? `${config.folder.replace(/\/+$/, "")}/logos` : config.folder;

  try {
    const buf = Buffer.from(await file.arrayBuffer());
    const uploaded = await uploadImageToCloudinary(buf, {
      filename: file.name || `upload.${ext}`,
      mimeType: file.type || `image/${ext === "jpg" ? "jpeg" : ext}`,
      folder,
    });

    return NextResponse.json(
      {
        ok: true,
        url: uploaded.secureUrl,
        publicId: uploaded.publicId,
        width: uploaded.width,
        height: uploaded.height,
        provider: "cloudinary",
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof CloudinaryError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.statusCode }
      );
    }
    return NextResponse.json(
      { ok: false, error: "Failed to upload image to Cloudinary." },
      { status: 502 }
    );
  }
}
