import React from "react";

/** Contextual 17px stroke icon for metric cards across Hire & About pages. */
export function StatIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("year") || key.includes("experience")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    );
  }
  if (key.includes("client") || key.includes("customer") || key.includes("compan")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (key.includes("retention") || key.includes("rate")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    );
  }
  if (key.includes("countr") || key.includes("global")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <line x1="3.6" y1="9" x2="20.4" y2="9" />
        <line x1="3.6" y1="15" x2="20.4" y2="15" />
        <path d="M12 3a14 14 0 0 0 0 18" />
        <path d="M12 3a14 14 0 0 1 0 18" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

/** Splits numeric figure from suffix unit ('+' / '%') for subtle cyan accenting. */
export function renderStatValue(raw: string) {
  const match = raw.match(/^([\d,.]+)(.*)$/);
  if (!match) return raw;
  return (
    <>
      <span>{match[1]}</span>
      {match[2] && <span className="tf-hire-stat-unit">{match[2]}</span>}
    </>
  );
}

const STAT_DETAILS: Array<{ match: string[]; tag: string; detail: string }> = [
  {
    match: ["year", "experience"],
    tag: "Since 2012",
    detail: "Proven full-stack delivery across enterprise web and commerce builds.",
  },
  {
    match: ["client", "customer", "compan"],
    tag: "Global Partners",
    detail: "Long-term digital growth partnerships spanning North America, EU & APAC.",
  },
  {
    match: ["project", "deliver"],
    tag: "Shipped Live",
    detail: "Custom headless stores, SaaS platforms, and bespoke integrations launched.",
  },
  {
    match: ["retention", "rate"],
    tag: "Repeat Trust",
    detail: "Consistent multi-year retention backed by agile SLAs and clean code.",
  },
  {
    match: ["countr", "global"],
    tag: "Worldwide Reach",
    detail: "Seamless cross-timezone engineering collaboration around the clock.",
  },
];

export function getStatDetail(label: string) {
  const key = label.toLowerCase();
  const found = STAT_DETAILS.find((entry) => entry.match.some((m) => key.includes(m)));
  return (
    found ?? {
      tag: "Verified Metric",
      detail: "Measured production benchmark across TechForbs engineering teams.",
    }
  );
}

/**
 * Balanced Left-Right filled metric card (eliminates empty right space on Desktop,
 * Laptop, Tablet, and Mobile) while keeping `.tf-hire-stat-val` cleanly numeric for GSAP.
 */
export function StatMetricCard({
  stat,
}: {
  stat: { value: string; label: string; detail?: string; tag?: string };
}) {
  const fallback = getStatDetail(stat.label);
  const tag = stat.tag ?? fallback.tag;
  const detail = stat.detail ?? fallback.detail;

  return (
    <div className="benefits_item tf-hire-stat-card">
      <div className="tf-hire-stat-left">
        <div className="tf-hire-stat-icon">
          <StatIcon label={stat.label} />
        </div>
        <div className="tf-hire-stat-left-copy">
          <div className="tf-hire-stat-val">{renderStatValue(stat.value)}</div>
          <div className="tf-hire-stat-label">{stat.label}</div>
        </div>
      </div>

      <div className="tf-hire-stat-divider" aria-hidden="true" />

      <div className="tf-hire-stat-right">
        <span className="tf-hire-stat-badge">{tag}</span>
        <p className="tf-hire-stat-detail">{detail}</p>
      </div>
    </div>
  );
}
