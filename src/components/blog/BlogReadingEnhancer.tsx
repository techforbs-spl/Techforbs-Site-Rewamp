"use client";

import React, { useEffect, useState } from "react";

export interface TocHeadingItem {
  id: string;
  text: string;
  level: "h2" | "h3";
}

/**
 * Displays a smooth top reading progress bar and interactive Table of Contents rail
 * highlighting whichever article section is currently in the viewport.
 */
export function BlogReadingEnhancer({
  headings,
  showProgressBar = true,
}: {
  headings: TocHeadingItem[];
  showProgressBar?: boolean;
}) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    function handleScroll() {
      const article = document.querySelector<HTMLElement>(".tf-article-body-root");
      if (article) {
        const rect = article.getBoundingClientRect();
        const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.45);
        const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
        setProgress(Math.min(100, Math.round((passed / total) * 100)));
      }

      if (headings.length > 0) {
        let current = headings[0].id;
        for (const item of headings) {
          const el = document.getElementById(item.id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= 160) {
            current = item.id;
          }
        }
        setActiveId(current);
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  return (
    <>
      {showProgressBar && (
        <div className="tf-reading-progress-wrap" aria-hidden="true">
          <div className="tf-reading-progress-bar" style={{ width: `${progress}%` }} />
        </div>
      )}

      {headings.length > 0 && (
        <aside className="tf-tpl-toc-rail" aria-label="Article Table of Contents">
          <div className="tf-tpl-toc-label">In This Article · {progress}% Read</div>
          <nav className="tf-tpl-toc-list">
            {headings.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`tf-tpl-toc-link ${item.level === "h3" ? "is-sub" : ""} ${
                  activeId === item.id ? "is-active" : ""
                }`}
              >
                {item.text}
              </a>
            ))}
          </nav>
        </aside>
      )}
    </>
  );
}
