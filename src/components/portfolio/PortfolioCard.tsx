"use client";

import React from "react";
import Link from "next/link";
import type { PortfolioItem } from "@/data/siteData";
import { buildResponsiveImageProps } from "@/lib/cloudinaryUrl";

export interface PortfolioCardProps {
  item: PortfolioItem;
  /** Optional target URL (e.g. "/" from subpages). Omit on home page to avoid hash slugs. */
  href?: string;
  /** Optional click handler for clean section scrolling without URL hash changes. */
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * A single `case-item` portfolio card.
 *
 * This is the one definition of the card used by every portfolio carousel on
 * the site — the home section and the services-page "clients' success" block.
 * Change it here and every page follows.
 */
export default function PortfolioCard({ item, href, onClick }: PortfolioCardProps) {
  const imgProps = buildResponsiveImageProps(item.image, {
    widths: [480, 768, 960, 1280],
    defaultWidth: 960,
    sizes: "(max-width: 767px) 92vw, (max-width: 1199px) 48vw, 440px",
  });

  return (
    <div className="case-item is-no-link">
      {href && (
        <Link href={href} onClick={onClick} className="case-item_link w-inline-block">
          <span className="sr-only">{item.title}</span>
        </Link>
      )}
      <div
        className="case-item-image is-full-bleed"
        style={{
          backgroundColor: item.bgColor,
          paddingTop: "0px",
          borderTopLeftRadius: "0px",
          borderTopRightRadius: "2.25rem",
          borderBottomLeftRadius: "0px",
          borderBottomRightRadius: "0px",
          overflow: "hidden",
        }}
      >
        <img
          className="case-item-thumb min-height"
          src={imgProps.src}
          srcSet={imgProps.srcSet}
          sizes={imgProps.sizes}
          width={745}
          height={618}
          alt={item.title}
          loading="eager"
          decoding="async"
          style={{
            borderTopLeftRadius: "0px",
            borderTopRightRadius: "2.25rem",
            borderBottomLeftRadius: "0px",
            borderBottomRightRadius: "0px",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </div>

      <h4 itemProp="headline" className="case-item-title">
        {item.title}
      </h4>
      <div className="case-item_tags">
        <div className="w-dyn-list">
          <div role="list" className="cms-tag_list w-dyn-items">
            {item.tags.map((tag) => (
              <div key={tag} role="listitem" className="cms-tag w-dyn-item">
                <div>{tag}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
