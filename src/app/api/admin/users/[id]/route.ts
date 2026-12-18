import { NextRequest, NextResponse } from "next/server";
import { requireAdminPermission } from "@/lib/adminAuth";
import {
  deleteAdminUser,
  listAdminUsers,
  updateAdminUser,
} from "@/lib/adminUsersStore";
import { MysqlConfigError } from "@/lib/mysql";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminPermission(request, "master");
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const decodedId = decodeURIComponent(id);

  let body: {
    displayName?: unknown;
    role?: unknown;
    permissions?: unknown;
    password?: unknown;
    active?: unknown;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  try {
    const updated = await updateAdminUser(decodedId, body);
    const { users, source } = await listAdminUsers();
    return NextResponse.json({
      ok: true,
      user: updated.user,
      users,
      source,
    });
  } catch (error) {
    if (error instanceof MysqlConfigError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Unable to update account." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminPermission(request, "master");
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const decodedId = decodeURIComponent(id);

  try {
    const res = await deleteAdminUser(decodedId);
    if (!res.deleted) {
      return NextResponse.json({ ok: false, error: "Account not found." }, { status: 404 });
    }
    const { users, source } = await listAdminUsers();
    return NextResponse.json({ ok: true, deleted: true, users, source });
  } catch (error) {
    if (error instanceof MysqlConfigError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Unable to delete account." },
      { status: 500 }
    );
  }
}
