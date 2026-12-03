"use client";

import React, { useState } from "react";
import type { HireFaqItem } from "@/data/hireDevelopers";

export interface HireFaqAccordionProps {
  faqs: HireFaqItem[];
}

/**
 * Interactive single-open FAQ accordion using TechForbs' `.faq-item` styles
 * and Schema.org FAQPage structured markup.
 */
export default function HireFaqAccordion({ faqs }: HireFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="w-dyn-list" style={{ textAlign: "left" }}>
      <div
        itemType="https://schema.org/FAQPage"
        itemScope
        role="list"
        className="faq w-dyn-items"
      >
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} role="listitem" className="w-dyn-item">
              <div
                itemProp="mainEntity"
                itemScope
                itemType="https://schema.org/Question"
                className={`faq-item w-dropdown${isOpen ? " is-open w--open" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="faq-item-header w-dropdown-toggle"
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  <div className="faq-item-header-icon" aria-hidden="true">
                    <div className="faq-item-header-icon-line" />
                    <div className="faq-item-header-icon-line rotated" />
                  </div>
                  <div itemProp="name">{faq.question}</div>
                </button>
                <nav
                  className={`faq-item-header-dropdown w-dropdown-list${isOpen ? " w--open" : ""}`}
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
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
