"use client";

import React from "react";
import Link from "next/link";
import type { PortfolioItem } from "@/data/siteData";
import { handleImageFallback } from "@/lib/imageFallback";

export interface PortfolioCardProps {
  item: PortfolioItem;
  /** Optional target URL (e.g. "/" from subpages). Omit on home page to avoid hash slugs. */
  href?: string;
  /** Optional click handler for clean section scrolling without URL hash changes. */
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  /** Eagerly load card thumbnails when inside an active horizontal carousel. */
  eager?: boolean;
}

/**
 * A single `case-item` portfolio card.
 *
 * This is the one definition of the card used by every portfolio carousel on
 * the site — the home section and the services-page "clients' success" block.
 * Change it here and every page follows.
 */
export default function PortfolioCard({ item, href, onClick, eager = false }: PortfolioCardProps) {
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
          src={item.image}
          width={745}
          height={618}
          alt={item.title}
          title={item.title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority="low"
          onError={(e) =>
            handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
          }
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
