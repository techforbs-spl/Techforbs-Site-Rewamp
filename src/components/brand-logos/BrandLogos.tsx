"use client";

import React, { useRef } from "react";
import Link from "next/link";
import type { BrandLogo } from "@/data/siteData";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { useNearViewport } from "@/hooks/useNearViewport";

function BrandLogoOverlayLink({ logo }: { logo: BrandLogo }) {
  const link = logo.link?.trim();
  if (!link || link === "#") return null;

  if (link.startsWith("/")) {
    return (
      <Link
        title={logo.alt}
        aria-label={logo.alt}
        href={link}
        className="awards-grid__link w-inline-block"
      />
    );
  }

  return (
    <a
      title={logo.alt}
      aria-label={logo.alt}
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="awards-grid__link w-inline-block"
    />
  );
}

export interface BrandLogosProps extends SectionBaseProps {
  /** Logo grid contents. Defaults to CMS / 10 home-page brands. */
  logos?: BrandLogo[];
}

/**
 * Brand logo grid (desktop/tablet grid + mobile 2-row marquee).
 */
export default function BrandLogos({
  id = "brands-section",
  className,
  logos: explicitLogos,
}: BrandLogosProps = {}) {
  const { cms } = useSiteCms();
  const cmsBrands = cms.home.brandLogos;
  const sectionRef = useRef<HTMLElement>(null);
  const nearViewport = useNearViewport(sectionRef, "450px 0px");

  if (!explicitLogos && !cmsBrands.visible) {
    return null;
  }

  const logos = (explicitLogos ?? cmsBrands.logos).filter((logo) => logo.visible !== false);
  if (logos.length === 0) return null;

  const midpoint = Math.ceil(logos.length / 2);
  const rowOneLogos = logos.slice(0, midpoint);
  const rowTwoLogos = logos.slice(midpoint);
  const visibleRow1 = nearViewport ? [...rowOneLogos, ...rowOneLogos] : rowOneLogos;
  const visibleRow2 = nearViewport ? [...rowTwoLogos, ...rowTwoLogos] : rowTwoLogos;

  return (
    <section ref={sectionRef} id={id} className={cx("section--awards-grid is_home", className)}>
      <div className="container">
        <div itemType="https://schema.org/Organization" itemScope>
          <div className="w-dyn-list">
            {/* Desktop & Tablet Grid */}
            <div role="list" className="awards-grid w-dyn-items">
              {logos.map((logo, idx) => (
                <div
                  role="listitem"
                  key={logo.id || `${logo.name}-${idx}`}
                  className="awards-grid__item w-dyn-item"
                >
                  <img
                    src={logo.src}
                    loading="lazy"
                    decoding="async"
                    width={logo.width}
                    height={logo.height}
                    alt={logo.alt || logo.name}
                    title={logo.name || logo.alt}
                    className="awards-grid__image"
                    style={{
                      maxHeight: logo.maxHeight || "70px",
                      maxWidth: logo.maxWidth ? `min(100%, ${logo.maxWidth})` : "min(100%, 240px)",
                      width: "auto",
                      height: "auto",
                      objectFit: "contain",
                    }}
                  />
                  <BrandLogoOverlayLink logo={logo} />
                </div>
              ))}
            </div>

            {/* Mobile Only (<=767px): 2-Row Auto-Scrolling Marquee in Opposite Directions */}
            <div className="awards-mobile-marquee" aria-label="Client brand logos">
              <div className="awards-marquee-row">
                <div className="awards-marquee-track awards-marquee-track--left">
                  {visibleRow1.map((logo, idx) => (
                    <div
                      key={`r1-${logo.id || logo.name}-${idx}`}
                      className="awards-grid__item awards-marquee-item"
                    >
                      <img
                        src={logo.src}
                        loading="lazy"
                        decoding="async"
                        width={logo.width}
                        height={logo.height}
                        alt={logo.alt || logo.name}
                        title={logo.name || logo.alt}
                        className="awards-grid__image awards-marquee-img"
                      />
                      <BrandLogoOverlayLink logo={logo} />
                    </div>
                  ))}
                </div>
              </div>

              {rowTwoLogos.length > 0 && (
                <div className="awards-marquee-row">
                  <div className="awards-marquee-track awards-marquee-track--right">
                    {visibleRow2.map((logo, idx) => (
                      <div
                        key={`r2-${logo.id || logo.name}-${idx}`}
                        className="awards-grid__item awards-marquee-item"
                      >
                      <img
                        src={logo.src}
                        loading="lazy"
                        decoding="async"
                        width={logo.width}
                        height={logo.height}
                        alt={logo.alt || logo.name}
                        title={logo.name || logo.alt}
                        className="awards-grid__image awards-marquee-img"
                      />
                        <BrandLogoOverlayLink logo={logo} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
