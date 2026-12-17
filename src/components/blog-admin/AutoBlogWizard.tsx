"use client";

import React, { useEffect, useState } from "react";
import type { BlogDetailTemplateId, BlogPost } from "@/data/blogPosts";
import type { BlogStoreSource } from "@/lib/blogStore";
import {
  BLOG_DETAIL_TEMPLATES,
  GENERATOR_AUDIENCES,
  GENERATOR_CATEGORIES,
  GENERATOR_FORMATS,
  GENERATOR_TONES,
  getCategoryConfig,
} from "@/data/blogTemplates";

interface AutoBlogWizardProps {
  onCancel: () => void;
  onGenerated: (payload: {
    post: BlogPost;
    posts: BlogPost[];
    source?: BlogStoreSource;
    sourcesAnalyzed: number;
    originalityScore: number;
  }) => void;
}

const GENERATION_STAGES = [
  "Scanning global tech & industry news networks (Google News, Hacker News, DEV, official feeds)…",
  "Reading & analyzing full source articles, technical signals & real benchmarks…",
  "Synthesizing natural human-grade editorial copy & checking 0% verbatim copy overlap…",
  "Rendering bespoke TechForbs cover & inline visual diagrams straight into Hostinger MySQL…",
];

function TemplateMiniWireframe({ id }: { id: BlogDetailTemplateId }) {
  if (id === "magazine-toc") {
    return (
      <div className="tf-wp-wireframe" aria-hidden="true">
        <div className="tf-wf-split">
          <div className="tf-wf-col">
            <div className="tf-wf-bar w-40 is-accent" />
            <div className="tf-wf-bar w-90" />
            <div className="tf-wf-bar w-70" />
          </div>
          <div className="tf-wf-box h-26 is-accent-tint" />
        </div>
        <div className="tf-wf-split-toc">
          <div className="tf-wf-box h-34 is-subtle" />
          <div className="tf-wf-col">
            <div className="tf-wf-bar w-85" />
            <div className="tf-wf-bar w-95" />
            <div className="tf-wf-bar w-60" />
          </div>
        </div>
      </div>
    );
  }
  if (id === "tech-blueprint") {
    return (
      <div className="tf-wp-wireframe" aria-hidden="true">
        <div className="tf-wf-bar w-50 is-accent" />
        <div className="tf-wf-bar w-85" />
        <div className="tf-wf-4grid">
          <div className="tf-wf-chip" />
          <div className="tf-wf-chip" />
          <div className="tf-wf-chip" />
          <div className="tf-wf-chip" />
        </div>
        <div className="tf-wf-box h-26 is-accent-tint" />
      </div>
    );
  }
  if (id === "executive-spotlight") {
    return (
      <div className="tf-wp-wireframe" aria-hidden="true">
        <div className="tf-wf-center">
          <div className="tf-wf-bar w-40 is-accent" />
          <div className="tf-wf-bar w-85" />
        </div>
        <div className="tf-wf-box h-24 is-accent-tint" />
        <div className="tf-wf-3grid">
          <div className="tf-wf-chip" />
          <div className="tf-wf-chip" />
          <div className="tf-wf-chip" />
        </div>
      </div>
    );
  }
  return (
    <div className="tf-wp-wireframe" aria-hidden="true">
      <div className="tf-wf-center">
        <div className="tf-wf-bar w-50 is-accent" />
        <div className="tf-wf-bar w-85" />
      </div>
      <div className="tf-wf-box h-28 is-accent-tint" />
      <div className="tf-wf-bar w-90" />
    </div>
  );
}

export function AutoBlogWizard({ onCancel, onGenerated }: AutoBlogWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [category, setCategory] = useState<string>(GENERATOR_CATEGORIES[0].id);
  const categoryCfg = getCategoryConfig(category);

  const [topic, setTopic] = useState<string>(GENERATOR_CATEGORIES[0].suggestedTopics[0]);
  const [customKeywords, setCustomKeywords] = useState<string>("");
  const [domainAnswer, setDomainAnswer] = useState<string>(
    GENERATOR_CATEGORIES[0].domainQuestion.options[0].value
  );
  const [audience, setAudience] = useState<string>(GENERATOR_AUDIENCES[1].value);
  const [format, setFormat] = useState<string>(GENERATOR_FORMATS[1].value);
  const [tone, setTone] = useState<string>(GENERATOR_TONES[0].value);
  const [author, setAuthor] = useState<string>("TechForbs Editorial");
  const [templateId, setTemplateId] = useState<BlogDetailTemplateId>("magazine-toc");

  const [generating, setGenerating] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!generating) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => Math.min(GENERATION_STAGES.length - 1, prev + 1));
    }, 1800);
    return () => window.clearInterval(timer);
  }, [generating]);

  function handleSelectCategory(nextCatId: string) {
    const cfg = getCategoryConfig(nextCatId);
    setCategory(cfg.id);
    setTopic(cfg.suggestedTopics[0]);
    setDomainAnswer(cfg.domainQuestion.options[0].value);
  }

  async function handleGenerate() {
    if (!topic.trim() || topic.trim().length < 4) {
      setError("Please select a suggested topic or enter your own headline focus.");
      setStep(1);
      return;
    }
    setError(null);
    setStageIdx(0);
    setGenerating(true);

    try {
      const res = await fetch("/api/blog/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          topic: topic.trim(),
          domainAnswer,
          audience,
          format,
          tone,
          customKeywords: customKeywords.trim(),
          templateId,
          author: author.trim() || "TechForbs Editorial",
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        post?: BlogPost;
        posts?: BlogPost[];
        source?: BlogStoreSource;
        sourcesAnalyzed?: number;
        originalityScore?: number;
        error?: string;
      };

      if (!res.ok || !data.post) {
        setError(data.error || "Auto-generation failed. Please try again.");
        setGenerating(false);
        return;
      }

      onGenerated({
        post: data.post,
        posts: Array.isArray(data.posts) ? data.posts : [data.post],
        source: data.source,
        sourcesAnalyzed: data.sourcesAnalyzed ?? 0,
        originalityScore: data.originalityScore ?? 100,
      });
    } catch {
      setError("Network error while researching global sources. Please retry.");
      setGenerating(false);
    }
  }

  return (
    <div className="tf-wp-wizard-shell">
      <div className="tf-wp-wizard-hero">
        <div>
          <div className="tf-wp-wizard-eyebrow">
            AUTONOMOUS EDITORIAL STUDIO · GLOBAL SOURCE RESEARCH
          </div>
          <h2 className="tf-wp-wizard-title">
            Auto-Generate a Researched, Original TechForbs Blog Post
          </h2>
          <p className="tf-wp-wizard-sub">
            Answer 3 quick steps below. Blog Studio fetches recent global articles &amp; industry
            news, distills key facts with 0% verbatim copying, generates custom TechForbs visuals
            into MySQL, and opens a complete Draft ready for review.
          </p>
        </div>

        <button
          type="button"
          className="tf-adm-btn-ghost tf-adm-is-sm"
          onClick={onCancel}
          disabled={generating}
        >
          ← Back to Posts
        </button>
      </div>

      <div className="tf-wp-wizard-steps" role="tablist" aria-label="Auto-Generate Steps">
        {[
          { num: 1 as const, label: "1. Category & Topic Focus" },
          { num: 2 as const, label: "2. Audience & Strategy Questions" },
          { num: 3 as const, label: "3. Post Page UI Template & Generate" },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            role="tab"
            aria-selected={step === item.num}
            disabled={generating}
            onClick={() => setStep(item.num)}
            className={`tf-wp-wizard-step-tab ${step === item.num ? "is-active" : ""} ${
              step > item.num ? "is-done" : ""
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="tf-adm-banner is-error" role="alert">
          {error}
        </div>
      )}

      {generating ? (
        <div className="tf-adm-card tf-wp-gen-progress-card">
          <div className="tf-wp-gen-spinner" aria-hidden="true" />
          <h3 className="tf-adm-card-title" style={{ textAlign: "center", fontSize: "18px" }}>
            Researching Global Sources &amp; Assembling Your Draft…
          </h3>
          <p className="tf-adm-card-sub" style={{ textAlign: "center", maxWidth: "560px", margin: "4px auto 18px" }}>
            {GENERATION_STAGES[stageIdx]}
          </p>
          <div className="tf-wp-gen-checklist">
            {GENERATION_STAGES.map((label, idx) => (
              <div
                key={label}
                className={`tf-wp-gen-stage ${
                  idx < stageIdx ? "is-done" : idx === stageIdx ? "is-running" : ""
                }`}
              >
                <span>{idx < stageIdx ? "✓" : idx === stageIdx ? "●" : "○"}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <section className="tf-adm-card">
                <div className="tf-adm-card-head">
                  <div>
                    <h3 className="tf-adm-card-title">
                      Question 1 · Which Category Should This Blog Cover?
                    </h3>
                    <p className="tf-adm-card-sub">
                      Selecting a category tailors the live news search queries, domain questions,
                      and custom visual color language automatically.
                    </p>
                  </div>
                </div>

                <div className="tf-wp-choice-grid-4">
                  {GENERATOR_CATEGORIES.map((cat) => {
                    const selected = cat.id === category;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`tf-wp-choice-card ${selected ? "is-selected" : ""}`}
                      >
                        <div className="tf-wp-choice-title">{cat.label}</div>
                        <div className="tf-wp-choice-hint">{cat.description}</div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="tf-adm-card">
                <div className="tf-adm-card-head">
                  <div>
                    <h3 className="tf-adm-card-title">
                      Question 2 · Choose a Curated Topic or Enter Your Own Headline Angle
                    </h3>
                    <p className="tf-adm-card-sub">
                      Pick one of the {categoryCfg.label} topics below or edit the title field
                      directly to steer global news research.
                    </p>
                  </div>
                </div>

                <div className="tf-wp-topic-pills">
                  {categoryCfg.suggestedTopics.map((suggested) => {
                    const selected = topic.trim() === suggested;
                    return (
                      <button
                        key={suggested}
                        type="button"
                        onClick={() => setTopic(suggested)}
                        className={`tf-wp-topic-pill ${selected ? "is-selected" : ""}`}
                      >
                        {suggested}
                      </button>
                    );
                  })}
                </div>

                <div className="tf-adm-grid-2" style={{ marginTop: "14px" }}>
                  <div className="tf-adm-field">
                    <label className="tf-adm-label" htmlFor="gen-custom-topic">
                      Article Topic / Working Headline *
                    </label>
                    <input
                      id="gen-custom-topic"
                      type="text"
                      className="tf-adm-input"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      maxLength={200}
                      placeholder="Enter or customize the article topic..."
                    />
                  </div>
                  <div className="tf-adm-field">
                    <label className="tf-adm-label" htmlFor="gen-keywords">
                      Optional Focus Keywords (Comma-Separated)
                    </label>
                    <input
                      id="gen-keywords"
                      type="text"
                      className="tf-adm-input"
                      value={customKeywords}
                      onChange={(e) => setCustomKeywords(e.target.value)}
                      maxLength={200}
                      placeholder="e.g. Core Web Vitals, Checkout Functions, Redis"
                    />
                  </div>
                </div>
              </section>

              <div className="tf-wp-wizard-footer">
                <span className="tf-adm-hint">
                  Step 1 of 3 · Category: <strong>{categoryCfg.label}</strong>
                </span>
                <button
                  type="button"
                  className="tf-adm-btn-primary"
                  onClick={() => setStep(2)}
                >
                  Next: Audience &amp; Category Questions →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <section className="tf-adm-card">
                <div className="tf-adm-card-head">
                  <div>
                    <h3 className="tf-adm-card-title">
                      Question 3 ({categoryCfg.label}) · {categoryCfg.domainQuestion.label}
                    </h3>
                    <p className="tf-adm-card-sub">
                      Shapes the technical recommendations, trade-off analysis, and inline priority
                      charts generated inside this post.
                    </p>
                  </div>
                </div>

                <div className="tf-wp-choice-grid-2">
                  {categoryCfg.domainQuestion.options.map((opt) => {
                    const selected = domainAnswer === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDomainAnswer(opt.value)}
                        className={`tf-wp-choice-card ${selected ? "is-selected" : ""}`}
                      >
                        <div className="tf-wp-choice-title">{opt.label}</div>
                        <div className="tf-wp-choice-hint">{opt.hint}</div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="tf-adm-card">
                <div className="tf-adm-card-head">
                  <div>
                    <h3 className="tf-adm-card-title">
                      Question 4 · Target Audience &amp; Article Format
                    </h3>
                    <p className="tf-adm-card-sub">
                      Controls reader depth, voice, and decision tables without sounding robotic.
                    </p>
                  </div>
                </div>

                <div className="tf-adm-label" style={{ marginBottom: "8px" }}>
                  Target Reader Persona
                </div>
                <div className="tf-wp-choice-grid-4" style={{ marginBottom: "18px" }}>
                  {GENERATOR_AUDIENCES.map((aud) => (
                    <button
                      key={aud.value}
                      type="button"
                      onClick={() => setAudience(aud.value)}
                      className={`tf-wp-choice-card ${
                        audience === aud.value ? "is-selected" : ""
                      }`}
                    >
                      <div className="tf-wp-choice-title">{aud.label}</div>
                      <div className="tf-wp-choice-hint">{aud.hint}</div>
                    </button>
                  ))}
                </div>

                <div className="tf-adm-label" style={{ marginBottom: "8px" }}>
                  Editorial Structure / Format
                </div>
                <div className="tf-wp-choice-grid-4" style={{ marginBottom: "18px" }}>
                  {GENERATOR_FORMATS.map((fmt) => (
                    <button
                      key={fmt.value}
                      type="button"
                      onClick={() => setFormat(fmt.value)}
                      className={`tf-wp-choice-card ${
                        format === fmt.value ? "is-selected" : ""
                      }`}
                    >
                      <div className="tf-wp-choice-title">{fmt.label}</div>
                      <div className="tf-wp-choice-hint">{fmt.hint}</div>
                    </button>
                  ))}
                </div>

                <div className="tf-adm-grid-2">
                  <div className="tf-adm-field">
                    <label className="tf-adm-label" htmlFor="gen-tone">
                      Writing Tone
                    </label>
                    <select
                      id="gen-tone"
                      className="tf-adm-select"
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                    >
                      {GENERATOR_TONES.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label} — {t.hint}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="tf-adm-field">
                    <label className="tf-adm-label" htmlFor="gen-author">
                      Byline Author Name
                    </label>
                    <input
                      id="gen-author"
                      type="text"
                      className="tf-adm-input"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      maxLength={100}
                      placeholder="TechForbs Editorial"
                    />
                  </div>
                </div>
              </section>

              <div className="tf-wp-wizard-footer">
                <button
                  type="button"
                  className="tf-adm-btn-ghost"
                  onClick={() => setStep(1)}
                >
                  ← Back to Category
                </button>
                <button
                  type="button"
                  className="tf-adm-btn-primary"
                  onClick={() => setStep(3)}
                >
                  Next: Choose Blog UI Design Template →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <section className="tf-adm-card">
                <div className="tf-adm-card-head">
                  <div>
                    <h3 className="tf-adm-card-title">
                      Question 5 · Select Theme UI Design Template for This Blog Post Page
                    </h3>
                    <p className="tf-adm-card-sub">
                      Choose how /blog/[slug] renders visually for readers. You can also switch
                      between any of these 4 UI templates inside the editor later.
                    </p>
                  </div>
                </div>

                <div className="tf-wp-tpl-grid">
                  {BLOG_DETAIL_TEMPLATES.map((tpl) => {
                    const selected = templateId === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setTemplateId(tpl.id)}
                        className={`tf-wp-tpl-card ${selected ? "is-selected" : ""}`}
                      >
                        <TemplateMiniWireframe id={tpl.id} />
                        <div className="tf-wp-tpl-head">
                          <span className="tf-wp-tpl-name">{tpl.name}</span>
                          <span className="tf-wp-tpl-badge">{tpl.badge}</span>
                        </div>
                        <p className="tf-wp-tpl-desc">{tpl.tagline}</p>
                        <div className="tf-wp-tpl-features">
                          {tpl.features.map((f) => (
                            <span key={f} className="tf-wp-tpl-feat-pill">
                              {f}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="tf-adm-card">
                <div className="tf-adm-card-head">
                  <div>
                    <h3 className="tf-adm-card-title">
                      Ready to Research &amp; Generate Original Draft
                    </h3>
                    <p className="tf-adm-card-sub">
                      Review your questionnaire selections before starting live global research.
                    </p>
                  </div>
                </div>

                <div className="tf-wp-summary-grid">
                  <div>
                    <span className="tf-wp-summary-k">Category</span>
                    <strong className="tf-wp-summary-v">{categoryCfg.label}</strong>
                  </div>
                  <div>
                    <span className="tf-wp-summary-k">Topic</span>
                    <strong className="tf-wp-summary-v">{topic}</strong>
                  </div>
                  <div>
                    <span className="tf-wp-summary-k">Focus Priority</span>
                    <strong className="tf-wp-summary-v">{domainAnswer}</strong>
                  </div>
                  <div>
                    <span className="tf-wp-summary-k">Audience &amp; Format</span>
                    <strong className="tf-wp-summary-v">
                      {audience} · {format}
                    </strong>
                  </div>
                </div>

                <div className="tf-wp-copyright-shield-note">
                  <strong>Originality &amp; Copyright Protection Included:</strong> Generates 100%
                  original prose (verified via 5-gram anti-copy check against analyzed external
                  pages) + 3 bespoke TechForbs cover &amp; diagram artworks stored directly in
                  Hostinger MySQL—zero third-party image hotlinks, saved safely as Draft Preview.
                </div>
              </section>

              <div className="tf-wp-wizard-footer">
                <button
                  type="button"
                  className="tf-adm-btn-ghost"
                  onClick={() => setStep(2)}
                >
                  ← Back to Questions
                </button>
                <button
                  type="button"
                  className="tf-adm-btn-primary"
                  onClick={handleGenerate}
                >
                  ✨ Research Global Sources &amp; Generate Draft
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
