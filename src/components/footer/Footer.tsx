"use client";

import React, { useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { cx } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { useNearViewport } from "@/hooks/useNearViewport";
import { handleImageFallback } from "@/lib/imageFallback";
import type { CmsFooterConfig } from "@/data/siteCmsDefaults";

const FooterCrowd = dynamic(() => import("./FooterCrowd"), { ssr: false });

export interface FooterProps {
  /** Extra class names appended to the <footer> element. */
  className?: string;
  /** Optional explicit footer configuration override. */
  config?: CmsFooterConfig;
}

/** Site footer: logo, navigation, social links and legal row. */
export default function Footer({ className, config }: FooterProps = {}) {
  const { cms } = useSiteCms();
  const footer = config ?? cms.footer;
  const footerRef = useRef<HTMLElement>(null);
  const showCrowd = useNearViewport(footerRef, "650px 0px");

  if (!footer.visible && !config) {
    return null;
  }

  const col1 = footer.column1Links.filter((link) => link.visible !== false);
  const col2 = footer.column2Links.filter((link) => link.visible !== false);
  const legal = footer.legalLinks.filter((link) => link.visible !== false);

  return (
    <>
      <footer ref={footerRef} className={cx("footer", className)}>
      <div className="container">
        <div className="footer-inner">
          <div className="footer_row">
            {/* Logo Column */}
            <div className="footer_col">
              <div className="footer__logo">
                <Link
                  title={footer.logoAlt || "TechForbs"}
                  href="/"
                  prefetch={false}
                  className="footer__logo-link w-inline-block w--current"
                >
                  <img
                    src={
                      !footer.logoSrc || footer.logoSrc === "/images/brand/techforbs-logo-white.webp"
                        ? "/images/brand/techforbs-services-horizontal-white.png"
                        : footer.logoSrc
                    }
                    loading="lazy"
                    decoding="async"
                    width={260}
                    height={48}
                    onError={(e) =>
                      handleImageFallback(e, "/images/brand/techforbs-services-horizontal-white.png")
                    }
                    alt={footer.logoAlt || "TechForbs Services Pvt. Ltd."}
                    title={footer.logoAlt || "TechForbs Services Pvt. Ltd."}
                    className="footer__logo-image"
                    style={{
                      height: "46px",
                      width: "auto",
                      maxWidth: "260px",
                      objectFit: "contain",
                    }}
                  />
                </Link>
              </div>
            </div>

            {/* Navigation & Social Column */}
            <div className="footer_col">
              <div className="footer-top-right">
                <div className="footer__nav">
                  {col1.length > 0 && (
                    <ul role="list" className="footer__nav-list">
                      {col1.map((item) => (
                        <li key={item.id} className="footer__nav-item">
                          <Link href={item.href} className="footer__nav-link">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {col2.length > 0 && (
                    <ul role="list" className="footer__nav-list">
                      {col2.map((item) => (
                        <li key={item.id} className="footer__nav-item">
                          <Link href={item.href} className="footer__nav-link">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {footer.socialVisible && (
                  <div className="footer__socials">
                    <a
                      title={footer.socialLabel || "LinkedIn"}
                      href={footer.socialUrl || "https://in.linkedin.com/company/techforbs"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button_socials w-inline-block"
                      aria-label={footer.socialLabel || "TechForbs on LinkedIn"}
                    >
                      <img
                        src={footer.socialIcon || "/images/ui/64e730fba5cb6fdbf9f1b2d9_icon-linkedin.svg"}
                        loading="lazy"
                        width={20}
                        height={20}
                        alt={footer.socialLabel || "TechForbs on LinkedIn"}
                        title={footer.socialLabel || "TechForbs on LinkedIn"}
                        className="button-socials-icon"
                        style={{ width: "20px", height: "20px", display: "block" }}
                      />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Row: Address, Emblem, Rights, Policy Links */}
          <div className="footer_row">
            <div className="footer_col">
              {footer.addressLine && (
                <p className="footer_address-text text-uppercase">{footer.addressLine}</p>
              )}
              {footer.deliveryLine && (
                <p className="footer_address-text text-uppercase">{footer.deliveryLine}</p>
              )}
              {footer.contactLine && (
                <p className="footer_address-text text-uppercase">{footer.contactLine}</p>
              )}
            </div>
            <div className="footer_col">
              <div className="footer__bottom-inner">
                <div className="footer_emblem-rights">
                  <div className="footer__rights">
                    <div className="footer_address-text">{footer.copyrightText}</div>
                  </div>
                </div>
                {legal.length > 0 && (
                  <div className="footer__bottom-links">
                    {legal.map((item) => (
                      <Link key={item.id} href={item.href} className="footer__bottom-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      </footer>
      {showCrowd ? <FooterCrowd /> : <div className="tf-crowd tf-crowd--light" aria-hidden="true" />}
    </>
  );
}
