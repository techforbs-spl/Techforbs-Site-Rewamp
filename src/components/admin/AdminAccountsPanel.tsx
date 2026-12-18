"use client";

import React, { useState } from "react";
import {
  ADMIN_ROLE_PRESETS,
  ALL_PERMISSION_KEYS,
  PERMISSION_GROUPS,
  getRoleDisplayLabel,
  type AdminPermissionKey,
  type AdminRoleId,
} from "@/lib/adminPermissions";
import type { PublicAdminUser } from "@/lib/adminUsersStore";
import { AdminBandHeader, AdminCard, AdminField } from "@/components/admin/AdminSharedControls";

interface AdminAccountsPanelProps {
  masterEmail: string;
  users: PublicAdminUser[];
  onUsersUpdated: (users: PublicAdminUser[], source?: "mysql" | "file") => void;
  onToast: (type: "success" | "error", text: string) => void;
}

const PERMISSION_LABEL_MAP = new Map<AdminPermissionKey, string>(
  PERMISSION_GROUPS.flatMap((g) => g.items.map((i) => [i.key, i.label] as const))
);

function generateStrongPassword(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$";
  let out = "TF@";
  for (let i = 0; i < 11; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

interface PermissionMatrixProps {
  idPrefix: string;
  selected: AdminPermissionKey[];
  onChange: (next: AdminPermissionKey[]) => void;
}

function PermissionMatrix({ idPrefix, selected, onChange }: PermissionMatrixProps) {
  const selectedSet = new Set(selected);

  const togglePermission = (key: AdminPermissionKey) => {
    if (selectedSet.has(key)) {
      onChange(selected.filter((item) => item !== key));
    } else {
      onChange([...selected, key]);
    }
  };

  const toggleGroupAll = (groupKeys: AdminPermissionKey[]) => {
    const allChecked = groupKeys.every((k) => selectedSet.has(k));
    if (allChecked) {
      const groupSet = new Set(groupKeys);
      onChange(selected.filter((k) => !groupSet.has(k)));
    } else {
      const merged = new Set<AdminPermissionKey>(selected);
      for (const k of groupKeys) merged.add(k);
      onChange(Array.from(merged));
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div className="tf-acc-quick-row">
        <span className="tf-adm-label">
          Select Section &amp; Page Permissions ({selected.length} of {ALL_PERMISSION_KEYS.length}{" "}
          enabled)
        </span>
        <div className="tf-acc-quick-pills">
          <button
            type="button"
            className="tf-adm-btn-secondary tf-adm-is-sm"
            onClick={() => onChange([...ALL_PERMISSION_KEYS])}
          >
            Select All
          </button>
          <button
            type="button"
            className="tf-adm-btn-secondary tf-adm-is-sm"
            onClick={() => onChange(["blog.manage"])}
          >
            Blog Studio Only
          </button>
          <button
            type="button"
            className="tf-adm-btn-secondary tf-adm-is-sm"
            onClick={() => onChange(["portfolio.manage", "home.portfolio"])}
          >
            Portfolio Only
          </button>
          <button
            type="button"
            className="tf-adm-btn-secondary tf-adm-is-sm"
            onClick={() =>
              onChange(ALL_PERMISSION_KEYS.filter((k) => k.startsWith("home.")))
            }
          >
            All Home Sections
          </button>
          <button
            type="button"
            className="tf-adm-btn-ghost tf-adm-is-sm"
            onClick={() => onChange([])}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="tf-acc-perm-groups">
        {PERMISSION_GROUPS.map((group) => {
          const groupKeys = group.items.map((item) => item.key);
          const groupCount = groupKeys.filter((k) => selectedSet.has(k)).length;
          const allInGroup = groupCount === groupKeys.length;
          return (
            <div key={group.id} className="tf-acc-perm-group">
              <div className="tf-acc-perm-group-head">
                <div>
                  <h4 className="tf-acc-perm-group-title">{group.title}</h4>
                  <p className="tf-acc-perm-group-sub">{group.subtitle}</p>
                </div>
                <button
                  type="button"
                  className="tf-adm-btn-ghost tf-adm-is-sm"
                  onClick={() => toggleGroupAll(groupKeys)}
                >
                  {allInGroup ? "Uncheck Group" : `Check All (${groupKeys.length})`}
                </button>
              </div>

              <div className="tf-acc-perm-list">
                {group.items.map((item) => {
                  const checked = selectedSet.has(item.key);
                  const inputId = `${idPrefix}-${item.key}`;
                  return (
                    <label
                      key={item.key}
                      htmlFor={inputId}
                      className={`tf-acc-perm-item ${checked ? "is-checked" : ""}`}
                    >
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePermission(item.key)}
                      />
                      <div>
                        <div className="tf-acc-perm-label">{item.label}</div>
                        <div className="tf-acc-perm-hint">{item.description}</div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminAccountsPanel({
  masterEmail,
  users,
  onUsersUpdated,
  onToast,
}: AdminAccountsPanelProps) {
  const [newId, setNewId] = useState("");
  const [newName, setNewName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCreatePw, setShowCreatePw] = useState(false);
  const [newRole, setNewRole] = useState<Exclude<AdminRoleId, "super_admin">>("employee");
  const [newPermissions, setNewPermissions] = useState<AdminPermissionKey[]>(
    ADMIN_ROLE_PRESETS[0].defaultPermissions
  );
  const [creating, setCreating] = useState(false);
  const [lastCreatedNote, setLastCreatedNote] = useState<{
    id: string;
    role: string;
    permissionsCount: number;
  } | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState<Exclude<AdminRoleId, "super_admin">>("employee");
  const [editPermissions, setEditPermissions] = useState<AdminPermissionKey[]>([]);
  const [editActive, setEditActive] = useState(true);
  const [editPassword, setEditPassword] = useState("");
  const [showEditPw, setShowEditPw] = useState(false);
  const [savingUser, setSavingUser] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const selectRolePreset = (roleId: Exclude<AdminRoleId, "super_admin">) => {
    setNewRole(roleId);
    const preset = ADMIN_ROLE_PRESETS.find((r) => r.id === roleId);
    if (preset) {
      setNewPermissions([...preset.defaultPermissions]);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating) return;

    const cleanId = newId.trim().toLowerCase();
    if (!cleanId || newPassword.length < 6) {
      onToast("error", "Enter a valid Account ID / Email and a password of at least 6 characters.");
      return;
    }

    setCreating(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: cleanId,
          displayName: newName.trim() || cleanId,
          password: newPassword,
          role: newRole,
          permissions: newPermissions,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        user?: PublicAdminUser;
        users?: PublicAdminUser[];
        source?: "mysql" | "file";
        error?: string;
      };
      if (!res.ok || !data.ok || !data.user) {
        throw new Error(data.error || "Unable to create account.");
      }

      if (Array.isArray(data.users)) {
        onUsersUpdated(data.users, data.source);
      }

      setLastCreatedNote({
        id: data.user.id,
        role: getRoleDisplayLabel(data.user.role),
        permissionsCount: data.user.permissions.length,
      });
      setNewId("");
      setNewName("");
      setNewPassword("");
      onToast(
        "success",
        `Account "${data.user.id}" created with ${data.user.permissions.length} permission(s).`
      );
    } catch (err) {
      onToast("error", err instanceof Error ? err.message : "Failed to create account.");
    } finally {
      setCreating(false);
    }
  };

  const startEditingUser = (user: PublicAdminUser) => {
    setConfirmDeleteId(null);
    setEditingId(user.id);
    setEditName(user.displayName);
    setEditRole(user.role);
    setEditPermissions([...user.permissions]);
    setEditActive(user.active);
    setEditPassword("");
    setShowEditPw(false);
  };

  const applyEditRolePreset = (roleId: Exclude<AdminRoleId, "super_admin">) => {
    setEditRole(roleId);
    const preset = ADMIN_ROLE_PRESETS.find((r) => r.id === roleId);
    if (preset) {
      setEditPermissions([...preset.defaultPermissions]);
    }
  };

  const handleSaveUserEdit = async (targetId: string) => {
    if (savingUser) return;
    if (editPassword.length > 0 && editPassword.length < 6) {
      onToast("error", "New password must be at least 6 characters.");
      return;
    }

    setSavingUser(true);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(targetId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: editName.trim() || targetId,
          role: editRole,
          permissions: editPermissions,
          active: editActive,
          ...(editPassword ? { password: editPassword } : {}),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        users?: PublicAdminUser[];
        source?: "mysql" | "file";
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to update account access.");
      }
      if (Array.isArray(data.users)) {
        onUsersUpdated(data.users, data.source);
      }
      setEditingId(null);
      setEditPassword("");
      onToast(
        "success",
        `Updated role & section access for "${targetId}". Live enforcement active immediately.`
      );
    } catch (err) {
      onToast("error", err instanceof Error ? err.message : "Failed to save account changes.");
    } finally {
      setSavingUser(false);
    }
  };

  const handleQuickToggleActive = async (user: PublicAdminUser) => {
    setSavingUser(true);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !user.active }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        users?: PublicAdminUser[];
        source?: "mysql" | "file";
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to toggle status.");
      }
      if (Array.isArray(data.users)) {
        onUsersUpdated(data.users, data.source);
      }
      onToast(
        "success",
        user.active
          ? `Disabled account "${user.id}" — existing sessions revoked.`
          : `Activated account "${user.id}".`
      );
    } catch (err) {
      onToast("error", err instanceof Error ? err.message : "Failed to update account status.");
    } finally {
      setSavingUser(false);
    }
  };

  const handleDeleteUser = async (targetId: string) => {
    setSavingUser(true);
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(targetId)}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        users?: PublicAdminUser[];
        source?: "mysql" | "file";
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to delete account.");
      }
      if (Array.isArray(data.users)) {
        onUsersUpdated(data.users, data.source);
      }
      if (editingId === targetId) setEditingId(null);
      onToast("success", `Deleted team account "${targetId}".`);
    } catch (err) {
      onToast("error", err instanceof Error ? err.message : "Failed to delete account.");
    } finally {
      setSavingUser(false);
    }
  };

  return (
    <div className="tf-admin-stack">
      <AdminBandHeader
        eyebrow="Super Admin · Team Credentials & Section Permissions"
        title="Account Creator & Role-Based Access Control"
        rightSlot={
          <span className="tf-adm-hint">
            Only <strong>{masterEmail}</strong> can create or modify team permissions
          </span>
        }
      />

      <AdminCard
        title="Create New Team Account"
        subtitle="Set Login ID & Password, pick a Role preset (Employee, Blog Manager, Portfolio, Custom), and check which sections/pages this account can access."
      >
        <form onSubmit={handleCreateUser} className="tf-admin-stack">
          <div className="tf-adm-grid-3">
            <AdminField
              id="acc-new-id"
              label="Account ID / Email *"
              value={newId}
              onChange={setNewId}
              placeholder="e.g. employee@techforbs.com"
              maxLength={96}
              hint="Used on the /admin sign-in screen"
            />
            <AdminField
              id="acc-new-name"
              label="Full Name / Display Label"
              value={newName}
              onChange={setNewName}
              placeholder="e.g. Karan Content Lead"
              maxLength={120}
            />
            <div className="tf-adm-field">
              <label className="tf-adm-label" htmlFor="acc-new-pw">
                Account Password *
              </label>
              <div className="tf-adm-pw-wrap">
                <input
                  id="acc-new-pw"
                  type={showCreatePw ? "text" : "password"}
                  className="tf-adm-input"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="tf-adm-pw-toggle"
                  onClick={() => setShowCreatePw((prev) => !prev)}
                >
                  {showCreatePw ? "Hide" : "Show"}
                </button>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="tf-adm-hint">Hashed with per-account scrypt salt</span>
                <button
                  type="button"
                  className="tf-adm-btn-ghost tf-adm-is-sm"
                  onClick={() => {
                    setNewPassword(generateStrongPassword());
                    setShowCreatePw(true);
                  }}
                >
                  Generate
                </button>
              </div>
            </div>
          </div>

          <div className="tf-adm-field">
            <span className="tf-adm-label">Role Preset (Click to auto-fill access)</span>
            <div className="tf-acc-role-grid">
              {ADMIN_ROLE_PRESETS.map((preset) => {
                const selected = newRole === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => selectRolePreset(preset.id)}
                    className={`tf-acc-role-card ${selected ? "is-selected" : ""}`}
                  >
                    <div className="tf-acc-role-top">
                      <span className="tf-acc-role-name">{preset.label}</span>
                      <span className="tf-adm-role-pill">{preset.badge}</span>
                    </div>
                    <span className="tf-acc-role-desc">{preset.summary}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <PermissionMatrix
            idPrefix="create-perm"
            selected={newPermissions}
            onChange={setNewPermissions}
          />

          {lastCreatedNote && (
            <div className="tf-adm-banner">
              Created <strong>{lastCreatedNote.id}</strong> ({lastCreatedNote.role} ·{" "}
              {lastCreatedNote.permissionsCount} section permission(s)). You can edit or add more
              page permissions anytime below.
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button
              type="submit"
              disabled={creating}
              className="tf-adm-btn-primary"
            >
              {creating ? "Creating Account..." : "+ Create Account & Grant Access"}
            </button>
          </div>
        </form>
      </AdminCard>

      <AdminCard
        title={`Managed Accounts & Section Permissions (${users.length + 1})`}
        subtitle="Modify which sections/pages any account can access, toggle active status, reset passwords, or revoke access immediately."
      >
        <div className="tf-acc-user-list">
          {/* Primary Master Admin (Always Protected) */}
          <div className="tf-acc-user-card">
            <div className="tf-acc-user-top">
              <div className="tf-acc-user-meta">
                <div className="tf-acc-user-title-line">
                  <span className="tf-acc-user-name">Master Super Admin</span>
                  <span className="tf-acc-user-email">{masterEmail}</span>
                  <span className="tf-adm-role-pill">SUPER ADMIN</span>
                  <span className="tf-acc-status-pill is-active">● Active</span>
                </div>
                <div className="tf-adm-hint">
                  Full unrestricted access to all pages, sections, Blog Studio, Portfolio PDF, and
                  Account Management (configured via environment password).
                </div>
              </div>
              <span className="tf-adm-chip">All {ALL_PERMISSION_KEYS.length} Modules + Users</span>
            </div>
          </div>

          {users.length === 0 ? (
            <div className="tf-adm-hint" style={{ padding: "8px 4px" }}>
              No employee or role accounts created yet. Use the form above to add your first team
              member login.
            </div>
          ) : (
            users.map((user) => {
              const isEditing = editingId === user.id;
              return (
                <div key={user.id} className="tf-acc-user-card">
                  <div className="tf-acc-user-top">
                    <div className="tf-acc-user-meta">
                      <div className="tf-acc-user-title-line">
                        <span className="tf-acc-user-name">{user.displayName}</span>
                        <span className="tf-acc-user-email">{user.id}</span>
                        <span className="tf-adm-role-pill">{getRoleDisplayLabel(user.role)}</span>
                        <span
                          className={`tf-acc-status-pill ${
                            user.active ? "is-active" : "is-inactive"
                          }`}
                        >
                          {user.active ? "● Active" : "● Disabled"}
                        </span>
                      </div>

                      <div className="tf-adm-chips" style={{ marginTop: "6px" }}>
                        {user.permissions.length === 0 ? (
                          <span className="tf-adm-hint">No section permissions selected</span>
                        ) : (
                          user.permissions.map((perm) => (
                            <span key={perm} className="tf-adm-chip">
                              {PERMISSION_LABEL_MAP.get(perm) ?? perm}
                            </span>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="tf-acc-user-actions">
                      <button
                        type="button"
                        className={isEditing ? "tf-adm-btn-secondary tf-adm-is-sm" : "tf-adm-btn-brass tf-adm-is-sm"}
                        onClick={() => (isEditing ? setEditingId(null) : startEditingUser(user))}
                      >
                        {isEditing ? "Close Editor" : "Edit Role & Sections"}
                      </button>
                      <button
                        type="button"
                        className="tf-adm-btn-ghost tf-adm-is-sm"
                        disabled={savingUser}
                        onClick={() => handleQuickToggleActive(user)}
                      >
                        {user.active ? "Disable" : "Activate"}
                      </button>
                      {confirmDeleteId === user.id ? (
                        <>
                          <button
                            type="button"
                            className="tf-adm-btn-danger tf-adm-is-sm"
                            disabled={savingUser}
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            className="tf-adm-btn-ghost tf-adm-is-sm"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="tf-adm-btn-danger tf-adm-is-sm"
                          disabled={savingUser}
                          onClick={() => setConfirmDeleteId(user.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div
                      style={{
                        paddingTop: "12px",
                        borderTop: "1px solid var(--adm-border)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                      }}
                    >
                      <div className="tf-adm-grid-3">
                        <AdminField
                          id={`edit-name-${user.id}`}
                          label="Display Name"
                          value={editName}
                          onChange={setEditName}
                          maxLength={120}
                        />
                        <div className="tf-adm-field">
                          <label className="tf-adm-label" htmlFor={`edit-role-${user.id}`}>
                            Role Label (Applying preset updates checkboxes)
                          </label>
                          <select
                            id={`edit-role-${user.id}`}
                            className="tf-adm-select"
                            value={editRole}
                            onChange={(e) =>
                              applyEditRolePreset(
                                e.target.value as Exclude<AdminRoleId, "super_admin">
                              )
                            }
                          >
                            {ADMIN_ROLE_PRESETS.map((preset) => (
                              <option key={preset.id} value={preset.id}>
                                {preset.label} ({preset.badge})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="tf-adm-field">
                          <label className="tf-adm-label" htmlFor={`edit-pw-${user.id}`}>
                            Reset Password (Optional)
                          </label>
                          <div className="tf-adm-pw-wrap">
                            <input
                              id={`edit-pw-${user.id}`}
                              type={showEditPw ? "text" : "password"}
                              className="tf-adm-input"
                              value={editPassword}
                              onChange={(e) => setEditPassword(e.target.value)}
                              placeholder="Leave blank to keep current"
                              autoComplete="new-password"
                            />
                            <button
                              type="button"
                              className="tf-adm-pw-toggle"
                              onClick={() => setShowEditPw((prev) => !prev)}
                            >
                              {showEditPw ? "Hide" : "Show"}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <label
                          htmlFor={`edit-active-${user.id}`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "12.5px",
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          <input
                            id={`edit-active-${user.id}`}
                            type="checkbox"
                            checked={editActive}
                            onChange={(e) => setEditActive(e.target.checked)}
                            style={{ accentColor: "var(--adm-blue)", width: "15px", height: "15px" }}
                          />
                          <span>Account Enabled (Uncheck to revoke access immediately)</span>
                        </label>
                      </div>

                      <PermissionMatrix
                        idPrefix={`edit-perm-${user.id}`}
                        selected={editPermissions}
                        onChange={setEditPermissions}
                      />

                      <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                        <button
                          type="button"
                          className="tf-adm-btn-ghost"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={savingUser}
                          className="tf-adm-btn-primary"
                          onClick={() => handleSaveUserEdit(user.id)}
                        >
                          {savingUser ? "Saving..." : "Save Role & Section Permissions"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </AdminCard>
    </div>
  );
}
