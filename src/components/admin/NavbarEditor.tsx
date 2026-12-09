"use client";

import React from "react";
import type {
  CmsNavbarConfig,
  CmsNavItem,
  CmsNavServiceGroup,
  CmsNavSubLink,
} from "@/data/siteCmsDefaults";
import {
  AdminCard,
  AdminField,
  AdminImageField,
  PublishTogglePill,
} from "./AdminSharedControls";

export interface NavbarEditorProps {
  value: CmsNavbarConfig;
  onChange: (next: CmsNavbarConfig) => void;
  uploadingKey: string | null;
  onUploadAsset: (
    file: File | undefined,
    uploadKey: string,
    applyUrl: (url: string) => void
  ) => Promise<void>;
}

function moveItem<T>(arr: T[], idx: number, dir: -1 | 1): T[] {
  const target = idx + dir;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(idx, 1);
  copy.splice(target, 0, moved);
  return copy;
}

export default function NavbarEditor({
  value,
  onChange,
  uploadingKey,
  onUploadAsset,
}: NavbarEditorProps) {
  const updateItem = (idx: number, patch: Partial<CmsNavItem>) => {
    const next = [...value.items];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...value, items: next });
  };

  const addTopNavItem = (type: "link" | "dropdown") => {
    const uid = `nav-${Date.now()}`;
    const created: CmsNavItem =
      type === "link"
        ? {
            id: uid,
            label: "New Page",
            type: "link",
            href: "/portfolio",
            visible: true,
          }
        : {
            id: uid,
            label: "New Menu",
            type: "dropdown",
            align: "left",
            visible: true,
            links: [
              {
                id: `${uid}-sub-1`,
                label: "Sample Subpage",
                href: "/about",
                visible: true,
              },
            ],
          };
    onChange({ ...value, items: [...value.items, created] });
  };

  const updateSubLink = (
    itemIdx: number,
    subIdx: number,
    patch: Partial<CmsNavSubLink>
  ) => {
    const item = value.items[itemIdx];
    const links = [...(item.links ?? [])];
    links[subIdx] = { ...links[subIdx], ...patch };
    updateItem(itemIdx, { links });
  };

  const addSubLink = (itemIdx: number) => {
    const item = value.items[itemIdx];
    const links = [
      ...(item.links ?? []),
      {
        id: `sub-${Date.now()}`,
        label: "New Link",
        href: "/",
        visible: true,
        ...(item.type === "tech-grid" ? { icon: "/images/ui/laravel.svg" } : {}),
      },
    ];
    updateItem(itemIdx, { links });
  };

  const updateServiceGroup = (
    itemIdx: number,
    grpIdx: number,
    patch: Partial<CmsNavServiceGroup>
  ) => {
    const item = value.items[itemIdx];
    const groups = [...(item.groups ?? [])];
    groups[grpIdx] = { ...groups[grpIdx], ...patch };
    updateItem(itemIdx, { groups });
  };

  return (
    <div className="tf-admin-stack">
      <AdminCard
        title="Brand Logos & Header Visibility"
        subtitle="Control navbar visibility, brand marks, and primary CTA button across the entire site."
        rightAction={
          <PublishTogglePill
            visible={value.visible}
            onChange={(visible) => onChange({ ...value, visible })}
          />
        }
      >
        <div className="tf-adm-grid-2">
          <AdminImageField
            id="nav-logo-desktop"
            label="Desktop Header Logo"
            value={value.logoDesktop}
            uploadKey="nav-logo-desktop"
            uploadingKey={uploadingKey}
            onUploadAsset={onUploadAsset}
            onChange={(logoDesktop) => onChange({ ...value, logoDesktop })}
          />
          <AdminImageField
            id="nav-logo-mobile"
            label="Mobile Header Emblem"
            value={value.logoMobile}
            uploadKey="nav-logo-mobile"
            uploadingKey={uploadingKey}
            onUploadAsset={onUploadAsset}
            onChange={(logoMobile) => onChange({ ...value, logoMobile })}
          />
        </div>

        <div className="tf-adm-grid-3">
          <AdminField
            id="nav-logo-alt"
            label="Brand Logo Alt Text"
            value={value.logoAlt}
            onChange={(logoAlt) => onChange({ ...value, logoAlt })}
          />
          <AdminField
            id="nav-cta-label"
            label="Primary CTA Label"
            value={value.cta.label}
            onChange={(label) => onChange({ ...value, cta: { ...value.cta, label } })}
          />
          <AdminField
            id="nav-cta-href"
            label="Primary CTA Link / Anchor"
            value={value.cta.href}
            onChange={(href) => onChange({ ...value, cta: { ...value.cta, href } })}
            placeholder="#contact-section or /portfolio"
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span className="tf-adm-hint">Toggle CTA button visibility inside top bar:</span>
          <PublishTogglePill
            visible={value.cta.visible}
            onChange={(visible) => onChange({ ...value, cta: { ...value.cta, visible } })}
            publishedLabel="CTA Shown"
            hiddenLabel="CTA Hidden"
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Navigation Items & Routes"
        subtitle="Add, edit, remove, reorder, route, or hide any top-level menu item and its dropdown links."
        rightAction={
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => addTopNavItem("link")}
              className="tf-adm-btn-secondary tf-adm-is-sm"
            >
              + Add Direct Link
            </button>
            <button
              type="button"
              onClick={() => addTopNavItem("dropdown")}
              className="tf-adm-btn-brass tf-adm-is-sm"
            >
              + Add Dropdown Menu
            </button>
          </div>
        }
      >
        {value.items.map((item, idx) => (
          <div key={item.id} className="tf-adm-item-row">
            <div className="tf-adm-item-bar">
              <span className="tf-adm-item-num">
                #{idx + 1} · {item.label} ({item.type})
              </span>
              <div className="tf-adm-item-controls">
                <PublishTogglePill
                  visible={item.visible}
                  onChange={(visible) => updateItem(idx, { visible })}
                />
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => onChange({ ...value, items: moveItem(value.items, idx, -1) })}
                  className="tf-adm-btn-ghost tf-adm-is-sm"
                  aria-label="Move item up"
                >
                  ↑
                </button>
                <button
                  type="button"
                  disabled={idx === value.items.length - 1}
                  onClick={() => onChange({ ...value, items: moveItem(value.items, idx, 1) })}
                  className="tf-adm-btn-ghost tf-adm-is-sm"
                  aria-label="Move item down"
                >
                  ↓
                </button>
                <button
                  type="button"
                  disabled={value.items.length <= 1}
                  onClick={() =>
                    onChange({ ...value, items: value.items.filter((_, i) => i !== idx) })
                  }
                  className="tf-adm-btn-danger tf-adm-is-sm"
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="tf-adm-grid-3">
              <AdminField
                id={`nav-item-label-${idx}`}
                label="Menu Label"
                value={item.label}
                onChange={(label) => updateItem(idx, { label })}
              />
              {item.type === "link" ? (
                <AdminField
                  id={`nav-item-href-${idx}`}
                  label="Route / Link URL"
                  value={item.href || "/"}
                  onChange={(href) => updateItem(idx, { href })}
                  placeholder="/portfolio or https://..."
                />
              ) : (
                <AdminField
                  id={`nav-item-gtitle-${idx}`}
                  label="Optional Dropdown Heading"
                  value={item.groupTitle || ""}
                  onChange={(groupTitle) => updateItem(idx, { groupTitle })}
                  placeholder="Optional title above links"
                />
              )}
              <div className="tf-adm-field">
                <label className="tf-adm-label" htmlFor={`nav-type-${idx}`}>
                  Menu Style
                </label>
                <select
                  id={`nav-type-${idx}`}
                  value={item.type}
                  onChange={(e) => {
                    const nextType = e.target.value as CmsNavItem["type"];
                    updateItem(idx, {
                      type: nextType,
                      href: nextType === "link" ? item.href || "/" : undefined,
                      links:
                        nextType === "dropdown" || nextType === "tech-grid"
                          ? item.links && item.links.length > 0
                            ? item.links
                            : [{ id: `sub-${Date.now()}`, label: "New Link", href: "/", visible: true }]
                          : item.links,
                    });
                  }}
                  className="tf-adm-select"
                >
                  <option value="link">Direct Link</option>
                  <option value="dropdown">Column Dropdown</option>
                  <option value="tech-grid">2-Column Icon Grid</option>
                  {item.type === "services-mega" && (
                    <option value="services-mega">Categorized Mega Menu</option>
                  )}
                </select>
              </div>
            </div>

            {(item.type === "dropdown" || item.type === "tech-grid") && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="tf-adm-label">Dropdown Sub-Links</span>
                  <button
                    type="button"
                    onClick={() => addSubLink(idx)}
                    className="tf-adm-btn-secondary tf-adm-is-sm"
                  >
                    + Add Sub-Link
                  </button>
                </div>
                {(item.links ?? []).map((sub, subIdx) => (
                  <div
                    key={sub.id}
                    className="tf-adm-link-row"
                  >
                    <input
                      type="text"
                      value={sub.label}
                      onChange={(e) => updateSubLink(idx, subIdx, { label: e.target.value })}
                      placeholder="Link label"
                      aria-label={`Sub-link ${subIdx + 1} label`}
                      className="tf-adm-input"
                    />
                    <input
                      type="text"
                      value={sub.href}
                      onChange={(e) => updateSubLink(idx, subIdx, { href: e.target.value })}
                      placeholder="/route-path"
                      aria-label={`Sub-link ${subIdx + 1} route`}
                      className="tf-adm-input"
                    />
                    <PublishTogglePill
                      visible={sub.visible}
                      onChange={(visible) => updateSubLink(idx, subIdx, { visible })}
                      publishedLabel="Show"
                      hiddenLabel="Hide"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateItem(idx, {
                          links: (item.links ?? []).filter((_, sIdx) => sIdx !== subIdx),
                        })
                      }
                      className="tf-adm-btn-danger tf-adm-is-sm"
                      aria-label="Remove sub-link"
                    >
                      ×
                    </button>
                    {item.type === "tech-grid" && (
                      <div style={{ gridColumn: "1 / -1" }}>
                        <AdminImageField
                          id={`nav-sub-ico-${idx}-${subIdx}`}
                          label={`${sub.label || "Tech"} Icon`}
                          value={sub.icon || ""}
                          uploadKey={`nav-sub-ico-${idx}-${subIdx}`}
                          uploadingKey={uploadingKey}
                          onUploadAsset={onUploadAsset}
                          onChange={(icon) => updateSubLink(idx, subIdx, { icon })}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {item.type === "services-mega" && item.groups && (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "6px" }}>
                {item.groups.map((grp, grpIdx) => (
                  <div key={grp.id} className="tf-adm-upload-box">
                    <div style={{ display: "flex", gap: "10px", alignItems: "center", justifyContent: "space-between" }}>
                      <input
                        type="text"
                        value={grp.title}
                        onChange={(e) =>
                          updateServiceGroup(idx, grpIdx, { title: e.target.value })
                        }
                        aria-label={`Group ${grpIdx + 1} title`}
                        className="tf-adm-input"
                        style={{ maxWidth: "280px" }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateServiceGroup(idx, grpIdx, {
                            items: [
                              ...grp.items,
                              {
                                id: `srv-${Date.now()}`,
                                label: "New Service",
                                href: "/services/web-development",
                                iconKey: "webdev",
                                visible: true,
                              },
                            ],
                          })
                        }
                        className="tf-adm-btn-secondary tf-adm-is-sm"
                      >
                        + Add Service Link
                      </button>
                    </div>
                    {grp.items.map((srv, srvIdx) => (
                      <div
                        key={srv.id}
                        className="tf-adm-link-row"
                      >
                        <input
                          type="text"
                          value={srv.label}
                          onChange={(e) => {
                            const nextItems = [...grp.items];
                            nextItems[srvIdx] = { ...srv, label: e.target.value };
                            updateServiceGroup(idx, grpIdx, { items: nextItems });
                          }}
                          className="tf-adm-input"
                          placeholder="Service name"
                        />
                        <input
                          type="text"
                          value={srv.href}
                          onChange={(e) => {
                            const nextItems = [...grp.items];
                            nextItems[srvIdx] = { ...srv, href: e.target.value };
                            updateServiceGroup(idx, grpIdx, { items: nextItems });
                          }}
                          className="tf-adm-input"
                          placeholder="/services/..."
                        />
                        <PublishTogglePill
                          visible={srv.visible}
                          onChange={(visible) => {
                            const nextItems = [...grp.items];
                            nextItems[srvIdx] = { ...srv, visible };
                            updateServiceGroup(idx, grpIdx, { items: nextItems });
                          }}
                          publishedLabel="Show"
                          hiddenLabel="Hide"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateServiceGroup(idx, grpIdx, {
                              items: grp.items.filter((_, sIdx) => sIdx !== srvIdx),
                            })
                          }
                          className="tf-adm-btn-danger tf-adm-is-sm"
                          aria-label="Remove service link"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                ))}

                {item.featured && (
                  <div className="tf-adm-grid-2">
                    <AdminField
                      id={`mega-feat-head-${idx}`}
                      label="Featured Panel Headline"
                      value={item.featured.heading}
                      onChange={(heading) =>
                        updateItem(idx, { featured: { ...item.featured!, heading } })
                      }
                    />
                    <AdminField
                      id={`mega-feat-sub-${idx}`}
                      label="Featured Panel Subtitle"
                      value={item.featured.sub}
                      onChange={(sub) =>
                        updateItem(idx, { featured: { ...item.featured!, sub } })
                      }
                    />
                    <AdminField
                      id={`mega-feat-cta-${idx}`}
                      label="Featured CTA Text"
                      value={item.featured.ctaLabel}
                      onChange={(ctaLabel) =>
                        updateItem(idx, { featured: { ...item.featured!, ctaLabel } })
                      }
                    />
                    <AdminField
                      id={`mega-feat-href-${idx}`}
                      label="Featured CTA Route"
                      value={item.featured.ctaHref}
                      onChange={(ctaHref) =>
                        updateItem(idx, { featured: { ...item.featured!, ctaHref } })
                      }
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </AdminCard>
    </div>
  );
}
