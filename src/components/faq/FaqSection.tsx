"use client";

import React, { useRef, useState } from "react";
import { HOME_FAQS, type FaqItem } from "@/data/siteData";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import { useNearViewport } from "@/hooks/useNearViewport";

export { HOME_FAQS, type FaqItem } from "@/data/siteData";

export interface FaqSectionProps extends SectionBaseProps {
  /** Section heading. */
  title?: string;
  /** FAQ items. Defaults to the 8 home-page FAQs. */
  items?: FaqItem[];
}

/**
 * Frequently asked questions (FAQ) accordion section.
 * First question opens automatically on load; all remaining items start closed.
 */
export default function FaqSection(props: FaqSectionProps = {}) {
  const { cms } = useSiteCms();
  const cmsFaq = cms.home.faq;
  const hasExplicit = Boolean(props.title || props.items);

  const id = props.id ?? "faq-section";
  const className = props.className;
  const title = props.title ?? cmsFaq.title;
  const items = props.items ?? cmsFaq.items ?? HOME_FAQS;

  const visibleItems = items.filter((item) => item.visible !== false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const nearViewport = useNearViewport(sectionRef, "650px 0px");

  if (!hasExplicit && (!cmsFaq.visible || visibleItems.length === 0)) {
    return null;
  }

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section ref={sectionRef} id={id} className={cx("section--faq is-home-faq", className)}>
      <div className="container">
        <div className="tech-main-inner is-faq-centered overflow-hidden">
          <div className="tech-content" style={{ maxWidth: "880px", margin: "0 auto", width: "100%" }}>
            <div className="tech-faq" style={{ textAlign: "center" }}>
              <h2 className="tech-section-title mb-60" style={{ textAlign: "center" }}>
                {title}
              </h2>
              <div className="w-dyn-list" style={{ textAlign: "left" }}>
                <div
                  itemType="https://schema.org/FAQPage"
                  itemScope
                  role="list"
                  className="faq w-dyn-items"
                >
                  {visibleItems.map((faq, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                      <div key={faq.question} role="listitem" className="w-dyn-item">
                        <div
                          itemProp="mainEntity"
                          itemScope
                          itemType="https://schema.org/Question"
                          className={cx("faq-item w-dropdown", isOpen && "is-open w--open")}
                        >
                          <div
                            role="button"
                            tabIndex={0}
                            aria-expanded={isOpen}
                            onClick={() => toggleItem(idx)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                toggleItem(idx);
                              }
                            }}
                            className="faq-item-header w-dropdown-toggle"
                          >
                            <div className="faq-item-header-icon">
                              <div className="faq-item-header-icon-line" />
                              <div className="faq-item-header-icon-line rotated" />
                            </div>
                            <div itemProp="name">{faq.question}</div>
                          </div>
                          {(nearViewport || isOpen || idx === 0) && (
                            <nav
                              className={cx(
                                "faq-item-header-dropdown w-dropdown-list",
                                isOpen && "w--open"
                              )}
                            >
                              <div
                                itemProp="acceptedAnswer"
                                itemScope
                                itemType="https://schema.org/Answer"
                                className="faq-item-header-dropdown-inner"
                              >
                                <div itemProp="text" className="w-richtext">
                                  <p>{faq.answer}</p>
                                </div>
                              </div>
                            </nav>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
