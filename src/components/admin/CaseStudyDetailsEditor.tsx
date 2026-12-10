"use client";

import React, { useRef, useState } from "react";
import {
  DEFAULT_DIRECTOR_AVATAR,
  type PortfolioCaseMetric,
  type PortfolioCaseStudy,
} from "@/data/portfolioCaseStudies";

export interface CaseStudyDetailsEditorProps {
  study: PortfolioCaseStudy;
  onChange: (next: PortfolioCaseStudy) => void;
  uploadingKey: string | null;
  onUploadAsset: (
    file: File | undefined,
    uploadKey: string,
    applyUrl: (url: string) => void
  ) => Promise<void>;
}

function AssetUploadRow({
  id,
  label,
  value,
  uploadKey,
  uploadingKey,
  placeholder,
  onValueChange,
  onUploadAsset,
}: {
  id: string;
  label: string;
  value: string;
  uploadKey: string;
  uploadingKey: string | null;
  placeholder: string;
  onValueChange: (val: string) => void;
  onUploadAsset: CaseStudyDetailsEditorProps["onUploadAsset"];
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const busy = uploadingKey === uploadKey;

  return (
    <div className="tf-admin-upload-box">
      <div className="tf-admin-upload-box__head">
        <label className="tf-admin-label" htmlFor={id}>
          {label}
        </label>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="tf-admin-btn-secondary is-compact"
        >
          {busy ? "Uploading..." : "Upload Image"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
          className="sr-only"
          onChange={(e) => {
            void onUploadAsset(e.target.files?.[0], uploadKey, onValueChange);
            e.currentTarget.value = "";
          }}
        />
      </div>

      <div className="tf-admin-inline-media">
        {value && (
          <img
            src={value}
            alt={label}
            title={label}
            width={48}
            height={48}
            className="tf-admin-inline-thumb"
          />
        )}
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder={placeholder}
          className="tf-admin-input"
        />
      </div>
    </div>
  );
}

function StringListEditor({
  id,
  label,
  values,
  placeholder,
  maxItems = 12,
  onChange,
}: {
  id: string;
  label: string;
  values: string[];
  placeholder: string;
  maxItems?: number;
  onChange: (next: string[]) => void;
}) {
  const [draftEntry, setDraftEntry] = useState("");

  const addEntries = () => {
    const pieces = draftEntry
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && s.length <= 160);
    if (pieces.length === 0) return;
    onChange(Array.from(new Set([...values, ...pieces])).slice(0, maxItems));
    setDraftEntry("");
  };

  return (
    <div className="tf-admin-upload-box">
      <label className="tf-admin-label" htmlFor={id}>
        {label} ({values.length}/{maxItems})
      </label>
      <div className="tf-admin-tag-input-row">
        <input
          id={id}
          type="text"
          value={draftEntry}
          onChange={(e) => setDraftEntry(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addEntries();
            }
          }}
          placeholder={placeholder}
          className="tf-admin-input"
        />
        <button
          type="button"
          onClick={addEntries}
          className="tf-admin-btn-secondary"
        >
          Add
        </button>
      </div>
      <div className="tf-admin-capsules-list">
        {values.map((entry) => (
          <span key={entry} className="cms-tag tf-admin-capsule-chip">
            <span>{entry}</span>
            <button
              type="button"
              onClick={() => onChange(values.filter((v) => v !== entry))}
              aria-label={`Remove ${entry}`}
              className="tf-admin-capsule-remove"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

function paragraphsToText(items: string[]): string {
  return items.join("\n\n");
}

function textToParagraphs(raw: string): string[] {
  return raw
    .split(/\n{2,}|\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .slice(0, 6);
}

/**
 * Organized multi-section CMS editor for `/portfolio/[slug]` More Details pages.
 */
export default function CaseStudyDetailsEditor({
  study,
  onChange,
  uploadingKey,
  onUploadAsset,
}: CaseStudyDetailsEditorProps) {
  const updateMetric = (index: number, patch: Partial<PortfolioCaseMetric>) => {
    const next = study.metrics.map((m, i) => (i === index ? { ...m, ...patch } : m));
    onChange({ ...study, metrics: next });
  };

  const addMetric = () => {
    if (study.metrics.length >= 6) return;
    onChange({
      ...study,
      metrics: [...study.metrics, { value: "99%", label: "Key measurable result" }],
    });
  };

  const removeMetric = (index: number) => {
    if (study.metrics.length <= 1) return;
    onChange({
      ...study,
      metrics: study.metrics.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="tf-admin-details-stack">
      {/* 01 · Hero & Overview */}
      <section className="tf-admin-section-card">
        <h3 className="tf-admin-section-card__title">01 · Hero & Overview</h3>
        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-headline">
            Detail Page Hero Headline *
          </label>
          <input
            id="cs-headline"
            type="text"
            maxLength={240}
            value={study.headline}
            onChange={(e) => onChange({ ...study, headline: e.target.value })}
            placeholder="Shopify Plus commerce ecosystem for Brand..."
            className="tf-admin-input"
          />
        </div>

        <div className="tf-admin-field-row two-col">
          <div className="tf-admin-field">
            <label className="tf-admin-label" htmlFor="cs-country">
              Client Region / Country
            </label>
            <input
              id="cs-country"
              type="text"
              maxLength={120}
              value={study.country}
              onChange={(e) => onChange({ ...study, country: e.target.value })}
              placeholder="e.g. United States & Canada"
              className="tf-admin-input"
            />
          </div>
          <div className="tf-admin-field">
            <label className="tf-admin-label" htmlFor="cs-website">
              Live Client Website URL (optional)
            </label>
            <input
              id="cs-website"
              type="text"
              value={study.websiteUrl ?? ""}
              onChange={(e) => onChange({ ...study, websiteUrl: e.target.value })}
              placeholder="https://example.com"
              className="tf-admin-input"
            />
          </div>
        </div>

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-about">
            About the Client & Engagement *
          </label>
          <textarea
            id="cs-about"
            rows={3}
            maxLength={1200}
            value={study.aboutHeading}
            onChange={(e) => onChange({ ...study, aboutHeading: e.target.value })}
            className="tf-admin-input tf-admin-textarea"
          />
        </div>

        <AssetUploadRow
          id="cs-hero-img"
          label="Detail Hero Banner Image *"
          value={study.heroImage}
          uploadKey="detail-hero"
          uploadingKey={uploadingKey}
          placeholder="/api/portfolio/media/... or /images/portfolio/..."
          onValueChange={(url) => onChange({ ...study, heroImage: url })}
          onUploadAsset={onUploadAsset}
        />
      </section>

      {/* 02 · Challenge & Scope */}
      <section className="tf-admin-section-card">
        <h3 className="tf-admin-section-card__title">02 · Project Challenge & Services</h3>
        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-ch-heading">
            Challenge Section Heading
          </label>
          <input
            id="cs-ch-heading"
            type="text"
            maxLength={240}
            value={study.challengeHeading}
            onChange={(e) => onChange({ ...study, challengeHeading: e.target.value })}
            className="tf-admin-input"
          />
        </div>

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-ch-p1">
            Challenge Paragraph 1
          </label>
          <textarea
            id="cs-ch-p1"
            rows={2}
            value={study.challengeParagraphs[0]}
            onChange={(e) =>
              onChange({
                ...study,
                challengeParagraphs: [e.target.value, study.challengeParagraphs[1]],
              })
            }
            className="tf-admin-input tf-admin-textarea"
          />
        </div>

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-ch-p2">
            Challenge Paragraph 2
          </label>
          <textarea
            id="cs-ch-p2"
            rows={2}
            value={study.challengeParagraphs[1]}
            onChange={(e) =>
              onChange({
                ...study,
                challengeParagraphs: [study.challengeParagraphs[0], e.target.value],
              })
            }
            className="tf-admin-input tf-admin-textarea"
          />
        </div>

        <StringListEditor
          id="cs-services-input"
          label="Delivered Services Scope"
          values={study.services}
          placeholder="Add service (e.g. Shopify Plus Architecture) and press Add"
          maxItems={10}
          onChange={(next) => onChange({ ...study, services: next })}
        />

        <AssetUploadRow
          id="cs-challenge-img"
          label="Challenge Section Image"
          value={study.challengeImage}
          uploadKey="detail-challenge"
          uploadingKey={uploadingKey}
          placeholder="/api/portfolio/media/... or /images/portfolio/..."
          onValueChange={(url) => onChange({ ...study, challengeImage: url })}
          onUploadAsset={onUploadAsset}
        />
      </section>

      {/* 03 · Quote Highlight */}
      <section className="tf-admin-section-card">
        <h3 className="tf-admin-section-card__title">03 · Leadership / Client Quote</h3>
        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-quote-text">
            Quote Statement
          </label>
          <textarea
            id="cs-quote-text"
            rows={2}
            maxLength={800}
            value={study.quoteText}
            onChange={(e) => onChange({ ...study, quoteText: e.target.value })}
            className="tf-admin-input tf-admin-textarea"
          />
        </div>

        <div className="tf-admin-field-row two-col">
          <div className="tf-admin-field">
            <label className="tf-admin-label" htmlFor="cs-quote-author">
              Author Name
            </label>
            <input
              id="cs-quote-author"
              type="text"
              maxLength={120}
              value={study.quoteAuthorName}
              onChange={(e) => onChange({ ...study, quoteAuthorName: e.target.value })}
              className="tf-admin-input"
            />
          </div>
          <div className="tf-admin-field">
            <label className="tf-admin-label" htmlFor="cs-quote-role">
              Author Role / Title
            </label>
            <input
              id="cs-quote-role"
              type="text"
              maxLength={140}
              value={study.quoteAuthorRole}
              onChange={(e) => onChange({ ...study, quoteAuthorRole: e.target.value })}
              className="tf-admin-input"
            />
          </div>
        </div>

        <AssetUploadRow
          id="cs-quote-avatar"
          label="Author Avatar Image"
          value={study.quoteAuthorAvatar || DEFAULT_DIRECTOR_AVATAR}
          uploadKey="detail-avatar"
          uploadingKey={uploadingKey}
          placeholder={DEFAULT_DIRECTOR_AVATAR}
          onValueChange={(url) => onChange({ ...study, quoteAuthorAvatar: url })}
          onUploadAsset={onUploadAsset}
        />
      </section>

      {/* 04 · Research Insights, Solutions & Tech Stack */}
      <section className="tf-admin-section-card">
        <h3 className="tf-admin-section-card__title">04 · Research, Solutions & Tech Stack</h3>
        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-ins-heading">
            Insights Heading
          </label>
          <input
            id="cs-ins-heading"
            type="text"
            maxLength={240}
            value={study.insightsHeading}
            onChange={(e) => onChange({ ...study, insightsHeading: e.target.value })}
            className="tf-admin-input"
          />
        </div>

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-ins-paras">
            Insights Paragraphs (separate paragraphs with a line break)
          </label>
          <textarea
            id="cs-ins-paras"
            rows={3}
            value={paragraphsToText(study.insightsParagraphs)}
            onChange={(e) => {
              const parsed = textToParagraphs(e.target.value);
              onChange({
                ...study,
                insightsParagraphs: parsed.length > 0 ? parsed : [e.target.value],
              });
            }}
            className="tf-admin-input tf-admin-textarea"
          />
        </div>

        <StringListEditor
          id="cs-solutions-input"
          label="Key Solutions Built"
          values={study.solutions}
          placeholder="Add solution item and press Add"
          maxItems={10}
          onChange={(next) => onChange({ ...study, solutions: next })}
        />

        <StringListEditor
          id="cs-stack-input"
          label="Technology Stack"
          values={study.techStack}
          placeholder="Add tech (e.g. Next.js, MySQL) and press Add"
          maxItems={16}
          onChange={(next) => onChange({ ...study, techStack: next })}
        />
      </section>

      {/* 05 · Implementation & Gallery */}
      <section className="tf-admin-section-card">
        <h3 className="tf-admin-section-card__title">05 · Implementation & Showcase Gallery</h3>
        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-impl-heading">
            Implementation Heading
          </label>
          <input
            id="cs-impl-heading"
            type="text"
            maxLength={240}
            value={study.implementationHeading}
            onChange={(e) => onChange({ ...study, implementationHeading: e.target.value })}
            className="tf-admin-input"
          />
        </div>

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-impl-paras">
            Implementation Paragraphs
          </label>
          <textarea
            id="cs-impl-paras"
            rows={3}
            value={paragraphsToText(study.implementationParagraphs)}
            onChange={(e) => {
              const parsed = textToParagraphs(e.target.value);
              onChange({
                ...study,
                implementationParagraphs: parsed.length > 0 ? parsed : [e.target.value],
              });
            }}
            className="tf-admin-input tf-admin-textarea"
          />
        </div>

        <AssetUploadRow
          id="cs-impl-img"
          label="Primary Implementation Showcase Image"
          value={study.implementationImage}
          uploadKey="detail-impl"
          uploadingKey={uploadingKey}
          placeholder="/api/portfolio/media/... or /images/portfolio/..."
          onValueChange={(url) => onChange({ ...study, implementationImage: url })}
          onUploadAsset={onUploadAsset}
        />

        <AssetUploadRow
          id="cs-gal-1"
          label="Gallery Shot 1"
          value={study.galleryImages[0]}
          uploadKey="detail-gal-1"
          uploadingKey={uploadingKey}
          placeholder="/api/portfolio/media/... or /images/portfolio/..."
          onValueChange={(url) =>
            onChange({ ...study, galleryImages: [url, study.galleryImages[1]] })
          }
          onUploadAsset={onUploadAsset}
        />

        <AssetUploadRow
          id="cs-gal-2"
          label="Gallery Shot 2"
          value={study.galleryImages[1]}
          uploadKey="detail-gal-2"
          uploadingKey={uploadingKey}
          placeholder="/api/portfolio/media/... or /images/portfolio/..."
          onValueChange={(url) =>
            onChange({ ...study, galleryImages: [study.galleryImages[0], url] })
          }
          onUploadAsset={onUploadAsset}
        />
      </section>

      {/* 06 · Outcomes & KPI Metrics */}
      <section className="tf-admin-section-card">
        <h3 className="tf-admin-section-card__title">06 · Results & KPI Metrics</h3>
        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-out-heading">
            Outcome Heading
          </label>
          <input
            id="cs-out-heading"
            type="text"
            maxLength={240}
            value={study.outcomeHeading}
            onChange={(e) => onChange({ ...study, outcomeHeading: e.target.value })}
            className="tf-admin-input"
          />
        </div>

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-out-paras">
            Outcome Summary Paragraphs
          </label>
          <textarea
            id="cs-out-paras"
            rows={2}
            value={paragraphsToText(study.outcomeParagraphs)}
            onChange={(e) => {
              const parsed = textToParagraphs(e.target.value);
              onChange({
                ...study,
                outcomeParagraphs: parsed.length > 0 ? parsed : [e.target.value],
              });
            }}
            className="tf-admin-input tf-admin-textarea"
          />
        </div>

        <div className="tf-admin-metrics-head">
          <span className="tf-admin-label">KPI Metric Tiles ({study.metrics.length}/6)</span>
          <button
            type="button"
            onClick={addMetric}
            disabled={study.metrics.length >= 6}
            className="tf-admin-btn-secondary is-compact"
          >
            + Add Metric
          </button>
        </div>

        <div className="tf-admin-metrics-list">
          {study.metrics.map((metric, idx) => (
            <div key={idx} className="tf-admin-metric-row">
              <input
                type="text"
                maxLength={32}
                value={metric.value}
                onChange={(e) => updateMetric(idx, { value: e.target.value })}
                placeholder="e.g. 3.4x"
                aria-label={`Metric ${idx + 1} value`}
                className="tf-admin-input tf-admin-metric-val"
              />
              <input
                type="text"
                maxLength={200}
                value={metric.label}
                onChange={(e) => updateMetric(idx, { label: e.target.value })}
                placeholder="Metric description"
                aria-label={`Metric ${idx + 1} label`}
                className="tf-admin-input"
              />
              <button
                type="button"
                disabled={study.metrics.length <= 1}
                onClick={() => removeMetric(idx)}
                className="tf-admin-btn-danger is-compact"
                aria-label={`Remove metric ${idx + 1}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 07 · Last Words & Takeaways */}
      <section className="tf-admin-section-card">
        <h3 className="tf-admin-section-card__title">07 · Closing Takeaways</h3>
        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-lw-heading">
            Closing Section Heading
          </label>
          <input
            id="cs-lw-heading"
            type="text"
            maxLength={240}
            value={study.lastWordsHeading}
            onChange={(e) => onChange({ ...study, lastWordsHeading: e.target.value })}
            className="tf-admin-input"
          />
        </div>

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-lw-intro">
            Checklist Intro Line
          </label>
          <input
            id="cs-lw-intro"
            type="text"
            maxLength={400}
            value={study.lastWordsIntro}
            onChange={(e) => onChange({ ...study, lastWordsIntro: e.target.value })}
            className="tf-admin-input"
          />
        </div>

        <StringListEditor
          id="cs-lw-checklist"
          label="Deliverables & Architecture Checklist"
          values={study.lastWordsChecklist}
          placeholder="Add checklist bullet and press Add"
          maxItems={12}
          onChange={(next) => onChange({ ...study, lastWordsChecklist: next })}
        />

        <div className="tf-admin-field">
          <label className="tf-admin-label" htmlFor="cs-lw-closing">
            Closing Paragraphs
          </label>
          <textarea
            id="cs-lw-closing"
            rows={2}
            value={paragraphsToText(study.lastWordsClosing)}
            onChange={(e) => {
              const parsed = textToParagraphs(e.target.value);
              onChange({
                ...study,
                lastWordsClosing: parsed.length > 0 ? parsed : [e.target.value],
              });
            }}
            className="tf-admin-input tf-admin-textarea"
          />
        </div>
      </section>
    </div>
  );
}
