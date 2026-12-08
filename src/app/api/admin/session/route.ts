import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/adminAuth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  return NextResponse.json(
    {
      ok: true,
      configured: isAdminConfigured(),
      authenticated: isAdminAuthenticated(request),
      cloudinaryConfigured: isCloudinaryConfigured(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
