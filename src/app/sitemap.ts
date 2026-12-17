import type { MetadataRoute } from "next";
import { readPublishedBlogPosts } from "@/lib/blogStore";
import { PORTFOLIO_SHOWCASE_DATA } from "@/data/siteData";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const CORE_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/portfolio", changeFrequency: "weekly", priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
];

const HIRE_ROUTES = [
  "/hire-shopify-developers",
  "/hire-woocommerce-developers",
  "/hire-wordpress-developers",
  "/hire-php-developers",
  "/hire-react-developers",
  "/hire-node-js-developers",
  "/hire-laravel-developers",
  "/hire-ui-ux-designers",
];

const SERVICE_ROUTES = [
  "/services/ai-automation",
  "/services/api-integrations",
  "/services/custom-software",
  "/services/dedicated-team",
  "/services/digital-marketing",
  "/services/ecommerce-development",
  "/services/email-marketing",
  "/services/it-consultation",
  "/services/mobile-development",
  "/services/shopify-services",
  "/services/ui-ux-design",
  "/services/web-design",
  "/services/web-development",
  "/services/website-optimization",
  "/services/wordpress-services",
];

const TECHNOLOGY_ROUTES = [
  "/technologies/drupal",
  "/technologies/laravel",
  "/technologies/node-js",
  "/technologies/php",
  "/technologies/react",
  "/technologies/shopify",
  "/technologies/woocommerce",
  "/technologies/wordpress-development-agency",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const publishedPosts = await readPublishedBlogPosts();

  const coreEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const technologyEntries: MetadataRoute.Sitemap = TECHNOLOGY_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const hireEntries: MetadataRoute.Sitemap = HIRE_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = publishedPosts.map((post) => {
    const parsedDate = new Date(post.date);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime()) ? now : parsedDate,
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  const portfolioEntries: MetadataRoute.Sitemap = PORTFOLIO_SHOWCASE_DATA.map((item) => ({
    url: `${SITE_URL}/portfolio/${item.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...coreEntries,
    ...portfolioEntries,
    ...serviceEntries,
    ...technologyEntries,
    ...hireEntries,
    ...blogEntries,
  ];
}
