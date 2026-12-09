"use client";

import React from "react";
import type { CmsFooterConfig, CmsFooterLink } from "@/data/siteCmsDefaults";
import {
  AdminCard,
  AdminField,
  AdminImageField,
  PublishTogglePill,
} from "./AdminSharedControls";

export interface FooterEditorProps {
  value: CmsFooterConfig;
  onChange: (next: CmsFooterConfig) => void;
  uploadingKey: string | null;
  onUploadAsset: (
    file: File | undefined,
    uploadKey: string,
    applyUrl: (url: string) => void
  ) => Promise<void>;
}

function FooterLinkGroup({
  title,
  links,
  onChange,
}: {
  title: string;
  links: CmsFooterLink[];
  onChange: (next: CmsFooterLink[]) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="tf-adm-label">{title}</span>
        <button
          type="button"
          onClick={() =>
            onChange([
              ...links,
              { id: `ftr-${Date.now()}`, label: "New Link", href: "/", visible: true },
            ])
          }
          className="tf-adm-btn-secondary tf-adm-is-sm"
        >
          + Add Link
        </button>
      </div>
      {links.map((link, idx) => (
        <div
          key={link.id}
          className="tf-adm-link-row"
        >
          <input
            type="text"
            value={link.label}
            onChange={(e) => {
              const copy = [...links];
              copy[idx] = { ...link, label: e.target.value };
              onChange(copy);
            }}
            placeholder="Link text"
            className="tf-adm-input"
          />
          <input
            type="text"
            value={link.href}
            onChange={(e) => {
              const copy = [...links];
              copy[idx] = { ...link, href: e.target.value };
              onChange(copy);
            }}
            placeholder="/route-path"
            className="tf-adm-input"
          />
          <PublishTogglePill
            visible={link.visible}
            onChange={(visible) => {
              const copy = [...links];
              copy[idx] = { ...link, visible };
              onChange(copy);
            }}
            publishedLabel="Show"
            hiddenLabel="Hide"
          />
          <button
            type="button"
            disabled={links.length <= 1}
            onClick={() => onChange(links.filter((_, i) => i !== idx))}
            className="tf-adm-btn-danger tf-adm-is-sm"
            aria-label="Remove footer link"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export default function FooterEditor({
  value,
  onChange,
  uploadingKey,
  onUploadAsset,
}: FooterEditorProps) {
  return (
    <div className="tf-admin-stack">
      <AdminCard
        title="Footer Brand & Visibility"
        subtitle="Manage footer visibility, brand wordmark, favicon emblem, and social icon."
        rightAction={
          <PublishTogglePill
            visible={value.visible}
            onChange={(visible) => onChange({ ...value, visible })}
          />
        }
      >
        <div className="tf-adm-grid-2">
          <AdminImageField
            id="ftr-logo-src"
            label="Footer Wordmark Logo"
            value={value.logoSrc}
            uploadKey="ftr-logo-src"
            uploadingKey={uploadingKey}
            onUploadAsset={onUploadAsset}
            onChange={(logoSrc) => onChange({ ...value, logoSrc })}
          />
          <AdminImageField
            id="ftr-emblem-src"
            label="Footer Bottom Emblem"
            value={value.emblemSrc}
            uploadKey="ftr-emblem-src"
            uploadingKey={uploadingKey}
            onUploadAsset={onUploadAsset}
            onChange={(emblemSrc) => onChange({ ...value, emblemSrc })}
          />
        </div>

        <div className="tf-adm-grid-2">
          <AdminField
            id="ftr-logo-alt"
            label="Footer Logo Alt Text"
            value={value.logoAlt}
            onChange={(logoAlt) => onChange({ ...value, logoAlt })}
          />
          <AdminField
            id="ftr-copyright"
            label="Copyright Statement"
            value={value.copyrightText}
            onChange={(copyrightText) => onChange({ ...value, copyrightText })}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Footer Navigation Columns"
        subtitle="Add, edit, route, hide, or remove links shown in Footer navigation columns and legal bar."
      >
        <FooterLinkGroup
          title="Column 1 Links"
          links={value.column1Links}
          onChange={(column1Links) => onChange({ ...value, column1Links })}
        />
        <FooterLinkGroup
          title="Column 2 Links"
          links={value.column2Links}
          onChange={(column2Links) => onChange({ ...value, column2Links })}
        />
        <FooterLinkGroup
          title="Bottom Legal Links"
          links={value.legalLinks}
          onChange={(legalLinks) => onChange({ ...value, legalLinks })}
        />
      </AdminCard>

      <AdminCard
        title="Office Address, Contact Info & Social"
        subtitle="Update corporate headquarters copy, global delivery markets, direct phone/email, and LinkedIn link."
        rightAction={
          <PublishTogglePill
            visible={value.socialVisible}
            onChange={(socialVisible) => onChange({ ...value, socialVisible })}
            publishedLabel="Social Shown"
            hiddenLabel="Social Hidden"
          />
        }
      >
        <AdminField
          id="ftr-address"
          label="Headquarters Address Line"
          value={value.addressLine}
          onChange={(addressLine) => onChange({ ...value, addressLine })}
        />
        <div className="tf-adm-grid-2">
          <AdminField
            id="ftr-delivery"
            label="Global Delivery Hubs Line"
            value={value.deliveryLine}
            onChange={(deliveryLine) => onChange({ ...value, deliveryLine })}
          />
          <AdminField
            id="ftr-contact"
            label="Email & Direct Phone Line"
            value={value.contactLine}
            onChange={(contactLine) => onChange({ ...value, contactLine })}
          />
        </div>
        <div className="tf-adm-grid-2">
          <AdminField
            id="ftr-social-url"
            label="Social Link URL"
            value={value.socialUrl}
            onChange={(socialUrl) => onChange({ ...value, socialUrl })}
          />
          <AdminImageField
            id="ftr-social-icon"
            label="Social Button Icon"
            value={value.socialIcon}
            uploadKey="ftr-social-icon"
            uploadingKey={uploadingKey}
            onUploadAsset={onUploadAsset}
            onChange={(socialIcon) => onChange({ ...value, socialIcon })}
          />
        </div>
      </AdminCard>
    </div>
  );
}
