import { NextRequest, NextResponse } from "next/server";
import { getMasterAdminEmail, requireAdminPermission } from "@/lib/adminAuth";
import { createAdminUser, listAdminUsers } from "@/lib/adminUsersStore";
import { MysqlConfigError } from "@/lib/mysql";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireAdminPermission(request, "master");
  if (!auth.ok) return auth.response;

  try {
    const { users, source } = await listAdminUsers();
    return NextResponse.json(
      {
        ok: true,
        masterEmail: getMasterAdminEmail(),
        users,
        source,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    if (error instanceof MysqlConfigError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Failed to load accounts." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminPermission(request, "master");
  if (!auth.ok) return auth.response;

  let body: {
    id?: unknown;
    email?: unknown;
    displayName?: unknown;
    password?: unknown;
    role?: unknown;
    permissions?: unknown;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  try {
    const created = await createAdminUser({
      id: body.email ?? body.id,
      displayName: body.displayName,
      password: body.password,
      role: body.role,
      permissions: body.permissions,
      createdBy: auth.session.id,
    });
    const { users, source } = await listAdminUsers();

    return NextResponse.json(
      {
        ok: true,
        user: created.user,
        users,
        source,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof MysqlConfigError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Unable to create account." },
      { status: 400 }
    );
  }
}
