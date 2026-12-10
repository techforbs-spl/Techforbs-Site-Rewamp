import React from "react";
import Link from "next/link";
import { cx } from "@/components/types";
import type { TechEcosystemItem } from "@/data/siteData";

export interface TechEcosystemProps {
  /** DOM id of the section. */
  id?: string;
  /** Extra class names appended to the section. */
  className?: string;
  /** Section heading. */
  title?: string;
  /** Index of the heading word tinted in TechForbs Blue (`#00e5ff`). */
  colorWordsIndex?: string;
  /** Logo tiles. */
  items: TechEcosystemItem[];
}

function renderTitleWithAccent(title: string, colorWordsIndex?: string) {
  const words = title.split(" ");
  const indices = new Set(
    (colorWordsIndex || "0")
      .split(",")
      .map((s) => Number.parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
  );

  return words.map((word, idx) => (
    <React.Fragment key={`${word}-${idx}`}>
      {idx > 0 ? " " : null}
      {indices.has(idx) ? (
        <span style={{ color: "#00e5ff" }}>{word}</span>
      ) : (
        word
      )}
    </React.Fragment>
  ));
}

/**
 * "Technologies / Ecosystem we work with" — 3-box visible grid with smooth
 * continuous roaming marquee (pausing cleanly on hover).
 */
export default function TechEcosystem({
  id = "ecosystem",
  className,
  title = "Technologies we use",
  colorWordsIndex = "1",
  items,
}: TechEcosystemProps) {
  const marqueeTrackItems = [...items, ...items];

  return (
    <section id={id} className={cx("tech-ecosystem tf-eco-section", className)}>
      <h2 className="tech-section-title mb-60">
        {renderTitleWithAccent(title, colorWordsIndex)}
      </h2>

      <div className="tf-eco-marquee-shell" aria-label={title}>
        <div className="tf-eco-marquee-viewport">
          <div className="tf-eco-marquee-track" role="list">
            {marqueeTrackItems.map((item, idx) => {
              const cardBody = (
                <>
                  <div className="tech-ecosystem-item-image-wrap tf-eco-icon-well">
                    <img
                      src={item.icon}
                      loading="lazy"
                      decoding="async"
                      width={56}
                      height={56}
                      alt={item.alt ?? `${item.name} logo`}
                      title={item.alt ?? `${item.name} logo`}
                      className="tech-ecosystem-item-image tf-eco-icon-img"
                    />
                  </div>
                  <div className="tech-ecosystem-item-divider tf-eco-blue-divider" />
                  <div className="tech-ecosystem-item-title">{item.name}</div>
                </>
              );

              return (
                <div
                  key={`${item.name}-${idx}`}
                  role="listitem"
                  aria-hidden={idx >= items.length}
                  className="tf-eco-marquee-card"
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      tabIndex={idx >= items.length ? -1 : undefined}
                      className="tech-ecosystem-item tf-eco-card-inner w-inline-block"
                    >
                      {cardBody}
                    </Link>
                  ) : (
                    <div className="tech-ecosystem-item tf-eco-card-inner">
                      {cardBody}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
