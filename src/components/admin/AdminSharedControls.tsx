"use client";

import React, { useMemo, useRef, useState } from "react";
import { moveItemToPosition, reorderItemsById } from "@/lib/adminOrderUtils";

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
  previewLayout = "compact",
  altValue,
  onAltChange,
  altPlaceholder = "Descriptive alt text for SEO",
  titleValue,
  onTitleChange,
  titlePlaceholder = "Image title attribute (hover & SEO)",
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
  previewLayout?: "compact" | "featured";
  altValue?: string;
  onAltChange?: (alt: string) => void;
  altPlaceholder?: string;
  titleValue?: string;
  onTitleChange?: (title: string) => void;
  titlePlaceholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const busy = uploadingKey === uploadKey;
  const isFeatured = previewLayout === "featured";
  const resolvedAlt = altValue?.trim() || label;
  const resolvedTitle = titleValue?.trim() || resolvedAlt;

  return (
    <div
      className={
        isFeatured
          ? "tf-adm-upload-box tf-adm-upload-featured"
          : "tf-adm-upload-box"
      }
    >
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

      {isFeatured ? (
        <>
          <div className="tf-adm-upload-featured-preview">
            {value ? (
              <img
                src={value}
                alt={resolvedAlt}
                title={resolvedTitle}
                width={800}
                height={475}
                className="tf-adm-upload-featured-img"
              />
            ) : (
              <button
                type="button"
                disabled={busy}
                onClick={() => inputRef.current?.click()}
                className="tf-adm-upload-featured-empty"
              >
                <span>No cover image selected</span>
                <small>Click to upload or paste an image URL below</small>
              </button>
            )}
          </div>
          <input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="tf-adm-input tf-adm-upload-featured-input"
          />
        </>
      ) : (
        <div className="tf-adm-upload-body">
          {value ? (
            <img
              src={value}
              alt={resolvedAlt}
              title={resolvedTitle}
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
      )}

      {(onAltChange || onTitleChange) && (
        <div className="tf-adm-grid-2">
          {onAltChange && (
            <div className="tf-adm-field">
              <label className="tf-adm-label" htmlFor={`${id}-alt`}>
                Image Alt Text (SEO)
              </label>
              <input
                id={`${id}-alt`}
                type="text"
                value={altValue ?? ""}
                onChange={(e) => onAltChange(e.target.value)}
                placeholder={altPlaceholder}
                maxLength={220}
                className="tf-adm-input"
              />
            </div>
          )}
          {onTitleChange && (
            <div className="tf-adm-field">
              <label className="tf-adm-label" htmlFor={`${id}-title`}>
                Image Title Attribute (SEO)
              </label>
              <input
                id={`${id}-title`}
                type="text"
                value={titleValue ?? ""}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder={titlePlaceholder}
                maxLength={220}
                className="tf-adm-input"
              />
            </div>
          )}
        </div>
      )}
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

export function GalleryCardOrderBar({
  itemLabel,
  position,
  totalCount,
  visible,
  canDrag,
  busy = false,
  onMovePosition,
  onToggleVisible,
  visibleLabel = "Live",
  hiddenLabel = "Hidden",
}: {
  itemLabel: string;
  position: number;
  totalCount: number;
  visible: boolean;
  canDrag: boolean;
  busy?: boolean;
  onMovePosition: (targetPosition: number) => void;
  onToggleVisible: () => void;
  visibleLabel?: string;
  hiddenLabel?: string;
}) {
  const [draftPos, setDraftPos] = useState<string | null>(null);
  const displayValue = draftPos ?? String(position);
  const parsedDraft = draftPos !== null ? Number.parseInt(draftPos, 10) : NaN;
  const hasPendingChange =
    draftPos !== null &&
    Number.isFinite(parsedDraft) &&
    parsedDraft >= 1 &&
    parsedDraft <= totalCount &&
    parsedDraft !== position;

  const commitPosition = () => {
    if (draftPos === null) return;
    const n = Number.parseInt(draftPos, 10);
    setDraftPos(null);
    if (!Number.isFinite(n) || n === position) return;
    onMovePosition(Math.max(1, Math.min(totalCount, n)));
  };

  return (
    <div className="tf-pf-order-bar">
      <div className="tf-pf-order-left">
        <span
          className={`tf-pf-drag-grip ${!canDrag ? "is-disabled" : ""}`}
          title={
            canDrag
              ? `Drag "${itemLabel}" card to reorder position`
              : "Switch filter to All to drag & drop cards"
          }
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="5" cy="3.5" r="1.3" />
            <circle cx="11" cy="3.5" r="1.3" />
            <circle cx="5" cy="8" r="1.3" />
            <circle cx="11" cy="8" r="1.3" />
            <circle cx="5" cy="12.5" r="1.3" />
            <circle cx="11" cy="12.5" r="1.3" />
          </svg>
          <span>Drag</span>
        </span>

        <label
          className="tf-pf-pos-pill"
          title={`Position #${position} of ${totalCount} — type number and press Enter`}
        >
          <span className="tf-pf-pos-hash">#</span>
          <input
            type="number"
            min={1}
            max={Math.max(1, totalCount)}
            disabled={busy}
            aria-label={`Position number for ${itemLabel}`}
            className="tf-pf-pos-input"
            value={displayValue}
            onFocus={() => setDraftPos(String(position))}
            onChange={(e) => setDraftPos(e.target.value)}
            onBlur={commitPosition}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                e.currentTarget.blur();
              } else if (e.key === "Escape") {
                setDraftPos(null);
                e.currentTarget.blur();
              }
            }}
          />
          {hasPendingChange && (
            <button
              type="button"
              className="tf-pf-pos-apply"
              onMouseDown={(e) => {
                e.preventDefault();
                commitPosition();
              }}
            >
              Set
            </button>
          )}
        </label>
      </div>

      <div className="tf-pf-order-right">
        <span className={`tf-dash-vis-tag ${visible ? "is-live" : "is-hidden"}`}>
          {visible ? visibleLabel : hiddenLabel}
        </span>

        <button
          type="button"
          disabled={busy}
          onClick={onToggleVisible}
          className={
            visible
              ? "tf-adm-btn-ghost tf-adm-is-sm"
              : "tf-adm-btn-brass tf-adm-is-sm"
          }
          title={
            visible
              ? `Hide "${itemLabel}" from the public website`
              : `Publish "${itemLabel}" live`
          }
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export function useGalleryDragSort<T>({
  items,
  getId,
  getLabel,
  canDrag,
  onCommitOrder,
}: {
  items: T[];
  getId: (item: T) => string;
  getLabel: (item: T) => string;
  canDrag: boolean;
  onCommitOrder: (nextItems: T[], successMsg?: string) => void;
}) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const positionMap = useMemo(() => {
    const map = new Map<string, number>();
    items.forEach((item, idx) => map.set(getId(item), idx + 1));
    return map;
  }, [getId, items]);

  const handleMovePosition = (item: T, targetPosition: number) => {
    const id = getId(item);
    const next = moveItemToPosition(items, getId, id, targetPosition);
    if (next) {
      onCommitOrder(next, `Moved "${getLabel(item)}" to position #${targetPosition}.`);
    }
  };

  const getDragProps = (item: T) => {
    const id = getId(item);
    return {
      draggable: canDrag,
      isDragging: draggedId === id,
      isDropTarget: dragOverId === id && draggedId !== id,
      onDragStart: (e: React.DragEvent<HTMLElement>) => {
        const targetEl = e.target as HTMLElement | null;
        if (targetEl?.closest("input, button, a, select")) {
          e.preventDefault();
          return;
        }
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", id);
        setDraggedId(id);
      },
      onDragOver: (e: React.DragEvent<HTMLElement>) => {
        if (!canDrag || !draggedId || draggedId === id) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        if (dragOverId !== id) setDragOverId(id);
      },
      onDragLeave: () => {
        if (dragOverId === id) setDragOverId(null);
      },
      onDrop: (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        const sourceId = draggedId;
        setDraggedId(null);
        setDragOverId(null);
        if (!sourceId || !canDrag) return;
        const next = reorderItemsById(items, getId, sourceId, id);
        if (next) {
          const targetPos = next.findIndex((x) => getId(x) === sourceId) + 1;
          const moved = items.find((x) => getId(x) === sourceId);
          const label = moved ? getLabel(moved) : "Card";
          onCommitOrder(next, `Moved "${label}" to position #${targetPos}.`);
        }
      },
      onDragEnd: () => {
        setDraggedId(null);
        setDragOverId(null);
      },
    };
  };

  return { positionMap, handleMovePosition, getDragProps };
}
