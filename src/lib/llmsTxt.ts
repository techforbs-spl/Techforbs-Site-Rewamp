import { SITE_URL } from "@/lib/seo";
import { getCachedPortfolioShowcase } from "@/lib/portfolioStore";
import { getCachedPublishedBlogPosts } from "@/lib/blogStore";
import { resolveCanonicalPortfolioSlug } from "@/data/siteData";

const TECHNOLOGY_LINKS: Array<[string, string]> = [
  ["Shopify Development", "/technologies/shopify"],
  ["WooCommerce Development", "/technologies/woocommerce"],
  ["WordPress Agency", "/technologies/wordpress-development-agency"],
  ["React & Next.js", "/technologies/react"],
  ["Node.js", "/technologies/node-js"],
  ["Laravel", "/technologies/laravel"],
  ["PHP", "/technologies/php"],
  ["Drupal", "/technologies/drupal"],
];

const SERVICE_LINKS: Array<[string, string]> = [
  ["Web Development", "/services/web-development"],
  ["E-commerce Development", "/services/ecommerce-development"],
  ["Shopify Services", "/services/shopify-services"],
  ["WordPress Services", "/services/wordpress-services"],
  ["AI & Automation", "/services/ai-automation"],
  ["Custom Software", "/services/custom-software"],
  ["API Integrations", "/services/api-integrations"],
  ["UI/UX Design", "/services/ui-ux-design"],
  ["Web Design", "/services/web-design"],
  ["Website Optimization", "/services/website-optimization"],
  ["Dedicated Engineering Teams", "/services/dedicated-team"],
  ["Digital Marketing", "/services/digital-marketing"],
  ["Email Marketing", "/services/email-marketing"],
  ["IT Consultation", "/services/it-consultation"],
  ["Mobile Development", "/services/mobile-development"],
];

const HIRE_LINKS: Array<[string, string]> = [
  ["Hire Shopify Developers", "/hire-shopify-developers"],
  ["Hire WordPress Developers", "/hire-wordpress-developers"],
  ["Hire WooCommerce Developers", "/hire-woocommerce-developers"],
  ["Hire React Developers", "/hire-react-developers"],
  ["Hire Node.js Developers", "/hire-node-js-developers"],
  ["Hire Laravel Developers", "/hire-laravel-developers"],
  ["Hire PHP Developers", "/hire-php-developers"],
  ["Hire UI/UX Designers", "/hire-ui-ux-designers"],
];

function formatLinks(entries: Array<[string, string]>): string[] {
  return entries.map(([label, route]) => `- [${label}](${SITE_URL}${route})`);
}

/**
 * Builds clean UTF-8 Markdown content for /llms.txt and /llm.txt using only
 * verified HTTP 200 indexable pages (portfolio case studies & published blog posts
 * are resolved dynamically so newly published content stays synced automatically).
 */
export async function buildLlmsTxtContent(): Promise<string> {
  let portfolioItems: Array<{ slug: string; title: string }> = [];
  let blogItems: Array<{ slug: string; title: string }> = [];

  try {
    const [{ items }, posts] = await Promise.all([
      getCachedPortfolioShowcase(),
      getCachedPublishedBlogPosts(),
    ]);
    portfolioItems = items
      .filter((item) => item.visible !== false && item.id.trim().length > 0)
      .map((item) => ({
        slug: resolveCanonicalPortfolioSlug(item.id),
        title: item.title.replace(/\s+/g, " ").trim(),
      }));
    blogItems = posts
      .filter((post) => (post.status ?? "published") === "published" && post.slug.trim().length > 0)
      .map((post) => ({
        slug: post.slug.trim(),
        title: post.title.replace(/\s+/g, " ").trim(),
      }));
  } catch {
    // Fallback cleanly without static 4XX/3XX entries
  }

  const lines: string[] = [
    "# TechForbs Services Private Limited",
    "",
    "> TechForbs engineers high-converting Shopify stores, enterprise WordPress & WooCommerce platforms, custom React/Next.js & Node.js/Laravel web applications, and AI automation systems for fast-growing global brands.",
    "",
    `- Website: ${SITE_URL}`,
    "- Contact Email: info@techforbs.com",
    "- Direct Phone: +91 971 401 9476",
    "- Headquarters: E-1219, Ganesh Glory 11, S.G. Highway, Ahmedabad, Gujarat 382470, India",
    "",
    "## Core Pages",
    `- [Home](${SITE_URL}): Overview of TechForbs digital engineering, clients, portfolio, and contact.`,
    `- [Portfolio](${SITE_URL}/portfolio): Case studies across Shopify Plus, WordPress LMS, B2B WooCommerce, fintech, and architecture.`,
    `- [About TechForbs](${SITE_URL}/about): Leadership, engineering philosophy, and delivery model.`,
    `- [Blog](${SITE_URL}/blog): Technical guides covering AI, cloud computing, clean code, and SEO.`,
    `- [Privacy Policy](${SITE_URL}/privacy): Cancellation and refund policy.`,
    `- [Terms & Conditions](${SITE_URL}/terms): Terms of service agreement.`,
    "",
    "## Technologies",
    ...formatLinks(TECHNOLOGY_LINKS),
    "",
    "## Services",
    ...formatLinks(SERVICE_LINKS),
    "",
    "## Hire Dedicated Developers",
    ...formatLinks(HIRE_LINKS),
  ];

  if (portfolioItems.length > 0) {
    lines.push(
      "",
      "## Portfolio Case Studies",
      ...portfolioItems.map(
        (item) => `- [${item.title}](${SITE_URL}/portfolio/${item.slug})`
      )
    );
  }

  if (blogItems.length > 0) {
    lines.push(
      "",
      "## Blog Articles",
      ...blogItems.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug})`)
    );
  }

  return `${lines.join("\n")}\n`;
}
