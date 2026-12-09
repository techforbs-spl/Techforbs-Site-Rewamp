"use client";

import React from "react";
import type { SiteCmsConfig, SiteCmsSectionKey } from "@/data/siteCmsDefaults";
import {
  AdminCard,
  AdminField,
  AdminImageField,
  AdminStringChips,
  AdminTextArea,
  PublishTogglePill,
} from "./AdminSharedControls";

export interface HomeSectionEditorProps {
  sectionKey: Exclude<SiteCmsSectionKey, "navbar" | "footer">;
  home: SiteCmsConfig["home"];
  onChange: (nextHome: SiteCmsConfig["home"]) => void;
  uploadingKey: string | null;
  onUploadAsset: (
    file: File | undefined,
    uploadKey: string,
    applyUrl: (url: string) => void
  ) => Promise<void>;
  onJumpToPortfolio?: () => void;
}

function moveItem<T>(arr: T[], idx: number, dir: -1 | 1): T[] {
  const target = idx + dir;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(idx, 1);
  copy.splice(target, 0, moved);
  return copy;
}

export default function HomeSectionEditors({
  sectionKey,
  home,
  onChange,
  uploadingKey,
  onUploadAsset,
  onJumpToPortfolio,
}: HomeSectionEditorProps) {
  if (sectionKey === "home.hero") {
    const hero = home.hero;
    const setHero = (patch: Partial<typeof hero>) =>
      onChange({ ...home, hero: { ...hero, ...patch } });

    return (
      <div className="tf-admin-stack">
        <AdminCard
          title="Hero Headline & Kinetic Word Cycle"
          subtitle="Edit static prefix words, cycling accent keywords, supporting text, and CTA target."
          rightAction={
            <PublishTogglePill
              visible={hero.visible}
              onChange={(visible) => setHero({ visible })}
            />
          }
        >
          <div className="tf-adm-grid-3">
            <AdminField
              id="hero-w1"
              label="Headline Word 1"
              value={hero.word1}
              onChange={(word1) => setHero({ word1 })}
            />
            <AdminField
              id="hero-w2"
              label="Headline Word 2"
              value={hero.word2}
              onChange={(word2) => setHero({ word2 })}
            />
            <AdminField
              id="hero-w3"
              label="Headline Word 3"
              value={hero.word3}
              onChange={(word3) => setHero({ word3 })}
            />
          </div>

          <AdminStringChips
            id="hero-rotate-words"
            label="Rotating Accent Words"
            values={hero.rotatingWords}
            onChange={(rotatingWords) =>
              setHero({ rotatingWords: rotatingWords.length > 0 ? rotatingWords : ["sell."] })
            }
            placeholder="Add accent word (e.g. convert.)"
            maxItems={8}
          />

          <div className="tf-adm-grid-3">
            <AdminField
              id="hero-interval"
              label="Cycle Speed (ms)"
              type="number"
              value={String(hero.rotateInterval)}
              onChange={(val) =>
                setHero({ rotateInterval: Math.max(800, Number(val) || 2400) })
              }
            />
            <AdminField
              id="hero-sr"
              label="SEO / Screen-Reader Headline"
              value={hero.srHeadline}
              onChange={(srHeadline) => setHero({ srHeadline })}
            />
            <AdminField
              id="hero-cta"
              label="Mobile Contact Button Target"
              value={hero.ctaHref}
              onChange={(ctaHref) => setHero({ ctaHref })}
            />
          </div>

          <AdminTextArea
            id="hero-support"
            label="Supporting Description (Tablet & Mobile)"
            value={hero.supportingText}
            onChange={(supportingText) => setHero({ supportingText })}
            rows={2}
          />
        </AdminCard>

        <AdminCard
          title="Hero Background Media"
          subtitle="Upload custom hero background artwork for desktop and mobile viewports (stored directly in Hostinger MySQL)."
        >
          <div className="tf-adm-grid-2">
            <AdminImageField
              id="hero-bg-desktop"
              label="Desktop Background Image"
              value={hero.backgroundImage}
              uploadKey="hero-bg-desktop"
              uploadingKey={uploadingKey}
              onUploadAsset={onUploadAsset}
              onChange={(backgroundImage) => setHero({ backgroundImage })}
            />
            <AdminImageField
              id="hero-bg-mobile"
              label="Mobile Background Image"
              value={hero.mobileBackgroundImage}
              uploadKey="hero-bg-mobile"
              uploadingKey={uploadingKey}
              onUploadAsset={onUploadAsset}
              onChange={(mobileBackgroundImage) => setHero({ mobileBackgroundImage })}
            />
          </div>
          <AdminField
            id="hero-bg-alt"
            label="Background Image Alt Description"
            value={hero.backgroundAlt}
            onChange={(backgroundAlt) => setHero({ backgroundAlt })}
          />
        </AdminCard>
      </div>
    );
  }

  if (sectionKey === "home.buildFor") {
    const bf = home.buildFor;
    const setBf = (patch: Partial<typeof bf>) =>
      onChange({ ...home, buildFor: { ...bf, ...patch } });

    return (
      <div className="tf-admin-stack">
        <AdminCard
          title="Who We Build For — Section Copy"
          subtitle="Control section heading, eyebrow, kinetic intro copy, and overall visibility."
          rightAction={
            <PublishTogglePill
              visible={bf.visible}
              onChange={(visible) => setBf({ visible })}
            />
          }
        >
          <div className="tf-adm-grid-2">
            <AdminField
              id="bf-label"
              label="Section Eyebrow Label"
              value={bf.label}
              onChange={(label) => setBf({ label })}
            />
            <AdminField
              id="bf-title"
              label="Main Section Heading"
              value={bf.title}
              onChange={(title) => setBf({ title })}
            />
          </div>
          <div className="tf-adm-grid-2">
            <AdminTextArea
              id="bf-prefix"
              label="Intro Copy Before Highlighted Audience"
              value={bf.descriptionPrefix}
              onChange={(descriptionPrefix) => setBf({ descriptionPrefix })}
              rows={2}
            />
            <AdminTextArea
              id="bf-suffix"
              label="Intro Copy After Highlighted Audience"
              value={bf.descriptionSuffix}
              onChange={(descriptionSuffix) => setBf({ descriptionSuffix })}
              rows={2}
            />
          </div>
        </AdminCard>

        <AdminCard
          title={`Audience Cards (${bf.cards.length})`}
          subtitle="Add, reorder, upload icons & imagery, edit copy, or hide individual audience cards."
          rightAction={
            <button
              type="button"
              onClick={() =>
                setBf({
                  cards: [
                    ...bf.cards,
                    {
                      id: `bf-${Date.now()}`,
                      title: "New Segment",
                      icon: "/images/ui/6aaa94c9e50f2cf960d45869_build-icon-4.svg",
                      tag: "Built for scale",
                      image: "/images/ui/6aab97f523a7b38046bf5536_c909f9dc33e9f94bea483fcf8f0dbc73_build-card-wider-1.webp",
                      text: "Tailored full-stack architecture and dedicated sprint delivery for ambitious digital teams.",
                      highlight: "Fast execution backed by senior engineers.",
                      kineticHeading: "for New Segment.",
                      kineticPara: "New Segment",
                      visible: true,
                    },
                  ],
                })
              }
              className="tf-adm-btn-primary tf-adm-is-sm"
            >
              + Add Audience Card
            </button>
          }
        >
          {bf.cards.map((card, idx) => {
            const updateCard = (patch: Partial<typeof card>) => {
              const next = [...bf.cards];
              next[idx] = { ...card, ...patch };
              setBf({ cards: next });
            };
            return (
              <div key={card.id || idx} className="tf-adm-item-row">
                <div className="tf-adm-item-bar">
                  <span className="tf-adm-item-num">
                    #{idx + 1} · {card.title}
                  </span>
                  <div className="tf-adm-item-controls">
                    <PublishTogglePill
                      visible={card.visible !== false}
                      onChange={(visible) => updateCard({ visible })}
                    />
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => setBf({ cards: moveItem(bf.cards, idx, -1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === bf.cards.length - 1}
                      onClick={() => setBf({ cards: moveItem(bf.cards, idx, 1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      disabled={bf.cards.length <= 1}
                      onClick={() =>
                        setBf({ cards: bf.cards.filter((_, i) => i !== idx) })
                      }
                      className="tf-adm-btn-danger tf-adm-is-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="tf-adm-grid-2">
                  <AdminField
                    id={`bf-card-title-${idx}`}
                    label="Card Title"
                    value={card.title}
                    onChange={(title) => updateCard({ title })}
                  />
                  <AdminField
                    id={`bf-card-tag-${idx}`}
                    label="Top Pill Tag"
                    value={card.tag}
                    onChange={(tag) => updateCard({ tag })}
                  />
                  <AdminField
                    id={`bf-card-kh-${idx}`}
                    label="Animated Heading Phrase"
                    value={card.kineticHeading || `for ${card.title}.`}
                    onChange={(kineticHeading) => updateCard({ kineticHeading })}
                  />
                  <AdminField
                    id={`bf-card-kp-${idx}`}
                    label="Highlighted Paragraph Word"
                    value={card.kineticPara || card.title}
                    onChange={(kineticPara) => updateCard({ kineticPara })}
                  />
                </div>

                <div className="tf-adm-grid-2">
                  <AdminImageField
                    id={`bf-card-icon-${idx}`}
                    label="Header Small Icon"
                    value={card.icon}
                    uploadKey={`bf-icon-${idx}`}
                    uploadingKey={uploadingKey}
                    onUploadAsset={onUploadAsset}
                    onChange={(icon) => updateCard({ icon })}
                  />
                  <AdminImageField
                    id={`bf-card-img-${idx}`}
                    label="Main Feature Artwork"
                    value={card.image}
                    uploadKey={`bf-img-${idx}`}
                    uploadingKey={uploadingKey}
                    onUploadAsset={onUploadAsset}
                    onChange={(image) => updateCard({ image })}
                  />
                </div>

                <AdminTextArea
                  id={`bf-card-text-${idx}`}
                  label="Main Card Paragraph"
                  value={card.text}
                  onChange={(text) => updateCard({ text })}
                  rows={2}
                />
                <AdminField
                  id={`bf-card-hl-${idx}`}
                  label="Highlighted Bottom Callout"
                  value={card.highlight}
                  onChange={(highlight) => updateCard({ highlight })}
                />
              </div>
            );
          })}
        </AdminCard>
      </div>
    );
  }

  if (sectionKey === "home.brandLogos") {
    const bl = home.brandLogos;
    const setBl = (patch: Partial<typeof bl>) =>
      onChange({ ...home, brandLogos: { ...bl, ...patch } });

    return (
      <AdminCard
        title={`Brand Partner Grid (${bl.logos.length} Brands)`}
        subtitle="Manage the homepage 10-brand showcase logo strip (upload logos, add links, reorder, or hide)."
        rightAction={
          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
            <PublishTogglePill
              visible={bl.visible}
              onChange={(visible) => setBl({ visible })}
            />
            <button
              type="button"
              onClick={() =>
                setBl({
                  logos: [
                    ...bl.logos,
                    {
                      id: `brand-${Date.now()}`,
                      name: "New Partner Brand",
                      src: "/images/clients/allmax-white.webp",
                      alt: "New Partner Brand",
                      width: 250,
                      height: 60,
                      maxHeight: "68px",
                      maxWidth: "250px",
                      link: "#",
                      visible: true,
                    },
                  ],
                })
              }
              className="tf-adm-btn-primary tf-adm-is-sm"
            >
              + Add Brand Logo
            </button>
          </div>
        }
      >
        {bl.logos.map((logo, idx) => {
          const updateLogo = (patch: Partial<typeof logo>) => {
            const next = [...bl.logos];
            next[idx] = { ...logo, ...patch };
            setBl({ logos: next });
          };
          return (
            <div key={logo.id || idx} className="tf-adm-item-row">
              <div className="tf-adm-item-bar">
                <span className="tf-adm-item-num">
                  #{idx + 1} · {logo.name}
                </span>
                <div className="tf-adm-item-controls">
                  <PublishTogglePill
                    visible={logo.visible !== false}
                    onChange={(visible) => updateLogo({ visible })}
                  />
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => setBl({ logos: moveItem(bl.logos, idx, -1) })}
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={idx === bl.logos.length - 1}
                    onClick={() => setBl({ logos: moveItem(bl.logos, idx, 1) })}
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    disabled={bl.logos.length <= 1}
                    onClick={() =>
                      setBl({ logos: bl.logos.filter((_, i) => i !== idx) })
                    }
                    className="tf-adm-btn-danger tf-adm-is-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="tf-adm-grid-3">
                <AdminField
                  id={`bl-name-${idx}`}
                  label="Brand Name"
                  value={logo.name}
                  onChange={(name) => updateLogo({ name })}
                />
                <AdminField
                  id={`bl-alt-${idx}`}
                  label="Alt Text"
                  value={logo.alt}
                  onChange={(alt) => updateLogo({ alt })}
                />
                <AdminField
                  id={`bl-link-${idx}`}
                  label="External / Case Study URL"
                  value={logo.link || "#"}
                  onChange={(link) => updateLogo({ link })}
                />
              </div>

              <div className="tf-adm-grid-2">
                <AdminImageField
                  id={`bl-src-${idx}`}
                  label="Logo Artwork"
                  value={logo.src}
                  uploadKey={`bl-src-${idx}`}
                  uploadingKey={uploadingKey}
                  onUploadAsset={onUploadAsset}
                  onChange={(src) => updateLogo({ src })}
                />
                <div className="tf-adm-grid-2">
                  <AdminField
                    id={`bl-mh-${idx}`}
                    label="Max Height CSS"
                    value={logo.maxHeight || "70px"}
                    onChange={(maxHeight) => updateLogo({ maxHeight })}
                  />
                  <AdminField
                    id={`bl-mw-${idx}`}
                    label="Max Width CSS"
                    value={logo.maxWidth || "260px"}
                    onChange={(maxWidth) => updateLogo({ maxWidth })}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </AdminCard>
    );
  }

  if (sectionKey === "home.customers") {
    const cust = home.customers;
    const setCust = (patch: Partial<typeof cust>) =>
      onChange({ ...home, customers: { ...cust, ...patch } });

    return (
      <div className="tf-admin-stack">
        <AdminCard
          title="Our Customers — Section Heading"
          subtitle="Edit eyebrow label and multi-line headline (including animated strikethrough word)."
          rightAction={
            <PublishTogglePill
              visible={cust.visible}
              onChange={(visible) => setCust({ visible })}
            />
          }
        >
          <div className="tf-adm-grid-2">
            <AdminField
              id="cust-label"
              label="Section Eyebrow Label"
              value={cust.label}
              onChange={(label) => setCust({ label })}
            />
            <AdminField
              id="cust-t1"
              label="Heading Line 1"
              value={cust.titleLine1}
              onChange={(titleLine1) => setCust({ titleLine1 })}
            />
            <AdminField
              id="cust-strike"
              label="Strikethrough Word"
              value={cust.strikethroughWord}
              onChange={(strikethroughWord) => setCust({ strikethroughWord })}
            />
            <AdminField
              id="cust-t2"
              label="Replacement Word"
              value={cust.titleLine2}
              onChange={(titleLine2) => setCust({ titleLine2 })}
            />
          </div>
          <AdminField
            id="cust-t3"
            label="Heading Final Phrase"
            value={cust.titleLine3}
            onChange={(titleLine3) => setCust({ titleLine3 })}
          />
        </AdminCard>

        <AdminCard
          title={`Customer Story Cards (${cust.cards.length})`}
          subtitle="Add, edit, upload photography & white brand logos, reorder, or hide customer cards."
          rightAction={
            <button
              type="button"
              onClick={() =>
                setCust({
                  cards: [
                    ...cust.cards,
                    {
                      id: `customer-${Date.now()}`,
                      brand: "New Customer Brand",
                      logo: "/images/customers/logos/gima-logo-white.png",
                      bgImage: "/images/customers/customer-02-gima.webp",
                      description:
                        "Enterprise commerce and bespoke engineering partner delivering measurable customer scale.",
                      visible: true,
                    },
                  ],
                })
              }
              className="tf-adm-btn-primary tf-adm-is-sm"
            >
              + Add Customer Card
            </button>
          }
        >
          {cust.cards.map((card, idx) => {
            const updateCard = (patch: Partial<typeof card>) => {
              const next = [...cust.cards];
              next[idx] = { ...card, ...patch };
              setCust({ cards: next });
            };
            return (
              <div key={card.id} className="tf-adm-item-row">
                <div className="tf-adm-item-bar">
                  <span className="tf-adm-item-num">
                    #{idx + 1} · {card.brand}
                  </span>
                  <div className="tf-adm-item-controls">
                    <PublishTogglePill
                      visible={card.visible !== false}
                      onChange={(visible) => updateCard({ visible })}
                    />
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => setCust({ cards: moveItem(cust.cards, idx, -1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === cust.cards.length - 1}
                      onClick={() => setCust({ cards: moveItem(cust.cards, idx, 1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      disabled={cust.cards.length <= 1}
                      onClick={() =>
                        setCust({ cards: cust.cards.filter((_, i) => i !== idx) })
                      }
                      className="tf-adm-btn-danger tf-adm-is-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <AdminField
                  id={`cust-brand-${idx}`}
                  label="Brand Name"
                  value={card.brand}
                  onChange={(brand) => updateCard({ brand })}
                />
                <div className="tf-adm-grid-2">
                  <AdminImageField
                    id={`cust-bg-${idx}`}
                    label="Card Background Photography"
                    value={card.bgImage}
                    uploadKey={`cust-bg-${idx}`}
                    uploadingKey={uploadingKey}
                    onUploadAsset={onUploadAsset}
                    onChange={(bgImage) => updateCard({ bgImage })}
                  />
                  <AdminImageField
                    id={`cust-logo-${idx}`}
                    label="Customer Brand Logo"
                    value={card.logo}
                    uploadKey={`cust-logo-${idx}`}
                    uploadingKey={uploadingKey}
                    onUploadAsset={onUploadAsset}
                    onChange={(logo) => updateCard({ logo })}
                  />
                </div>
                <AdminTextArea
                  id={`cust-desc-${idx}`}
                  label="Card Description"
                  value={card.description}
                  onChange={(description) => updateCard({ description })}
                  rows={2}
                />
              </div>
            );
          })}
        </AdminCard>
      </div>
    );
  }

  if (sectionKey === "home.solutions") {
    const sol = home.solutions;
    const setSol = (patch: Partial<typeof sol>) =>
      onChange({ ...home, solutions: { ...sol, ...patch } });

    return (
      <div className="tf-admin-stack">
        <AdminCard
          title="What We Do — Section Header"
          subtitle="Edit eyebrow, main section headline, and section visibility."
          rightAction={
            <PublishTogglePill
              visible={sol.visible}
              onChange={(visible) => setSol({ visible })}
            />
          }
        >
          <div className="tf-adm-grid-2">
            <AdminField
              id="sol-label"
              label="Section Eyebrow Label"
              value={sol.label}
              onChange={(label) => setSol({ label })}
            />
            <AdminField
              id="sol-title"
              label="Main Section Headline"
              value={sol.title}
              onChange={(title) => setSol({ title })}
            />
          </div>
        </AdminCard>

        <AdminCard
          title={`Service Categories (${sol.categories.length})`}
          subtitle="Manage all tabbed/scroll-pinned service categories and bullet subpoints."
          rightAction={
            <button
              type="button"
              onClick={() =>
                setSol({
                  categories: [
                    ...sol.categories,
                    {
                      id: `sol-${Date.now()}`,
                      name: "New Service Line",
                      tag: "Enterprise Capabilities",
                      description:
                        "Full-cycle strategy, architecture, and agile execution tailored for rapid scaling.",
                      items: [{ title: "Architecture Discovery" }, { title: "Custom Engineering" }],
                      visible: true,
                    },
                  ],
                })
              }
              className="tf-adm-btn-primary tf-adm-is-sm"
            >
              + Add Service Category
            </button>
          }
        >
          {sol.categories.map((cat, idx) => {
            const updateCat = (patch: Partial<typeof cat>) => {
              const next = [...sol.categories];
              next[idx] = { ...cat, ...patch };
              setSol({ categories: next });
            };
            return (
              <div key={cat.id} className="tf-adm-item-row">
                <div className="tf-adm-item-bar">
                  <span className="tf-adm-item-num">
                    #{idx + 1} · {cat.name}
                  </span>
                  <div className="tf-adm-item-controls">
                    <PublishTogglePill
                      visible={cat.visible !== false}
                      onChange={(visible) => updateCat({ visible })}
                    />
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        setSol({ categories: moveItem(sol.categories, idx, -1) })
                      }
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === sol.categories.length - 1}
                      onClick={() =>
                        setSol({ categories: moveItem(sol.categories, idx, 1) })
                      }
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      disabled={sol.categories.length <= 1}
                      onClick={() =>
                        setSol({
                          categories: sol.categories.filter((_, i) => i !== idx),
                        })
                      }
                      className="tf-adm-btn-danger tf-adm-is-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="tf-adm-grid-2">
                  <AdminField
                    id={`sol-name-${idx}`}
                    label="Tab / Category Title"
                    value={cat.name}
                    onChange={(name) => updateCat({ name })}
                  />
                  <AdminField
                    id={`sol-tag-${idx}`}
                    label="Badge Highlight Tag"
                    value={cat.tag}
                    onChange={(tag) => updateCat({ tag })}
                  />
                </div>
                <AdminTextArea
                  id={`sol-desc-${idx}`}
                  label="Category Description"
                  value={cat.description}
                  onChange={(description) => updateCat({ description })}
                  rows={2}
                />

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="tf-adm-label">Capability Bullet Items</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCat({ items: [...cat.items, { title: "New Capability" }] })
                      }
                      className="tf-adm-btn-secondary tf-adm-is-sm"
                    >
                      + Add Capability
                    </button>
                  </div>
                  <div className="tf-adm-grid-2">
                    {cat.items.map((pt, ptIdx) => (
                      <div key={ptIdx} style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                        <input
                          type="text"
                          value={pt.title}
                          onChange={(e) => {
                            const nextPts = [...cat.items];
                            nextPts[ptIdx] = { ...pt, title: e.target.value };
                            updateCat({ items: nextPts });
                          }}
                          className="tf-adm-input"
                          placeholder="Capability item"
                        />
                        <button
                          type="button"
                          disabled={cat.items.length <= 1}
                          onClick={() =>
                            updateCat({ items: cat.items.filter((_, pIdx) => pIdx !== ptIdx) })
                          }
                          className="tf-adm-btn-danger tf-adm-is-sm"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </AdminCard>
      </div>
    );
  }

  if (sectionKey === "home.portfolio") {
    const pf = home.portfolio;
    const setPf = (patch: Partial<typeof pf>) =>
      onChange({ ...home, portfolio: { ...pf, ...patch } });

    return (
      <AdminCard
        title="Home Page Portfolio Carousel Heading"
        subtitle="Customize the homepage Portfolio heading and toggle visibility. Individual brand cards are edited under Portfolio Page in the sidebar."
        rightAction={
          <PublishTogglePill
            visible={pf.visible}
            onChange={(visible) => setPf({ visible })}
          />
        }
      >
        <div className="tf-adm-grid-2">
          <AdminField
            id="pf-label"
            label="Section Eyebrow Label"
            value={pf.label}
            onChange={(label) => setPf({ label })}
          />
          <AdminField
            id="pf-prefix"
            label="Headline Prefix Text"
            value={pf.headingPrefix}
            onChange={(headingPrefix) => setPf({ headingPrefix })}
          />
          <AdminField
            id="pf-highlight"
            label="Circled Cyan Highlight Phrase"
            value={pf.headingHighlight}
            onChange={(headingHighlight) => setPf({ headingHighlight })}
          />
          <AdminField
            id="pf-suffix"
            label="Headline Suffix Word"
            value={pf.headingSuffix}
            onChange={(headingSuffix) => setPf({ headingSuffix })}
          />
        </div>

        {onJumpToPortfolio && (
          <div style={{ paddingTop: "8px", display: "flex", justifyContent: "flex-start" }}>
            <button
              type="button"
              onClick={onJumpToPortfolio}
              className="tf-adm-btn-brass"
            >
              Manage Individual Portfolio Brand Cards →
            </button>
          </div>
        )}
      </AdminCard>
    );
  }

  if (sectionKey === "home.testimonials") {
    const testi = home.testimonials;
    const setTesti = (patch: Partial<typeof testi>) =>
      onChange({ ...home, testimonials: { ...testi, ...patch } });

    return (
      <div className="tf-admin-stack">
        <AdminCard
          title="Testimonials — Section Header"
          subtitle="Manage eyebrow label, heading, and visibility of the orbital client testimonials stage."
          rightAction={
            <PublishTogglePill
              visible={testi.visible}
              onChange={(visible) => setTesti({ visible })}
            />
          }
        >
          <div className="tf-adm-grid-2">
            <AdminField
              id="testi-label"
              label="Section Eyebrow Label"
              value={testi.label}
              onChange={(label) => setTesti({ label })}
            />
            <AdminField
              id="testi-title"
              label="Centered Section Title"
              value={testi.title}
              onChange={(title) => setTesti({ title })}
            />
          </div>
        </AdminCard>

        <AdminCard
          title={`Client Testimonials (${testi.items.length})`}
          subtitle="Add, edit, upload client headshots & company logos, reorder, or hide any verified testimonial."
          rightAction={
            <button
              type="button"
              onClick={() =>
                setTesti({
                  items: [
                    ...testi.items,
                    {
                      id: `testi-${Date.now()}`,
                      name: "Client Executive",
                      company: "Partner Brand",
                      avatar: "/images/testimonials/avatar-male.svg",
                      logo: "/images/testimonials/logos/allmax-nutrition.png",
                      pullQuote: "Fast delivery and enterprise code quality",
                      fullQuote:
                        "“TechForbs shipped our entire platform migration seamlessly with measurable conversion gains.”",
                      visible: true,
                    },
                  ],
                })
              }
              className="tf-adm-btn-primary tf-adm-is-sm"
            >
              + Add Testimonial
            </button>
          }
        >
          {testi.items.map((item, idx) => {
            const updateItem = (patch: Partial<typeof item>) => {
              const next = [...testi.items];
              next[idx] = { ...item, ...patch };
              setTesti({ items: next });
            };
            return (
              <div key={item.id} className="tf-adm-item-row">
                <div className="tf-adm-item-bar">
                  <span className="tf-adm-item-num">
                    #{idx + 1} · {item.name} — {item.company}
                  </span>
                  <div className="tf-adm-item-controls">
                    <PublishTogglePill
                      visible={item.visible !== false}
                      onChange={(visible) => updateItem({ visible })}
                    />
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => setTesti({ items: moveItem(testi.items, idx, -1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === testi.items.length - 1}
                      onClick={() => setTesti({ items: moveItem(testi.items, idx, 1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      disabled={testi.items.length <= 1}
                      onClick={() =>
                        setTesti({ items: testi.items.filter((_, i) => i !== idx) })
                      }
                      className="tf-adm-btn-danger tf-adm-is-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="tf-adm-grid-2">
                  <AdminField
                    id={`testi-name-${idx}`}
                    label="Client Name"
                    value={item.name}
                    onChange={(name) => updateItem({ name })}
                  />
                  <AdminField
                    id={`testi-comp-${idx}`}
                    label="Company / Role"
                    value={item.company}
                    onChange={(company) => updateItem({ company })}
                  />
                  <AdminImageField
                    id={`testi-av-${idx}`}
                    label="Client Avatar Photo"
                    value={item.avatar}
                    uploadKey={`testi-av-${idx}`}
                    uploadingKey={uploadingKey}
                    onUploadAsset={onUploadAsset}
                    onChange={(avatar) => updateItem({ avatar })}
                  />
                  <AdminImageField
                    id={`testi-logo-${idx}`}
                    label="Client Company Logo"
                    value={item.logo}
                    uploadKey={`testi-logo-${idx}`}
                    uploadingKey={uploadingKey}
                    onUploadAsset={onUploadAsset}
                    onChange={(logo) => updateItem({ logo })}
                  />
                </div>

                <AdminField
                  id={`testi-pull-${idx}`}
                  label="Large Editorial Pull-Quote"
                  value={item.pullQuote}
                  onChange={(pullQuote) => updateItem({ pullQuote })}
                />
                <AdminTextArea
                  id={`testi-full-${idx}`}
                  label="Full Client Statement"
                  value={item.fullQuote}
                  onChange={(fullQuote) => updateItem({ fullQuote })}
                  rows={2}
                />
              </div>
            );
          })}
        </AdminCard>
      </div>
    );
  }

  if (sectionKey === "home.team") {
    const team = home.team;
    const setTeam = (patch: Partial<typeof team>) =>
      onChange({ ...home, team: { ...team, ...patch } });

    return (
      <div className="tf-admin-stack">
        <AdminCard
          title="Our Team — Heading & Culture Statement"
          subtitle="Edit eyebrow, circled headline highlight, studio capacity line, and philosophy quote."
          rightAction={
            <PublishTogglePill
              visible={team.visible}
              onChange={(visible) => setTeam({ visible })}
            />
          }
        >
          <div className="tf-adm-grid-3">
            <AdminField
              id="team-label"
              label="Section Eyebrow Label"
              value={team.label}
              onChange={(label) => setTeam({ label })}
            />
            <AdminField
              id="team-prefix"
              label="Headline Prefix"
              value={team.headingPrefix}
              onChange={(headingPrefix) => setTeam({ headingPrefix })}
            />
            <AdminField
              id="team-hl"
              label="Circled Highlight Text"
              value={team.headingHighlight}
              onChange={(headingHighlight) => setTeam({ headingHighlight })}
            />
          </div>
          <AdminField
            id="team-caption"
            label="Sub-grid Capacity Caption"
            value={team.caption}
            onChange={(caption) => setTeam({ caption })}
          />
          <AdminTextArea
            id="team-quote"
            label="Engineering Philosophy Quote"
            value={team.quote}
            onChange={(quote) => setTeam({ quote })}
            rows={3}
          />
        </AdminCard>

        <AdminCard
          title={`Team Photo Grid Gallery (${team.images.length} Photos)`}
          subtitle="Add new team photos, upload replacements to MySQL, edit alt text, or hide photos from rotation."
          rightAction={
            <button
              type="button"
              onClick={() =>
                setTeam({
                  images: [
                    {
                      id: `team-img-${Date.now()}`,
                      src: "/Our-Team-Caraousal/team-01.webp",
                      alt: "TechForbs Engineering Team",
                      visible: true,
                    },
                    ...team.images,
                  ],
                })
              }
              className="tf-adm-btn-primary tf-adm-is-sm"
            >
              + Add Team Photo
            </button>
          }
        >
          <div className="tf-adm-grid-2">
            {team.images.map((img, idx) => {
              const updateImg = (patch: Partial<typeof img>) => {
                const next = [...team.images];
                next[idx] = { ...img, ...patch };
                setTeam({ images: next });
              };
              return (
                <div key={img.id} className="tf-adm-item-row">
                  <div className="tf-adm-item-bar">
                    <span className="tf-adm-item-num">Photo #{idx + 1}</span>
                    <div className="tf-adm-item-controls">
                      <PublishTogglePill
                        visible={img.visible}
                        onChange={(visible) => updateImg({ visible })}
                        publishedLabel="Show"
                        hiddenLabel="Hide"
                      />
                      <button
                        type="button"
                        disabled={team.images.length <= 1}
                        onClick={() =>
                          setTeam({
                            images: team.images.filter((_, i) => i !== idx),
                          })
                        }
                        className="tf-adm-btn-danger tf-adm-is-sm"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  <AdminImageField
                    id={`team-img-src-${idx}`}
                    label="Photo URL / Upload"
                    value={img.src}
                    uploadKey={`team-img-${idx}`}
                    uploadingKey={uploadingKey}
                    onUploadAsset={onUploadAsset}
                    onChange={(src) => updateImg({ src })}
                  />
                  <AdminField
                    id={`team-img-alt-${idx}`}
                    label="Photo Alt Label"
                    value={img.alt}
                    onChange={(alt) => updateImg({ alt })}
                  />
                </div>
              );
            })}
          </div>
        </AdminCard>
      </div>
    );
  }

  if (sectionKey === "home.faq") {
    const faq = home.faq;
    const setFaq = (patch: Partial<typeof faq>) =>
      onChange({ ...home, faq: { ...faq, ...patch } });

    return (
      <div className="tf-admin-stack">
        <AdminCard
          title="FAQ Section Heading"
          subtitle="Manage the homepage centered FAQ block title and publish visibility."
          rightAction={
            <PublishTogglePill
              visible={faq.visible}
              onChange={(visible) => setFaq({ visible })}
            />
          }
        >
          <AdminField
            id="faq-title"
            label="Section Heading"
            value={faq.title}
            onChange={(title) => setFaq({ title })}
          />
        </AdminCard>

        <AdminCard
          title={`FAQ Items (${faq.items.length})`}
          subtitle="Add new questions, rewrite answers, reorder items, or temporarily hide specific questions."
          rightAction={
            <button
              type="button"
              onClick={() =>
                setFaq({
                  items: [
                    ...faq.items,
                    {
                      id: `faq-${Date.now()}`,
                      question: "New Frequently Asked Question?",
                      answer: "Detailed explanation covering TechForbs process, timelines, and support.",
                      visible: true,
                    },
                  ],
                })
              }
              className="tf-adm-btn-primary tf-adm-is-sm"
            >
              + Add FAQ Item
            </button>
          }
        >
          {faq.items.map((item, idx) => {
            const updateFaq = (patch: Partial<typeof item>) => {
              const next = [...faq.items];
              next[idx] = { ...item, ...patch };
              setFaq({ items: next });
            };
            return (
              <div key={item.id || idx} className="tf-adm-item-row">
                <div className="tf-adm-item-bar">
                  <span className="tf-adm-item-num">Q{idx + 1}</span>
                  <div className="tf-adm-item-controls">
                    <PublishTogglePill
                      visible={item.visible !== false}
                      onChange={(visible) => updateFaq({ visible })}
                    />
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => setFaq({ items: moveItem(faq.items, idx, -1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === faq.items.length - 1}
                      onClick={() => setFaq({ items: moveItem(faq.items, idx, 1) })}
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      disabled={faq.items.length <= 1}
                      onClick={() =>
                        setFaq({ items: faq.items.filter((_, i) => i !== idx) })
                      }
                      className="tf-adm-btn-danger tf-adm-is-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <AdminField
                  id={`faq-q-${idx}`}
                  label="Question"
                  value={item.question}
                  onChange={(question) => updateFaq({ question })}
                />
                <AdminTextArea
                  id={`faq-a-${idx}`}
                  label="Answer"
                  value={item.answer}
                  onChange={(answer) => updateFaq({ answer })}
                  rows={3}
                />
              </div>
            );
          })}
        </AdminCard>
      </div>
    );
  }

  // home.contact
  const contact = home.contact;
  const setContact = (patch: Partial<typeof contact>) =>
    onChange({ ...home, contact: { ...contact, ...patch } });

  return (
    <div className="tf-admin-stack">
      <AdminCard
        title="Contact Us — Main Heading & Form Labels"
        subtitle="Manage section copy, office coordinates, partner badge, marquee ticker ribbon, and background."
        rightAction={
          <PublishTogglePill
            visible={contact.visible}
            onChange={(visible) => setContact({ visible })}
          />
        }
      >
        <div className="tf-adm-grid-2">
          <AdminField
            id="cnt-label"
            label="Section Eyebrow Label"
            value={contact.label}
            onChange={(label) => setContact({ label })}
          />
          <AdminField
            id="cnt-submit"
            label="Submit Button Label"
            value={contact.submitButtonLabel}
            onChange={(submitButtonLabel) => setContact({ submitButtonLabel })}
          />
        </div>
        <AdminTextArea
          id="cnt-title"
          label="Headline (use line breaks for multi-line split)"
          value={contact.title}
          onChange={(title) => setContact({ title })}
          rows={3}
        />
        <AdminField
          id="cnt-sub"
          label="Optional Supporting Subtitle"
          value={contact.subtitle}
          onChange={(subtitle) => setContact({ subtitle })}
          placeholder="Optional sentence beneath heading"
        />
        <div className="tf-adm-grid-2">
          <AdminField
            id="cnt-ftitle"
            label="Form Panel Heading"
            value={contact.formTitle}
            onChange={(formTitle) => setContact({ formTitle })}
          />
          <AdminField
            id="cnt-fsub"
            label="Form Response Time Subtext"
            value={contact.formSubtitle}
            onChange={(formSubtitle) => setContact({ formSubtitle })}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Headquarters, Contact & Delivery Partner"
        subtitle="Update direct office location, phone number, email, partner details, and marquee banner."
      >
        <div className="tf-adm-grid-3">
          <AdminField
            id="cnt-hqh"
            label="HQ Column Heading"
            value={contact.hqHeading}
            onChange={(hqHeading) => setContact({ hqHeading })}
          />
          <AdminField
            id="cnt-hqloc"
            label="HQ City / Zip Line"
            value={contact.hqLocation}
            onChange={(hqLocation) => setContact({ hqLocation })}
          />
          <AdminField
            id="cnt-hqaddr"
            label="HQ Street Address"
            value={contact.hqAddress}
            onChange={(hqAddress) => setContact({ hqAddress })}
          />
          <AdminField
            id="cnt-dirh"
            label="Direct Contact Label"
            value={contact.directHeading}
            onChange={(directHeading) => setContact({ directHeading })}
          />
          <AdminField
            id="cnt-phone"
            label="Phone Number"
            value={contact.phone}
            onChange={(phone) => setContact({ phone })}
          />
          <AdminField
            id="cnt-email"
            label="Public Email Address"
            value={contact.email}
            onChange={(email) => setContact({ email })}
          />
        </div>

        <div className="tf-adm-grid-2">
          <AdminField
            id="cnt-delh"
            label="Partner Column Heading"
            value={contact.deliveryHeading}
            onChange={(deliveryHeading) => setContact({ deliveryHeading })}
          />
          <AdminField
            id="cnt-pbadge"
            label="Partner Pill Badge"
            value={contact.partnerBadge}
            onChange={(partnerBadge) => setContact({ partnerBadge })}
          />
          <AdminField
            id="cnt-pname"
            label="Partner Brand Name"
            value={contact.partnerName}
            onChange={(partnerName) => setContact({ partnerName })}
          />
          <AdminField
            id="cnt-pdesc"
            label="Partner Subtitle"
            value={contact.partnerDesc}
            onChange={(partnerDesc) => setContact({ partnerDesc })}
          />
          <AdminField
            id="cnt-purl"
            label="Partner Website URL"
            value={contact.partnerUrl}
            onChange={(partnerUrl) => setContact({ partnerUrl })}
          />
          <AdminImageField
            id="cnt-pflag"
            label="Partner Flag Icon"
            value={contact.partnerFlag}
            uploadKey="cnt-pflag"
            uploadingKey={uploadingKey}
            onUploadAsset={onUploadAsset}
            onChange={(partnerFlag) => setContact({ partnerFlag })}
          />
        </div>

        <AdminField
          id="cnt-marquee"
          label="Scrolling Bottom Marquee Ticker Text"
          value={contact.marqueeText}
          onChange={(marqueeText) => setContact({ marqueeText })}
        />

        <AdminImageField
          id="cnt-bg"
          label="Contact Section Background Image"
          value={contact.backgroundImage}
          uploadKey="cnt-bg"
          uploadingKey={uploadingKey}
          onUploadAsset={onUploadAsset}
          onChange={(backgroundImage) => setContact({ backgroundImage })}
        />
      </AdminCard>
    </div>
  );
}
