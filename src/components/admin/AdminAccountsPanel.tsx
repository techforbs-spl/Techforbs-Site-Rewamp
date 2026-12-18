"use client";

import React, { useMemo, useState } from "react";
import {
  ADMIN_ROLE_PRESETS,
  ALL_PERMISSION_KEYS,
  PERMISSION_GROUPS,
  getRoleDisplayLabel,
  type AdminPermissionKey,
  type AdminRoleId,
} from "@/lib/adminPermissions";
import type { PublicAdminUser } from "@/lib/adminUsersStore";
import { AdminCard, AdminField } from "@/components/admin/AdminSharedControls";

interface AdminAccountsPanelProps {
  masterEmail: string;
  users: PublicAdminUser[];
  onUsersUpdated: (users: PublicAdminUser[], source?: "mysql" | "file") => void;
  onToast: (type: "success" | "error", text: string) => void;
}

const PERMISSION_LABEL_MAP = new Map<AdminPermissionKey, string>(
  PERMISSION_GROUPS.flatMap((g) => g.items.map((i) => [i.key, i.label] as const))
);

function initialsFrom(name: string): string {
  const parts = name.trim().split(/[\s@.]+/).filter(Boolean);
  if (parts.length === 0) return "TF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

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

  const renderPermissionGroup = (group: (typeof PERMISSION_GROUPS)[number]) => {
    const groupKeys = group.items.map((item) => item.key);
    const groupCount = groupKeys.filter((k) => selectedSet.has(k)).length;
    const allInGroup = groupCount === groupKeys.length;
    return (
      <div key={group.id} className="tf-acc-perm-group">
        <div className="tf-acc-perm-group-head">
          <h4 className="tf-acc-perm-group-title">{group.title}</h4>
          <button
            type="button"
            className="tf-adm-btn-ghost tf-adm-is-sm"
            onClick={() => toggleGroupAll(groupKeys)}
          >
            {allInGroup ? "None" : `All (${groupKeys.length})`}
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
                title={item.description}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => togglePermission(item.key)}
                />
                <span className="tf-acc-perm-label">{item.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div className="tf-acc-quick-row">
        <span className="tf-adm-label">
          Permissions ({selected.length}/{ALL_PERMISSION_KEYS.length})
        </span>
        <div className="tf-acc-quick-pills">
          <button
            type="button"
            className="tf-adm-btn-secondary tf-adm-is-sm"
            onClick={() => onChange([...ALL_PERMISSION_KEYS])}
          >
            All
          </button>
          <button
            type="button"
            className="tf-adm-btn-secondary tf-adm-is-sm"
            onClick={() => onChange(["blog.manage"])}
          >
            Blog Only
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
            Home Sections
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
        <div className="tf-acc-perm-col">
          {PERMISSION_GROUPS.filter((g) => g.items.length > 4).map(renderPermissionGroup)}
        </div>
        <div className="tf-acc-perm-col">
          {PERMISSION_GROUPS.filter((g) => g.items.length <= 4).map(renderPermissionGroup)}
        </div>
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
  const [panelMode, setPanelMode] = useState<"directory" | "create" | "edit">("directory");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "disabled">("all");
  const [query, setQuery] = useState("");

  // Create fields
  const [newId, setNewId] = useState("");
  const [newName, setNewName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCreatePw, setShowCreatePw] = useState(false);
  const [newRole, setNewRole] = useState<Exclude<AdminRoleId, "super_admin">>("employee");
  const [newPermissions, setNewPermissions] = useState<AdminPermissionKey[]>(
    ADMIN_ROLE_PRESETS[0].defaultPermissions
  );
  const [creating, setCreating] = useState(false);

  // Edit fields
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState<Exclude<AdminRoleId, "super_admin">>("employee");
  const [editPermissions, setEditPermissions] = useState<AdminPermissionKey[]>([]);
  const [editActive, setEditActive] = useState(true);
  const [editPassword, setEditPassword] = useState("");
  const [showEditPw, setShowEditPw] = useState(false);
  const [savingUser, setSavingUser] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (statusFilter === "active" && !u.active) return false;
      if (statusFilter === "disabled" && u.active) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q) ||
        getRoleDisplayLabel(u.role).toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter, users]);

  const showMaster =
    statusFilter !== "disabled" &&
    (!query.trim() ||
      masterEmail.toLowerCase().includes(query.trim().toLowerCase()) ||
      "master super admin".includes(query.trim().toLowerCase()));

  const activeCount = users.filter((u) => u.active).length + 1;
  const disabledCount = users.filter((u) => !u.active).length;

  const selectRolePreset = (roleId: Exclude<AdminRoleId, "super_admin">) => {
    setNewRole(roleId);
    const preset = ADMIN_ROLE_PRESETS.find((r) => r.id === roleId);
    if (preset) {
      setNewPermissions([...preset.defaultPermissions]);
    }
  };

  const openCreateView = () => {
    setNewId("");
    setNewName("");
    setNewPassword("");
    setShowCreatePw(false);
    setNewRole("employee");
    setNewPermissions([...ADMIN_ROLE_PRESETS[0].defaultPermissions]);
    setPanelMode("create");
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
    setPanelMode("edit");
  };

  const applyEditRolePreset = (roleId: Exclude<AdminRoleId, "super_admin">) => {
    setEditRole(roleId);
    const preset = ADMIN_ROLE_PRESETS.find((r) => r.id === roleId);
    if (preset) {
      setEditPermissions([...preset.defaultPermissions]);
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

      setPanelMode("directory");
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
      setPanelMode("directory");
      onToast(
        "success",
        `Updated access for "${targetId}".`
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
          ? `Disabled account "${user.id}".`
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
      if (editingId === targetId) {
        setEditingId(null);
        setPanelMode("directory");
      }
      onToast("success", `Deleted team account "${targetId}".`);
    } catch (err) {
      onToast("error", err instanceof Error ? err.message : "Failed to delete account.");
    } finally {
      setSavingUser(false);
    }
  };

  // CREATE ACCOUNT WORKBENCH
  if (panelMode === "create") {
    const activePreset = ADMIN_ROLE_PRESETS.find((r) => r.id === newRole);
    return (
      <div className="tf-admin-stack">
        <div className="tf-adm-tabs-row">
          <button
            type="button"
            className="tf-adm-btn-ghost tf-adm-is-sm"
            onClick={() => setPanelMode("directory")}
          >
            ← All Team Accounts
          </button>
          <span className="tf-adm-hint">Master: {masterEmail}</span>
        </div>

        <AdminCard title="New Team Account">
          <form onSubmit={handleCreateUser} className="tf-admin-stack">
            <div className="tf-adm-grid-3">
              <AdminField
                id="acc-new-id"
                label="Account ID / Email *"
                value={newId}
                onChange={setNewId}
                placeholder="employee@techforbs.com"
                maxLength={96}
              />
              <AdminField
                id="acc-new-name"
                label="Display Name"
                value={newName}
                onChange={setNewName}
                placeholder="Karan Content Lead"
                maxLength={120}
              />
              <div className="tf-adm-field">
                <label className="tf-adm-label" htmlFor="acc-new-pw">
                  Password *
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
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                    onClick={() => {
                      setNewPassword(generateStrongPassword());
                      setShowCreatePw(true);
                    }}
                  >
                    Generate Password
                  </button>
                </div>
              </div>
            </div>

            <div className="tf-adm-field">
              <span className="tf-adm-label">Role Preset</span>
              <div className="tf-acc-role-pills">
                {ADMIN_ROLE_PRESETS.map((preset) => {
                  const selected = newRole === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectRolePreset(preset.id)}
                      className={
                        selected ? "tf-adm-btn-primary tf-adm-is-sm" : "tf-adm-btn-secondary tf-adm-is-sm"
                      }
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              {activePreset && <span className="tf-adm-hint">{activePreset.summary}</span>}
            </div>

            <PermissionMatrix
              idPrefix="create-perm"
              selected={newPermissions}
              onChange={setNewPermissions}
            />

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", paddingTop: "8px" }}>
              <button
                type="button"
                className="tf-adm-btn-ghost"
                onClick={() => setPanelMode("directory")}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creating}
                className="tf-adm-btn-primary"
              >
                {creating ? "Creating..." : "+ Create Account"}
              </button>
            </div>
          </form>
        </AdminCard>
      </div>
    );
  }

  // EDIT ACCOUNT WORKBENCH
  if (panelMode === "edit" && editingId) {
    return (
      <div className="tf-admin-stack">
        <div className="tf-adm-tabs-row">
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              className="tf-adm-btn-ghost tf-adm-is-sm"
              onClick={() => {
                setEditingId(null);
                setPanelMode("directory");
              }}
            >
              ← All Team Accounts
            </button>
            <span className="tf-acc-user-email">{editingId}</span>
          </div>

          <label
            htmlFor={`edit-active-${editingId}`}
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
              id={`edit-active-${editingId}`}
              type="checkbox"
              checked={editActive}
              onChange={(e) => setEditActive(e.target.checked)}
              style={{ accentColor: "var(--adm-blue)", width: "15px", height: "15px" }}
            />
            <span>{editActive ? "Active Account" : "Disabled"}</span>
          </label>
        </div>

        <AdminCard title={`Edit Access · ${editName || editingId}`}>
          <div className="tf-admin-stack">
            <div className="tf-adm-grid-2">
              <AdminField
                id={`edit-name-${editingId}`}
                label="Display Name"
                value={editName}
                onChange={setEditName}
                maxLength={120}
              />
              <div className="tf-adm-field">
                <label className="tf-adm-label" htmlFor={`edit-pw-${editingId}`}>
                  Reset Password (Optional)
                </label>
                <div className="tf-adm-pw-wrap">
                  <input
                    id={`edit-pw-${editingId}`}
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

            <div className="tf-adm-field">
              <span className="tf-adm-label">Role Preset</span>
              <div className="tf-acc-role-pills">
                {ADMIN_ROLE_PRESETS.map((preset) => {
                  const selected = editRole === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyEditRolePreset(preset.id)}
                      className={
                        selected ? "tf-adm-btn-primary tf-adm-is-sm" : "tf-adm-btn-secondary tf-adm-is-sm"
                      }
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <PermissionMatrix
              idPrefix={`edit-perm-${editingId}`}
              selected={editPermissions}
              onChange={setEditPermissions}
            />

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", paddingTop: "8px" }}>
              <button
                type="button"
                className="tf-adm-btn-ghost"
                onClick={() => {
                  setEditingId(null);
                  setPanelMode("directory");
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingUser}
                className="tf-adm-btn-primary"
                onClick={() => handleSaveUserEdit(editingId)}
              >
                {savingUser ? "Saving..." : "Save Permissions"}
              </button>
            </div>
          </div>
        </AdminCard>
      </div>
    );
  }

  // DIRECTORY GALLERY MODE (Matches Portfolio Layout)
  return (
    <div className="tf-admin-stack">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
          paddingBottom: "14px",
          borderBottom: "1px solid var(--adm-border)",
        }}
      >
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            type="button"
            className={
              statusFilter === "all"
                ? "tf-adm-btn-primary tf-adm-is-sm"
                : "tf-adm-btn-ghost tf-adm-is-sm"
            }
            onClick={() => setStatusFilter("all")}
          >
            All ({users.length + 1})
          </button>
          <button
            type="button"
            className={
              statusFilter === "active"
                ? "tf-adm-btn-primary tf-adm-is-sm"
                : "tf-adm-btn-ghost tf-adm-is-sm"
            }
            onClick={() => setStatusFilter("active")}
          >
            Active ({activeCount})
          </button>
          {disabledCount > 0 && (
            <button
              type="button"
              className={
                statusFilter === "disabled"
                  ? "tf-adm-btn-primary tf-adm-is-sm"
                  : "tf-adm-btn-ghost tf-adm-is-sm"
              }
              onClick={() => setStatusFilter("disabled")}
            >
              Disabled ({disabledCount})
            </button>
          )}
        </div>

        <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          <input
            type="search"
            aria-label="Filter team accounts"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search team..."
            className="tf-adm-input"
            style={{ maxWidth: "210px", background: "var(--adm-surface)" }}
          />
          <button
            type="button"
            className="tf-adm-btn-primary tf-adm-is-sm"
            onClick={openCreateView}
          >
            + Create Account
          </button>
        </div>
      </div>

      <div className="tf-pf-admin-grid">
        {showMaster && (
          <article className="tf-acc-gallery-card">
            <div className="tf-acc-user-top">
              <div className="tf-acc-identity">
                <div className="tf-acc-avatar is-master">SA</div>
                <div style={{ minWidth: 0 }}>
                  <div className="tf-acc-user-name">Master Super Admin</div>
                  <div className="tf-acc-user-email">{masterEmail}</div>
                </div>
              </div>
              <span className="tf-dash-vis-tag is-live">Master</span>
            </div>

            <div className="tf-pf-gallery-sub">
              Unrestricted · All {ALL_PERMISSION_KEYS.length} modules &amp; account security
            </div>

            <div className="tf-acc-gallery-foot">
              <span className="tf-adm-role-pill">SUPER ADMIN</span>
              <span className="tf-adm-hint">Environment protected</span>
            </div>
          </article>
        )}

        {filteredUsers.map((user) => {
          const previewLabels = user.permissions
            .slice(0, 2)
            .map((p) => PERMISSION_LABEL_MAP.get(p) ?? p);
          const extraCount = Math.max(0, user.permissions.length - 2);

          return (
            <article key={user.id} className="tf-acc-gallery-card">
              <div className="tf-acc-user-top">
                <div className="tf-acc-identity">
                  <div className="tf-acc-avatar">{initialsFrom(user.displayName)}</div>
                  <div style={{ minWidth: 0 }}>
                    <div className="tf-acc-user-name">{user.displayName}</div>
                    <div className="tf-acc-user-email">{user.id}</div>
                  </div>
                </div>
                <span className={`tf-dash-vis-tag ${user.active ? "is-live" : "is-hidden"}`}>
                  {user.active ? "Active" : "Disabled"}
                </span>
              </div>

              <div className="tf-pf-gallery-sub">
                {user.permissions.length === 0
                  ? "No modules assigned"
                  : `${previewLabels.join(" · ")}${extraCount > 0 ? ` +${extraCount} more` : ""}`}
              </div>

              <div className="tf-acc-gallery-foot">
                <span className="tf-adm-role-pill">{getRoleDisplayLabel(user.role)}</span>

                <div className="tf-acc-user-actions">
                  <button
                    type="button"
                    className="tf-adm-btn-secondary tf-adm-is-sm"
                    onClick={() => startEditingUser(user)}
                  >
                    Access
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
                        Confirm
                      </button>
                      <button
                        type="button"
                        className="tf-adm-btn-ghost tf-adm-is-sm"
                        onClick={() => setConfirmDeleteId(null)}
                      >
                        Keep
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
            </article>
          );
        })}
      </div>
    </div>
  );
}
