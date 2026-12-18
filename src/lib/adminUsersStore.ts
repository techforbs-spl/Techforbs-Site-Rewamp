import crypto from "node:crypto";
import fsp from "node:fs/promises";
import path from "node:path";
import type { RowDataPacket } from "mysql2/promise";
import {
  ALL_PERMISSION_KEYS,
  MASTER_ADMIN_EMAIL,
  normalizeRoleId,
  sanitizePermissions,
  type AdminPermissionKey,
  type AdminRoleId,
} from "@/lib/adminPermissions";
import { ensureMysqlSchema, getMysqlPool, isMysqlConfigured } from "@/lib/mysql";

export interface PublicAdminUser {
  id: string;
  displayName: string;
  role: Exclude<AdminRoleId, "super_admin">;
  permissions: AdminPermissionKey[];
  active: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface StoredAdminUser extends PublicAdminUser {
  passwordHash: string;
}

interface AdminUserRow extends RowDataPacket {
  id: string;
  display_name: string;
  role: string;
  password_hash: string;
  permissions_json: string;
  is_active: number;
  created_by: string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

const FALLBACK_USERS_FILE = path.join(process.cwd(), "data", "admin-users.json");
const SCRYPT_PREFIX = "scrypt";

export function normalizeAccountId(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.trim().toLowerCase();
}

export function validateAccountId(raw: unknown):
  | { ok: true; id: string }
  | { ok: false; error: string } {
  const id = normalizeAccountId(raw);
  if (id.length < 3 || id.length > 96) {
    return { ok: false, error: "Account ID / email must be between 3 and 96 characters." };
  }
  if (!/^[a-z0-9][a-z0-9._@+-]*$/.test(id)) {
    return {
      ok: false,
      error: "Account ID may contain letters, numbers, dots, underscores, +, -, and @.",
    };
  }
  const master = (process.env.ADMIN_EMAIL || MASTER_ADMIN_EMAIL).trim().toLowerCase();
  if (id === master || id === MASTER_ADMIN_EMAIL) {
    return {
      ok: false,
      error: `${id} is reserved for the primary Super Admin account.`,
    };
  }
  return { ok: true, id };
}

export function hashAdminPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${SCRYPT_PREFIX}:${salt}:${derived}`;
}

export function verifyHashedAdminPassword(candidate: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== SCRYPT_PREFIX) return false;
  const [, salt, hexDigest] = parts;
  if (!salt || !hexDigest) return false;

  try {
    const candidateBuf = crypto.scryptSync(candidate, salt, 64);
    const expectedBuf = Buffer.from(hexDigest, "hex");
    if (candidateBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(candidateBuf, expectedBuf);
  } catch {
    return false;
  }
}

function toPublicUser(user: StoredAdminUser): PublicAdminUser {
  return {
    id: user.id,
    displayName: user.displayName,
    role: user.role,
    permissions: user.permissions,
    active: user.active,
    createdBy: user.createdBy,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function parsePermissionsJson(raw: string): AdminPermissionKey[] {
  try {
    return sanitizePermissions(JSON.parse(raw) as unknown);
  } catch {
    return [];
  }
}

function mapRow(row: AdminUserRow): StoredAdminUser {
  const toIso = (d: Date | string) =>
    d instanceof Date ? d.toISOString() : String(d || new Date().toISOString());

  return {
    id: row.id,
    displayName: row.display_name || row.id,
    role: normalizeRoleId(row.role),
    passwordHash: row.password_hash,
    permissions: parsePermissionsJson(row.permissions_json),
    active: Boolean(row.is_active),
    createdBy: row.created_by || MASTER_ADMIN_EMAIL,
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  };
}

async function readFallbackFile(): Promise<StoredAdminUser[]> {
  try {
    const raw = await fsp.readFile(FALLBACK_USERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((u): u is StoredAdminUser => Boolean(u && typeof u === "object" && "id" in u))
      .map((u) => ({
        ...u,
        id: normalizeAccountId(u.id),
        role: normalizeRoleId(u.role),
        permissions: sanitizePermissions(u.permissions),
        active: u.active !== false,
      }));
  } catch {
    return [];
  }
}

async function writeFallbackFile(users: StoredAdminUser[]): Promise<void> {
  await fsp.mkdir(path.dirname(FALLBACK_USERS_FILE), { recursive: true });
  await fsp.writeFile(FALLBACK_USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

export async function listAdminUsers(): Promise<{
  users: PublicAdminUser[];
  source: "mysql" | "file";
}> {
  if (isMysqlConfigured()) {
    const pool = getMysqlPool();
    await ensureMysqlSchema(pool);
    const [rows] = await pool.query<AdminUserRow[]>(
      `SELECT id, display_name, role, password_hash, permissions_json, is_active, created_by, created_at, updated_at
       FROM admin_users
       ORDER BY created_at DESC`
    );
    return {
      users: rows.map((row) => toPublicUser(mapRow(row))),
      source: "mysql",
    };
  }

  const users = await readFallbackFile();
  return {
    users: users.map(toPublicUser),
    source: "file",
  };
}

export async function getAdminUserById(rawId: string): Promise<StoredAdminUser | null> {
  const id = normalizeAccountId(rawId);
  if (!id) return null;

  if (isMysqlConfigured()) {
    const pool = getMysqlPool();
    await ensureMysqlSchema(pool);
    const [rows] = await pool.query<AdminUserRow[]>(
      `SELECT id, display_name, role, password_hash, permissions_json, is_active, created_by, created_at, updated_at
       FROM admin_users
       WHERE id = ?
       LIMIT 1`,
      [id]
    );
    return rows[0] ? mapRow(rows[0]) : null;
  }

  const users = await readFallbackFile();
  return users.find((u) => u.id === id) ?? null;
}

export async function createAdminUser(input: {
  id: unknown;
  displayName?: unknown;
  password: unknown;
  role?: unknown;
  permissions?: unknown;
  createdBy?: string;
}): Promise<{ user: PublicAdminUser; source: "mysql" | "file" }> {
  const idCheck = validateAccountId(input.id);
  if (!idCheck.ok) {
    throw new Error(idCheck.error);
  }

  const password = typeof input.password === "string" ? input.password : "";
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }

  const existing = await getAdminUserById(idCheck.id);
  if (existing) {
    throw new Error(`An account with ID "${idCheck.id}" already exists.`);
  }

  const displayName =
    typeof input.displayName === "string" && input.displayName.trim().length > 0
      ? input.displayName.trim().slice(0, 120)
      : idCheck.id;
  const role = normalizeRoleId(input.role);
  const permissions = sanitizePermissions(input.permissions).filter((k) =>
    ALL_PERMISSION_KEYS.includes(k)
  );
  const passwordHash = hashAdminPassword(password);
  const createdBy = input.createdBy || MASTER_ADMIN_EMAIL;
  const nowIso = new Date().toISOString();

  if (isMysqlConfigured()) {
    const pool = getMysqlPool();
    await ensureMysqlSchema(pool);
    await pool.query(
      `INSERT INTO admin_users (id, display_name, role, password_hash, permissions_json, is_active, created_by)
       VALUES (?, ?, ?, ?, ?, 1, ?)`,
      [idCheck.id, displayName, role, passwordHash, JSON.stringify(permissions), createdBy]
    );
    const created = await getAdminUserById(idCheck.id);
    if (!created) {
      throw new Error("Account created but failed to read back record.");
    }
    return { user: toPublicUser(created), source: "mysql" };
  }

  const users = await readFallbackFile();
  const nextRecord: StoredAdminUser = {
    id: idCheck.id,
    displayName,
    role,
    passwordHash,
    permissions,
    active: true,
    createdBy,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  await writeFallbackFile([nextRecord, ...users]);
  return { user: toPublicUser(nextRecord), source: "file" };
}

export async function updateAdminUser(
  rawId: string,
  patch: {
    displayName?: unknown;
    role?: unknown;
    permissions?: unknown;
    password?: unknown;
    active?: unknown;
  }
): Promise<{ user: PublicAdminUser; source: "mysql" | "file" }> {
  const existing = await getAdminUserById(rawId);
  if (!existing) {
    throw new Error(`Account "${rawId}" was not found.`);
  }

  const displayName =
    typeof patch.displayName === "string" && patch.displayName.trim().length > 0
      ? patch.displayName.trim().slice(0, 120)
      : existing.displayName;
  const role = patch.role !== undefined ? normalizeRoleId(patch.role) : existing.role;
  const permissions =
    patch.permissions !== undefined ? sanitizePermissions(patch.permissions) : existing.permissions;
  const active = typeof patch.active === "boolean" ? patch.active : existing.active;

  let passwordHash = existing.passwordHash;
  if (typeof patch.password === "string" && patch.password.length > 0) {
    if (patch.password.length < 6) {
      throw new Error("New password must be at least 6 characters long.");
    }
    passwordHash = hashAdminPassword(patch.password);
  }

  if (isMysqlConfigured()) {
    const pool = getMysqlPool();
    await ensureMysqlSchema(pool);
    await pool.query(
      `UPDATE admin_users
       SET display_name = ?, role = ?, password_hash = ?, permissions_json = ?, is_active = ?
       WHERE id = ?`,
      [displayName, role, passwordHash, JSON.stringify(permissions), active ? 1 : 0, existing.id]
    );
    const updated = await getAdminUserById(existing.id);
    if (!updated) {
      throw new Error("Account update failed.");
    }
    return { user: toPublicUser(updated), source: "mysql" };
  }

  const users = await readFallbackFile();
  const updatedRecord: StoredAdminUser = {
    ...existing,
    displayName,
    role,
    passwordHash,
    permissions,
    active,
    updatedAt: new Date().toISOString(),
  };
  await writeFallbackFile(users.map((u) => (u.id === existing.id ? updatedRecord : u)));
  return { user: toPublicUser(updatedRecord), source: "file" };
}

export async function deleteAdminUser(rawId: string): Promise<{
  deleted: boolean;
  source: "mysql" | "file";
}> {
  const id = normalizeAccountId(rawId);
  if (!id) return { deleted: false, source: isMysqlConfigured() ? "mysql" : "file" };

  if (isMysqlConfigured()) {
    const pool = getMysqlPool();
    await ensureMysqlSchema(pool);
    const [result] = await pool.query("DELETE FROM admin_users WHERE id = ?", [id]);
    const affected = (result as { affectedRows?: number }).affectedRows ?? 0;
    return { deleted: affected > 0, source: "mysql" };
  }

  const users = await readFallbackFile();
  const next = users.filter((u) => u.id !== id);
  await writeFallbackFile(next);
  return { deleted: next.length !== users.length, source: "file" };
}
