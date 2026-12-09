"use client";

import { useEffect } from "react";

/**
 * Lightweight Technology page interaction handler (FAQ accordion toggle + smooth
 * hash scrolling). Leaves all above-the-fold content visible at opacity: 1 from
 * first paint for instant LCP and zero forced layout reflows.
 */
export default function TechClientInteractions() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const allFaqItems = document.querySelectorAll(".faq-item");
    allFaqItems.forEach((item) => {
      item.classList.remove("is-open", "w--open");
      const dropdown = item.querySelector(".faq-item-header-dropdown");
      if (dropdown) dropdown.classList.remove("w--open");
    });

    const handleFaqClick = (e: MouseEvent) => {
      const header = (e.target as HTMLElement).closest(".faq-item-header");
      if (!header) return;
      const clickedItem = header.closest(".faq-item");
      if (!clickedItem) return;

      const faqContainer = clickedItem.closest(".faq") || clickedItem.parentElement;
      const isCurrentlyOpen =
        clickedItem.classList.contains("is-open") || clickedItem.classList.contains("w--open");

      if (faqContainer) {
        const siblings = faqContainer.querySelectorAll(".faq-item");
        siblings.forEach((item) => {
          if (item !== clickedItem) {
            item.classList.remove("is-open", "w--open");
            const dropdown = item.querySelector(".faq-item-header-dropdown");
            if (dropdown) dropdown.classList.remove("w--open");
          }
        });
      }

      if (isCurrentlyOpen) {
        clickedItem.classList.remove("is-open", "w--open");
        const dropdown = clickedItem.querySelector(".faq-item-header-dropdown");
        if (dropdown) dropdown.classList.remove("w--open");
      } else {
        clickedItem.classList.add("is-open", "w--open");
        const dropdown = clickedItem.querySelector(".faq-item-header-dropdown");
        if (dropdown) dropdown.classList.add("w--open");
      }
    };

    const handleHashClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    document.addEventListener("click", handleFaqClick);
    document.addEventListener("click", handleHashClick);

    return () => {
      document.removeEventListener("click", handleFaqClick);
      document.removeEventListener("click", handleHashClick);
    };
  }, []);

  return null;
}
