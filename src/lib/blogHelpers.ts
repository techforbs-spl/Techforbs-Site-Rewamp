import type { BlogFaqItem } from "@/data/blogPosts";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function normalizeBlogSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

/**
 * Formats an ISO YYYY-MM-DD string into a human-readable UTC publication date
 * so client and server timezones never shift the day.
 */
export function formatBlogDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate.trim();
  const year = Number.parseInt(match[1], 10);
  const monthIdx = Number.parseInt(match[2], 10) - 1;
  const day = Number.parseInt(match[3], 10);
  const monthName = MONTH_NAMES[monthIdx];
  if (!monthName || day < 1 || day > 31) return isoDate.trim();
  return `${monthName} ${day}, ${year}`;
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function stripHtmlToText(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function estimateReadMinutes(html: string): number {
  const words = stripHtmlToText(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.min(60, Math.ceil(words / 200)));
}

export function extractBlogExcerpt(html: string, maxLength = 180): string {
  const plain = stripHtmlToText(html);
  if (!plain) return "";
  if (plain.length <= maxLength) return plain;
  const slice = plain.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trim()}...`;
}

/**
 * Ensures TechForbs brand capitalization stays consistent (both T and F capitalized)
 * across titles, body copy, image metadata, and SEO descriptions while leaving URLs intact.
 */
export function enforceTechForbsCasing(text: string): string {
  return text.replace(/(?<![/.@-])\btechforbs\b/gi, "TechForbs");
}

/**
 * Normalizes optional blog FAQ items while preserving partial drafts and
 * dropping completely blank rows so publishing never blocks on optional FAQs.
 */
export function sanitizeBlogFaqs(raw: unknown): BlogFaqItem[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: BlogFaqItem[] = [];
  for (let i = 0; i < raw.length && cleaned.length < 30; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const obj = item as Record<string, unknown>;
    const question =
      typeof obj.question === "string" ? obj.question.trim().slice(0, 300) : "";
    const answer =
      typeof obj.answer === "string" ? obj.answer.trim().slice(0, 2000) : "";
    if (!question && !answer) continue;
    const id =
      typeof obj.id === "string" && obj.id.trim()
        ? obj.id.trim().slice(0, 64)
        : `blog-faq-${i + 1}`;
    cleaned.push({
      id,
      question,
      answer,
      visible: obj.visible !== false,
    });
  }
  return cleaned;
}

/**
 * Returns only visible, complete FAQ items safe to render on public blog articles.
 */
export function getVisibleBlogFaqs(faqs?: BlogFaqItem[]): BlogFaqItem[] {
  return sanitizeBlogFaqs(faqs).filter(
    (item) =>
      item.visible !== false &&
      item.question.trim().length > 0 &&
      item.answer.trim().length > 0
  );
}

/**
 * Resolves accessible alt text and title tooltip for any blog cover image,
 * falling back cleanly to the headline so no image ever renders without SEO attributes.
 */
export function resolveBlogCoverSeo(post: {
  title?: string;
  coverImageAlt?: string;
  coverImageTitle?: string;
}): { alt: string; title: string } {
  const headline = post.title?.trim() || "TechForbs Engineering Blog";
  const alt = post.coverImageAlt?.trim() || headline;
  const title = post.coverImageTitle?.trim() || alt;
  return { alt, title };
}

function escapeAttrValue(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Guarantees every inline `<img>` inside article HTML carries non-empty `alt`
 * and `title` attributes without overwriting author-supplied values.
 */
export function ensureBlogInlineImagesSeo(html: string, fallbackText: string): string {
  if (!html || !/<img\b/i.test(html)) return html;
  const cleanFallback = fallbackText.trim().slice(0, 220) || "TechForbs blog graphic";

  return html.replace(/<img\b([^>]*?)(\s*\/?)>/gi, (_full, attrsRaw: string, selfClose: string) => {
    let attrs = attrsRaw;
    const altMatch = /\balt\s*=\s*(["'])([\s\S]*?)\1/i.exec(attrs);
    const titleMatch = /\btitle\s*=\s*(["'])([\s\S]*?)\1/i.exec(attrs);

    const existingAlt = altMatch?.[2]?.trim() || "";
    const existingTitle = titleMatch?.[2]?.trim() || "";

    const resolvedAlt = existingAlt || existingTitle || cleanFallback;
    const resolvedTitle = existingTitle || resolvedAlt;

    if (!altMatch) {
      attrs += ` alt="${escapeAttrValue(resolvedAlt)}"`;
    } else if (!existingAlt) {
      attrs = attrs.replace(
        /\balt\s*=\s*(["'])([\s\S]*?)\1/i,
        `alt="${escapeAttrValue(resolvedAlt)}"`
      );
    }

    if (!titleMatch) {
      attrs += ` title="${escapeAttrValue(resolvedTitle)}"`;
    } else if (!existingTitle) {
      attrs = attrs.replace(
        /\btitle\s*=\s*(["'])([\s\S]*?)\1/i,
        `title="${escapeAttrValue(resolvedTitle)}"`
      );
    }

    return `<img${attrs}${selfClose}>`;
  });
}
