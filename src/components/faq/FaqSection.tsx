"use client";

import React, { useState } from "react";
import { cx, type SectionBaseProps } from "@/components/types";

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What services does TechForbs offer?",
    answer:
      "TechForbs is a trusted IT services provider offering a wide range of solutions, including WordPress development, WooCommerce and Shopify customization, PHP development, React JS development, UI/UX design, web design, web optimization, digital marketing, and SEO services. We have over 14 years of experience in delivering high-quality and tailored solutions to meet the unique needs of businesses.",
  },
  {
    question: "How can I benefit from TechForbs's services?",
    answer:
      "By choosing TechForbs as your IT solutions provider, you gain access to a team of highly skilled professionals who excel in their respective fields. Our services are designed to enhance your online presence, optimize your website's performance, and drive more traffic and conversions. With our expertise, you can expect improved user experiences, higher search engine rankings, and ultimately, increased business success.",
  },
  {
    question: "Is TechForbs experienced in handling complex projects?",
    answer:
      "Absolutely! With over 14 years of experience in the industry, TechForbs has successfully handled numerous complex projects across various domains. Our team's expertise enables us to tackle challenges efficiently, delivering top-notch results for businesses of all sizes.",
  },
  {
    question: "How does TechForbs ensure the quality of its services?",
    answer:
      "At TechForbs, quality is our top priority. We follow a rigorous quality assurance process to ensure that every project meets the highest standards. Our team performs thorough testing and validation at each stage of development, guaranteeing bug-free and reliable solutions.",
  },
  {
    question: "Can TechForbs design a website that aligns with my brand identity?",
    answer:
      "Definitely! Our UI/UX design team excels in creating visually appealing and user-friendly websites that align perfectly with your brand identity. We work closely with our clients to understand their brand vision and incorporate it seamlessly into the website design.",
  },
  {
    question: "What makes TechForbs different from other IT services providers?",
    answer:
      "TechForbs stands out due to its extensive experience, dedication to quality, and personalized approach to each project. Our team takes the time to understand your specific requirements and tailors solutions that best suit your business goals. Client satisfaction and delivering exceptional results are at the core of our company values.",
  },
  {
    question: "How can I get started with TechForbs's services?",
    answer:
      "To get started with TechForbs, simply reach out to us through our contact form or give us a call. Our team will be happy to discuss your project requirements and provide you with a comprehensive proposal and timeline for the services you need.",
  },
  {
    question: "Does TechForbs offer ongoing support and maintenance for projects?",
    answer:
      "Yes, we offer ongoing support and maintenance services to ensure your website or application continues to perform optimally. Whether it's regular updates, bug fixes, or enhancements, our team will be there to provide assistance and keep your digital assets running smoothly.",
  },
];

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
export default function FaqSection({
  id = "faq-section",
  className,
  title = "Frequently asked questions (FAQ)",
  items = HOME_FAQS,
}: FaqSectionProps = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id={id} className={cx("section--faq is-home-faq", className)}>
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
                  {items.map((faq, idx) => {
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
