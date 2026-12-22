"use client";

import React, { useMemo, useState } from "react";
import type { BlogFaqItem } from "@/data/blogPosts";
import { getVisibleBlogFaqs } from "@/lib/blogHelpers";

export interface BlogFaqSectionProps {
  title?: string;
  faqs?: BlogFaqItem[];
}

/**
 * Optional article-level FAQ accordion section rendered on /blog/[slug]
 * whenever the post includes at least one visible Q&A item.
 */
export function BlogFaqSection({ title, faqs }: BlogFaqSectionProps) {
  const visibleFaqs = useMemo(() => getVisibleBlogFaqs(faqs), [faqs]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (visibleFaqs.length === 0) {
    return null;
  }

  const heading = title?.trim() || "Frequently Asked Questions";

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="tf-blog-faq-section" aria-label={heading}>
      <div className="tf-blog-faq-inner">
        <div className="tf-blog-faq-head">
          <span className="tf-blog-faq-eyebrow">FAQ</span>
          <h2 className="tf-blog-faq-title">{heading}</h2>
        </div>

        <div className="w-dyn-list">
          <div
            itemType="https://schema.org/FAQPage"
            itemScope
            role="list"
            className="faq w-dyn-items"
          >
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${faq.id ?? "faq"}-${idx}`}
                  role="listitem"
                  className="w-dyn-item"
                >
                  <div
                    itemProp="mainEntity"
                    itemScope
                    itemType="https://schema.org/Question"
                    className={`faq-item w-dropdown${isOpen ? " is-open w--open" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="faq-item-header w-dropdown-toggle"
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
      </div>
    </section>
  );
}
