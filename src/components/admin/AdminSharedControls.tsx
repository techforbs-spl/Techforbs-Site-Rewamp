"use client";

import React, { useRef, useState } from "react";

export function PublishTogglePill({
  visible,
  onChange,
  publishedLabel = "Published",
  hiddenLabel = "Hidden",
}: {
  visible: boolean;
  onChange: (next: boolean) => void;
  publishedLabel?: string;
  hiddenLabel?: string;
}) {
  return (
    <div className="tf-adm-vis-switch" role="group" aria-label="Visibility status">
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`tf-adm-vis-opt ${visible ? "is-pub-active" : ""}`}
      >
        {publishedLabel}
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`tf-adm-vis-opt ${!visible ? "is-hide-active" : ""}`}
      >
        {hiddenLabel}
      </button>
    </div>
  );
}

export function AdminCard({
  title,
  subtitle,
  rightAction,
  children,
}: {
  title: string;
  subtitle?: string;
  rightAction?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="tf-adm-card">
      <div className="tf-adm-card-head">
        <div>
          <h3 className="tf-adm-card-title">{title}</h3>
          {subtitle && <p className="tf-adm-card-sub">{subtitle}</p>}
        </div>
        {rightAction}
      </div>
      {children}
    </section>
  );
}

export function AdminBandHeader({
  eyebrow,
  title,
  id,
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  id?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div id={id} className="tf-adm-band-header">
      <div>
        <div className="tf-adm-band-eyebrow">{eyebrow}</div>
        <h2 className="tf-adm-band-title">{title}</h2>
      </div>
      {rightSlot}
    </div>
  );
}

export function AdminField({
  id,
  label,
  value,
  onChange,
  placeholder,
  maxLength = 400,
  type = "text",
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  maxLength?: number;
  type?: "text" | "url" | "number";
  hint?: string;
}) {
  return (
    <div className="tf-adm-field">
      <label className="tf-adm-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="tf-adm-input"
      />
      {hint && <span className="tf-adm-hint">{hint}</span>}
    </div>
  );
}

export function AdminTextArea({
  id,
  label,
  value,
  onChange,
  rows = 3,
  maxLength = 2000,
  placeholder,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  maxLength?: number;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div className="tf-adm-field">
      <label className="tf-adm-label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="tf-adm-textarea"
      />
      {hint && <span className="tf-adm-hint">{hint}</span>}
    </div>
  );
}

export function AdminImageField({
  id,
  label,
  value,
  uploadKey,
  uploadingKey,
  onUploadAsset,
  onChange,
  placeholder = "/images/... or upload to MySQL",
}: {
  id: string;
  label: string;
  value: string;
  uploadKey: string;
  uploadingKey: string | null;
  onUploadAsset: (
    file: File | undefined,
    uploadKey: string,
    applyUrl: (url: string) => void
  ) => Promise<void>;
  onChange: (url: string) => void;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const busy = uploadingKey === uploadKey;

  return (
    <div className="tf-adm-upload-box">
      <div className="tf-adm-upload-head">
        <label className="tf-adm-label" htmlFor={id}>
          {label}
        </label>
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="tf-adm-btn-brass tf-adm-is-sm"
        >
          {busy ? "Uploading..." : "Upload Image"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
          className="sr-only"
          onChange={(e) => {
            void onUploadAsset(e.target.files?.[0], uploadKey, onChange);
            e.currentTarget.value = "";
          }}
        />
      </div>

      <div className="tf-adm-upload-body">
        {value ? (
          <img
            src={value}
            alt={label}
            title={label}
            width={48}
            height={48}
            className="tf-adm-thumb"
          />
        ) : (
          <div className="tf-adm-thumb" aria-hidden="true" />
        )}
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="tf-adm-input"
        />
      </div>
    </div>
  );
}

export function AdminStringChips({
  id,
  label,
  values,
  onChange,
  placeholder = "Type value and press Add",
  maxItems = 12,
}: {
  id: string;
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  maxItems?: number;
}) {
  const [draft, setDraft] = useState("");

  const addValue = () => {
    const clean = draft.trim();
    if (!clean || values.includes(clean) || values.length >= maxItems) return;
    onChange([...values, clean]);
    setDraft("");
  };

  return (
    <div className="tf-adm-field">
      <label className="tf-adm-label" htmlFor={id}>
        {label}
      </label>
      <div className="tf-adm-tag-row">
        <input
          id={id}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addValue();
            }
          }}
          placeholder={placeholder}
          className="tf-adm-input"
        />
        <button
          type="button"
          onClick={addValue}
          disabled={!draft.trim() || values.length >= maxItems}
          className="tf-adm-btn-secondary tf-adm-is-sm"
        >
          Add
        </button>
      </div>
      {values.length > 0 && (
        <div className="tf-adm-chips">
          {values.map((item, idx) => (
            <span key={`${item}-${idx}`} className="tf-adm-chip">
              <span>{item}</span>
              <button
                type="button"
                aria-label={`Remove ${item}`}
                onClick={() => onChange(values.filter((_, i) => i !== idx))}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
