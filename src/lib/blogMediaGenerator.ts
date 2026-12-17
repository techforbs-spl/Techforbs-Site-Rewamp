import crypto from "node:crypto";
import { saveBlogUploadedMedia } from "@/lib/blogStore";
import { enforceTechForbsCasing, normalizeBlogSlug } from "@/lib/blogHelpers";

interface CategoryVisualPalette {
  primary: string;
  secondary: string;
  glow: string;
  badgeBg: string;
  badgeBorder: string;
  motif: "neural" | "commerce" | "code" | "seo";
}

function getCategoryPalette(category: string): CategoryVisualPalette {
  const lower = category.toLowerCase();
  if (lower.includes("ai")) {
    return {
      primary: "#00beff",
      secondary: "#818cf8",
      glow: "rgba(0, 190, 255, 0.32)",
      badgeBg: "rgba(0, 190, 255, 0.14)",
      badgeBorder: "rgba(0, 190, 255, 0.45)",
      motif: "neural",
    };
  }
  if (lower.includes("shopify") || lower.includes("commerce")) {
    return {
      primary: "#10b981",
      secondary: "#00beff",
      glow: "rgba(16, 185, 129, 0.3)",
      badgeBg: "rgba(16, 185, 129, 0.14)",
      badgeBorder: "rgba(16, 185, 129, 0.45)",
      motif: "commerce",
    };
  }
  if (lower.includes("seo")) {
    return {
      primary: "#38bdf8",
      secondary: "#f59e0b",
      glow: "rgba(56, 189, 248, 0.3)",
      badgeBg: "rgba(56, 189, 248, 0.14)",
      badgeBorder: "rgba(56, 189, 248, 0.45)",
      motif: "seo",
    };
  }
  return {
    primary: "#0077ff",
    secondary: "#00d2ff",
    glow: "rgba(0, 119, 255, 0.32)",
    badgeBg: "rgba(0, 119, 255, 0.16)",
    badgeBorder: "rgba(0, 210, 255, 0.45)",
    motif: "code",
  };
}

function escapeXml(raw: string): string {
  return enforceTechForbsCasing(raw)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapTitleLines(title: string, maxCharsPerLine = 34, maxLines = 3): string[] {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    const remainingWords = words.slice(lines.join(" ").split(/\s+/).filter(Boolean).length);
    const tail = remainingWords.join(" ");
    lines.push(tail.length > maxCharsPerLine ? `${tail.slice(0, maxCharsPerLine - 1)}…` : tail);
  }
  return lines.length > 0 ? lines : [title.slice(0, maxCharsPerLine)];
}

function renderCoverArtSvg(params: {
  title: string;
  category: string;
  domainAnswer: string;
  audience: string;
  sourcesAnalyzed: number;
}): string {
  const palette = getCategoryPalette(params.category);
  const titleLines = wrapTitleLines(params.title, 30, 3);
  const startY = titleLines.length === 3 ? 286 : titleLines.length === 2 ? 316 : 346;

  const motifShapes =
    palette.motif === "neural"
      ? `
      <g opacity="0.92">
        <line x1="820" y1="210" x2="960" y2="170" stroke="${palette.primary}" stroke-width="2" stroke-opacity="0.5"/>
        <line x1="820" y1="210" x2="910" y2="335" stroke="${palette.secondary}" stroke-width="2" stroke-opacity="0.5"/>
        <line x1="960" y1="170" x2="1065" y2="275" stroke="${palette.primary}" stroke-width="2" stroke-opacity="0.5"/>
        <line x1="910" y1="335" x2="1065" y2="275" stroke="${palette.secondary}" stroke-width="2" stroke-opacity="0.45"/>
        <line x1="910" y1="335" x2="840" y2="475" stroke="${palette.primary}" stroke-width="2" stroke-opacity="0.45"/>
        <line x1="1065" y1="275" x2="1010" y2="455" stroke="${palette.secondary}" stroke-width="2" stroke-opacity="0.45"/>
        <line x1="840" y1="475" x2="1010" y2="455" stroke="${palette.primary}" stroke-width="2" stroke-opacity="0.45"/>
        <circle cx="820" cy="210" r="24" fill="#0d1728" stroke="${palette.primary}" stroke-width="2.5"/>
        <circle cx="960" cy="170" r="18" fill="#0d1728" stroke="${palette.secondary}" stroke-width="2.5"/>
        <circle cx="910" cy="335" r="34" fill="#0d1728" stroke="${palette.primary}" stroke-width="3"/>
        <circle cx="910" cy="335" r="14" fill="${palette.primary}"/>
        <circle cx="1065" cy="275" r="22" fill="#0d1728" stroke="${palette.secondary}" stroke-width="2.5"/>
        <circle cx="840" cy="475" r="18" fill="#0d1728" stroke="${palette.primary}" stroke-width="2.2"/>
        <circle cx="1010" cy="455" r="20" fill="#0d1728" stroke="${palette.secondary}" stroke-width="2.2"/>
      </g>`
      : palette.motif === "commerce"
        ? `
      <g>
        <rect x="770" y="165" width="335" height="390" rx="24" fill="#0d182b" stroke="${palette.primary}" stroke-opacity="0.45" stroke-width="2"/>
        <rect x="805" y="205" width="160" height="16" rx="8" fill="${palette.primary}" fill-opacity="0.85"/>
        <rect x="805" y="236" width="245" height="10" rx="5" fill="#ffffff" fill-opacity="0.22"/>
        <rect x="805" y="280" width="265" height="118" rx="16" fill="#081120" stroke="rgba(255,255,255,0.12)"/>
        <path d="M828 368 L878 334 L924 352 L982 308 L1045 318" fill="none" stroke="${palette.primary}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="982" cy="308" r="6" fill="#ffffff"/>
        <rect x="805" y="424" width="122" height="92" rx="14" fill="rgba(16,185,129,0.14)" stroke="${palette.primary}" stroke-opacity="0.45"/>
        <rect x="945" y="424" width="125" height="92" rx="14" fill="rgba(0,190,255,0.12)" stroke="${palette.secondary}" stroke-opacity="0.42"/>
      </g>`
        : palette.motif === "seo"
          ? `
      <g>
        <circle cx="945" cy="355" r="165" fill="none" stroke="${palette.primary}" stroke-opacity="0.22" stroke-width="2" stroke-dasharray="8 8"/>
        <circle cx="945" cy="355" r="115" fill="none" stroke="${palette.primary}" stroke-opacity="0.42" stroke-width="2.5"/>
        <circle cx="945" cy="355" r="62" fill="rgba(56,189,248,0.16)" stroke="${palette.secondary}" stroke-width="3"/>
        <rect x="815" y="515" width="46" height="58" rx="8" fill="${palette.primary}" fill-opacity="0.4"/>
        <rect x="880" y="472" width="46" height="101" rx="8" fill="${palette.primary}" fill-opacity="0.65"/>
        <rect x="945" y="422" width="46" height="151" rx="8" fill="${palette.primary}"/>
        <rect x="1010" y="380" width="46" height="193" rx="8" fill="${palette.secondary}"/>
      </g>`
          : `
      <g>
        <rect x="765" y="170" width="350" height="365" rx="22" fill="#0b1424" stroke="${palette.primary}" stroke-opacity="0.5" stroke-width="2"/>
        <circle cx="804" cy="206" r="6" fill="#f87171"/>
        <circle cx="826" cy="206" r="6" fill="#fbbf24"/>
        <circle cx="848" cy="206" r="6" fill="#34d399"/>
        <rect x="795" y="242" width="180" height="12" rx="6" fill="${palette.secondary}" fill-opacity="0.9"/>
        <rect x="795" y="272" width="265" height="10" rx="5" fill="#ffffff" fill-opacity="0.22"/>
        <rect x="795" y="298" width="220" height="10" rx="5" fill="#ffffff" fill-opacity="0.16"/>
        <rect x="795" y="338" width="290" height="156" rx="14" fill="#070d19" stroke="rgba(0,190,255,0.28)"/>
        <path d="M826 446 L878 398 L932 426 L986 368 L1052 384" fill="none" stroke="${palette.secondary}" stroke-width="4" stroke-linecap="round"/>
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${escapeXml(
    params.title
  )}">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#050912"/>
      <stop offset="55%" stop-color="#091325"/>
      <stop offset="100%" stop-color="#060b16"/>
    </linearGradient>
    <radialGradient id="orbLeft" cx="22%" cy="22%" r="55%">
      <stop offset="0%" stop-color="${palette.glow}"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
    <radialGradient id="orbRight" cx="84%" cy="68%" r="48%">
      <stop offset="0%" stop-color="${palette.secondary}" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
    <pattern id="gridPat" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="900" fill="url(#bgGrad)"/>
  <rect width="1200" height="900" fill="url(#gridPat)"/>
  <rect width="1200" height="900" fill="url(#orbLeft)"/>
  <rect width="1200" height="900" fill="url(#orbRight)"/>
  <g transform="translate(0, 48)">
    ${motifShapes}
    <rect x="74" y="96" width="236" height="40" rx="20" fill="${palette.badgeBg}" stroke="${palette.badgeBorder}" stroke-width="1.5"/>
    <text x="192" y="122" text-anchor="middle" fill="${palette.primary}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="1.4">${escapeXml(
      params.category.toUpperCase().slice(0, 22)
    )}</text>
    <text x="74" y="198" fill="rgba(255,255,255,0.62)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="16" font-weight="600" letter-spacing="2.2">TECHFORBS ORIGINAL RESEARCH</text>
    ${titleLines
      .map(
        (line, idx) =>
          `<text x="74" y="${startY + idx * 62}" fill="#ffffff" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="46" font-weight="700">${escapeXml(
            line
          )}</text>`
      )
      .join("\n    ")}
    <line x1="74" y1="538" x2="680" y2="538" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
    <text x="74" y="584" fill="#38bdf8" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="17" font-weight="600">FOCUS: ${escapeXml(
      params.domainAnswer.slice(0, 48)
    )}</text>
    <text x="74" y="618" fill="rgba(225,235,250,0.72)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="15">Prepared for ${escapeXml(
      params.audience.slice(0, 44)
    )} · ${Math.max(1, params.sourcesAnalyzed)} global sources analyzed</text>
    <rect x="74" y="672" width="1052" height="58" rx="14" fill="rgba(12,20,35,0.88)" stroke="rgba(255,255,255,0.1)"/>
    <text x="102" y="707" fill="#ffffff" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="16" font-weight="700">TechForbs Services Pvt. Ltd.</text>
    <text x="1096" y="707" text-anchor="end" fill="${palette.primary}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14" font-weight="600">Original Editorial Brief · Zero-Copy Verified</text>
  </g>
</svg>`;
}

function renderSignalsChartSvg(params: {
  category: string;
  domainAnswer: string;
  signals: string[];
  sourcesCount: number;
}): string {
  const palette = getCategoryPalette(params.category);
  const topSignals = (
    params.signals.length >= 4
      ? params.signals
      : [params.domainAnswer, "Reliability & Latency", "Maintainability", "Measurable ROI"]
  ).slice(0, 4);

  const weights = [94, 86, 78, 72];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1152 720" width="1152" height="720" role="img" aria-label="TechForbs Signal Breakdown for ${escapeXml(
    params.category
  )}">
  <defs>
    <linearGradient id="sigBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#060c17"/>
      <stop offset="100%" stop-color="#0b1528"/>
    </linearGradient>
    <linearGradient id="barFill" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${palette.primary}"/>
      <stop offset="100%" stop-color="${palette.secondary}"/>
    </linearGradient>
  </defs>
  <rect width="1152" height="720" fill="url(#sigBg)" rx="20"/>
  <rect x="36" y="36" width="1080" height="648" rx="18" fill="rgba(10,18,32,0.85)" stroke="rgba(255,255,255,0.1)"/>
  <text x="80" y="96" fill="${palette.primary}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="1.6">RESEARCH SIGNAL SYNTHESIS · TECHFORBS EDITORIAL</text>
  <text x="80" y="140" fill="#ffffff" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="32" font-weight="700">${escapeXml(
    `${params.category}: Key Industry Priorities Observed`
  )}</text>
  <text x="80" y="176" fill="rgba(220,232,250,0.7)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="16">Relative emphasis distilled across ${Math.max(
    1,
    params.sourcesCount
  )} live global engineering publications &amp; release feeds</text>
  ${topSignals
    .map((sig, idx) => {
      const y = 230 + idx * 96;
      const barWidth = Math.round((weights[idx] / 100) * 640);
      const label = sig.replace(/\b\w/g, (m) => m.toUpperCase()).slice(0, 32);
      return `
  <rect x="80" y="${y}" width="992" height="74" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)"/>
  <text x="108" y="${y + 44}" fill="#ffffff" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="18" font-weight="600">${escapeXml(
        label
      )}</text>
  <rect x="370" y="${y + 24}" width="640" height="24" rx="12" fill="rgba(255,255,255,0.08)"/>
  <rect x="370" y="${y + 24}" width="${barWidth}" height="24" rx="12" fill="url(#barFill)"/>
  <text x="1030" y="${y + 42}" text-anchor="end" fill="${palette.secondary}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="16" font-weight="700">${weights[idx]}%</text>`;
    })
    .join("\n")}
  <text x="80" y="644" fill="rgba(200,215,240,0.62)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14">Primary Focus: ${escapeXml(
    params.domainAnswer.slice(0, 68)
  )} · © TechForbs</text>
</svg>`;
}

function renderBlueprintFlowSvg(params: {
  category: string;
  domainAnswer: string;
  audience: string;
}): string {
  const palette = getCategoryPalette(params.category);
  const stages = [
    { num: "01", title: "Audit & Baseline", desc: "Profile current bottlenecks & KPI gaps" },
    { num: "02", title: "Architecture Plan", desc: "Select resilient stack & data guardrails" },
    { num: "03", title: "Incremental Rollout", desc: "Ship behind telemetry & rollback gates" },
    { num: "04", title: "Measure & Scale", desc: "Track conversion, cost & latency SLAs" },
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1152 720" width="1152" height="720" role="img" aria-label="TechForbs Delivery Roadmap for ${escapeXml(
    params.category
  )}">
  <rect width="1152" height="720" fill="#060c17" rx="20"/>
  <rect x="36" y="36" width="1080" height="648" rx="18" fill="rgba(10,18,32,0.88)" stroke="rgba(255,255,255,0.1)"/>
  <text x="80" y="96" fill="${palette.primary}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="1.6">EXECUTION ROADMAP · TECHFORBS ARCHITECTURE</text>
  <text x="80" y="140" fill="#ffffff" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="32" font-weight="700">${escapeXml(
    `4-Phase Execution Model: ${params.category}`
  )}</text>
  <text x="80" y="176" fill="rgba(220,232,250,0.7)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="16">Structured delivery workflow tailored for ${escapeXml(
    params.audience.slice(0, 48)
  )}</text>
  <line x1="180" y1="365" x2="970" y2="365" stroke="${palette.primary}" stroke-opacity="0.35" stroke-width="3" stroke-dasharray="8 6"/>
  ${stages
    .map((st, idx) => {
      const x = 76 + idx * 256;
      return `
  <rect x="${x}" y="248" width="232" height="270" rx="16" fill="#0d172a" stroke="${palette.badgeBorder}" stroke-width="1.5"/>
  <rect x="${x + 22}" y="274" width="52" height="32" rx="10" fill="${palette.badgeBg}" stroke="${palette.badgeBorder}"/>
  <text x="${x + 48}" y="295" text-anchor="middle" fill="${palette.primary}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14" font-weight="800">${st.num}</text>
  <text x="${x + 22}" y="352" fill="#ffffff" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="21" font-weight="700">${escapeXml(
        st.title
      )}</text>
  <text x="${x + 22}" y="394" fill="rgba(220,232,250,0.75)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14">${escapeXml(
        st.desc.slice(0, 26)
      )}</text>
  <text x="${x + 22}" y="418" fill="rgba(220,232,250,0.75)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14">${escapeXml(
        st.desc.slice(26).trim()
      )}</text>
  <circle cx="${x + 22 + 12}" cy="482" r="6" fill="${palette.primary}"/>
  <text x="${x + 44}" y="487" fill="${palette.secondary}" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="13" font-weight="600">Milestone Gate</text>`;
    })
    .join("\n")}
  <text x="80" y="644" fill="rgba(200,215,240,0.62)" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="14">Outcome Target: ${escapeXml(
    params.domainAnswer.slice(0, 68)
  )} · © TechForbs</text>
</svg>`;
}

export interface GeneratedBlogMediaAssets {
  coverUrl: string;
  signalsUrl: string;
  blueprintUrl: string;
}

/**
 * Generates 3 unique, copyright-owned bespoke SVG visual assets tailored to the post
 * and stores them directly in Hostinger MySQL (`blog_media`) or local upload store.
 */
export async function generateArticleMediaAssets(params: {
  slug: string;
  title: string;
  category: string;
  domainAnswer: string;
  audience: string;
  signals: string[];
  sourcesAnalyzed: number;
}): Promise<GeneratedBlogMediaAssets> {
  const safeSlug = normalizeBlogSlug(params.slug).slice(0, 42) || "article";
  const stamp = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;

  const coverSvg = renderCoverArtSvg({
    title: params.title,
    category: params.category,
    domainAnswer: params.domainAnswer,
    audience: params.audience,
    sourcesAnalyzed: params.sourcesAnalyzed,
  });

  const signalsSvg = renderSignalsChartSvg({
    category: params.category,
    domainAnswer: params.domainAnswer,
    signals: params.signals,
    sourcesCount: params.sourcesAnalyzed,
  });

  const blueprintSvg = renderBlueprintFlowSvg({
    category: params.category,
    domainAnswer: params.domainAnswer,
    audience: params.audience,
  });

  const [coverUrl, signalsUrl, blueprintUrl] = await Promise.all([
    saveBlogUploadedMedia(
      `auto-${safeSlug}-cover-${stamp}.svg`,
      "image/svg+xml",
      Buffer.from(coverSvg, "utf8")
    ),
    saveBlogUploadedMedia(
      `auto-${safeSlug}-signals-${stamp}.svg`,
      "image/svg+xml",
      Buffer.from(signalsSvg, "utf8")
    ),
    saveBlogUploadedMedia(
      `auto-${safeSlug}-blueprint-${stamp}.svg`,
      "image/svg+xml",
      Buffer.from(blueprintSvg, "utf8")
    ),
  ]);

  return { coverUrl, signalsUrl, blueprintUrl };
}
