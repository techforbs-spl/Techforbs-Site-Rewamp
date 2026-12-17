import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { MysqlConfigError } from "@/lib/mysql";
import {
  readActivePortfolioPdfConfig,
  writeActivePortfolioPdfConfig,
} from "@/lib/portfolioPdfStore";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const config = await readActivePortfolioPdfConfig();
  return NextResponse.json(
    { ok: true, config },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
    }
  );
}

export async function PUT(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let body: { slug?: unknown; displayName?: unknown };
  try {
    body = (await request.json()) as { slug?: unknown; displayName?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  try {
    const previous = await readActivePortfolioPdfConfig();
    const config = await writeActivePortfolioPdfConfig({
      slug: body.slug,
      displayName: body.displayName,
    });

    try {
      revalidatePath(`/${previous.slug}`);
      revalidatePath(`/${config.slug}`);
      revalidatePath("/portfolio.pdf");
    } catch {
      // Ignore outside request context
    }

    return NextResponse.json(
      { ok: true, config },
      {
        headers: {
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow, noarchive",
        },
      }
    );
  } catch (error) {
    if (error instanceof MysqlConfigError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.statusCode }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to save private Portfolio PDF URL.",
      },
      { status: 400 }
    );
  }
}
