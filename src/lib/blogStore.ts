import { promises as fs } from "node:fs";
import path from "node:path";
import { unstable_cache } from "next/cache";
import {
  TECHFORBS_BLOG_POSTS,
  type BlogGenerationMeta,
  type BlogPost,
  type BlogPostStatus,
  type BlogResearchSource,
} from "@/data/blogPosts";
import {
  DEFAULT_BLOG_PAGE_SETTINGS,
  VALID_DETAIL_TEMPLATE_IDS,
  VALID_INDEX_TEMPLATE_IDS,
  type BlogDetailTemplateId,
  type BlogPageSettings,
} from "@/data/blogTemplates";
import { isMysqlConfigured } from "@/lib/mysql";
import {
  ensureBlogInlineImagesSeo,
  estimateReadMinutes,
  extractBlogExcerpt,
  formatBlogDate,
  getTodayIsoDate,
  normalizeBlogSlug,
  sanitizeBlogFaqs,
  stripHtmlToText,
} from "@/lib/blogHelpers";
import {
  deleteBlogMediaFromMysql,
  deleteBlogPostFromMysql,
  readBlogPageSettingsFromMysql,
  readBlogPostsFromMysql,
  readBlogMediaFromMysql,
  resetBlogPostsInMysql,
  saveBlogMediaToMysql,
  upsertBlogPostInMysql,
  writeBlogPageSettingsToMysql,
  writeBlogPostsToMysql,
} from "@/lib/blogMysql";

export {
  estimateReadMinutes,
  extractBlogExcerpt,
  formatBlogDate,
  getTodayIsoDate,
  normalizeBlogSlug,
  stripHtmlToText,
} from "@/lib/blogHelpers";

export type BlogStoreSource = "mysql" | "file" | "default";

const RESERVED_SLUGS = new Set(["new", "api", "admin", "blog-admin", "sitemap"]);

function getBlogDataDir(): string {
  return process.env.BLOG_DATA_DIR || path.join(process.cwd(), "data");
}

function getBlogJsonPath(): string {
  return path.join(getBlogDataDir(), "blog-posts.json");
}

function getBlogSettingsJsonPath(): string {
  return path.join(getBlogDataDir(), "blog-settings.json");
}

function getBlogUploadDir(): string {
  return path.join(getBlogDataDir(), "blog-uploads");
}

/**
 * Strips potentially unsafe script/style/iframe blocks and inline JS handlers from rich HTML.
 */
export function sanitizeBlogHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(/<script\b[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<iframe\b[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript):[^"']*\2/gi, ' $1="#"')
    .replace(/<li\b[^>]*>\s*(?:<br\s*\/?>|&nbsp;|\u00a0)*\s*<\/li>/gi, "")
    .trim();
}

export function isAllowedBlogAssetUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 512) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function normalizeBlogPost(raw: BlogPost): BlogPost {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : getTodayIsoDate();
  const templateCandidate = (raw.templateId || "classic").trim() as BlogDetailTemplateId;
  const templateId: BlogDetailTemplateId = VALID_DETAIL_TEMPLATE_IDS.has(templateCandidate)
    ? templateCandidate
    : "classic";
  const faqs = sanitizeBlogFaqs(raw.faqs);
  const coverImageAlt =
    typeof raw.coverImageAlt === "string" && raw.coverImageAlt.trim()
      ? raw.coverImageAlt.trim().slice(0, 220)
      : undefined;
  const coverImageTitle =
    typeof raw.coverImageTitle === "string" && raw.coverImageTitle.trim()
      ? raw.coverImageTitle.trim().slice(0, 220)
      : undefined;
  const faqTitle =
    typeof raw.faqTitle === "string" && raw.faqTitle.trim()
      ? raw.faqTitle.trim().slice(0, 160)
      : undefined;
  return {
    ...raw,
    date,
    formattedDate: raw.formattedDate || formatBlogDate(date),
    status: raw.status === "draft" ? "draft" : "published",
    templateId,
    tags: Array.isArray(raw.tags)
      ? raw.tags.filter((t): t is string => typeof t === "string" && t.trim().length > 0)
      : [],
    readMinutes:
      Number.isFinite(raw.readMinutes) && raw.readMinutes > 0
        ? Math.round(raw.readMinutes)
        : estimateReadMinutes(raw.contentHtml),
    ...(coverImageAlt ? { coverImageAlt } : {}),
    ...(coverImageTitle ? { coverImageTitle } : {}),
    ...(faqTitle ? { faqTitle } : {}),
    faqs,
  };
}

function sortPostsChronological(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function getDefaultPosts(): BlogPost[] {
  return TECHFORBS_BLOG_POSTS.map((post) =>
    normalizeBlogPost({
      ...post,
      status: post.status ?? "published",
      tags: post.tags ?? [],
    })
  );
}

async function readLocalBlogPostsFile(): Promise<BlogPost[] | null> {
  try {
    const raw = await fs.readFile(getBlogJsonPath(), "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((item) => normalizeBlogPost(item as BlogPost));
    }
  } catch {
    // Missing or unreadable file returns null cleanly
  }
  return null;
}

async function writeLocalBlogPostsFile(posts: BlogPost[]): Promise<void> {
  const dataDir = getBlogDataDir();
  const jsonPath = getBlogJsonPath();
  const tmpPath = `${jsonPath}.tmp-${process.pid}-${Date.now()}`;
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(tmpPath, JSON.stringify(posts, null, 2) + "\n", "utf8");
  await fs.rename(tmpPath, jsonPath);
}

export async function readBlogPostsWithSource(): Promise<{
  posts: BlogPost[];
  source: BlogStoreSource;
}> {
  if (isMysqlConfigured()) {
    const posts = await readBlogPostsFromMysql();
    return {
      posts: posts.map(normalizeBlogPost),
      source: "mysql",
    };
  }

  const localPosts = await readLocalBlogPostsFile();
  if (localPosts) {
    return { posts: localPosts, source: "file" };
  }

  return { posts: getDefaultPosts(), source: "default" };
}

export async function readBlogPosts(): Promise<BlogPost[]> {
  const { posts } = await readBlogPostsWithSource();
  return posts;
}

export async function readPublishedBlogPosts(): Promise<BlogPost[]> {
  const posts = await readBlogPosts();
  return posts.filter((post) => (post.status ?? "published") === "published");
}

export async function readBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await readBlogPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export const getCachedPublishedBlogPosts = unstable_cache(
  async () => readPublishedBlogPosts(),
  ["blog-posts-published-v1"],
  {
    tags: ["blog"],
    revalidate: 60,
  }
);

export async function upsertBlogPost(
  post: BlogPost,
  previousSlug?: string
): Promise<BlogStoreSource> {
  const normalized = normalizeBlogPost({
    ...post,
    updatedAt: new Date().toISOString(),
  });

  if (isMysqlConfigured()) {
    await upsertBlogPostInMysql(normalized, previousSlug);
    try {
      const latest = await readBlogPostsFromMysql();
      await writeLocalBlogPostsFile(latest);
    } catch {
      // Ignore disk mirror failures on read-only serverless runtimes
    }
    return "mysql";
  }

  const { posts } = await readBlogPostsWithSource();
  const matchSlug = previousSlug || normalized.slug;
  const idx = posts.findIndex((p) => p.slug === matchSlug);
  const next = [...posts];
  if (idx >= 0) {
    next[idx] = normalized;
  } else {
    next.unshift(normalized);
  }
  await writeLocalBlogPostsFile(next);
  return "file";
}

export async function saveAllBlogPosts(posts: BlogPost[]): Promise<BlogStoreSource> {
  const normalized = posts.map(normalizeBlogPost);
  if (isMysqlConfigured()) {
    await writeBlogPostsToMysql(normalized);
    try {
      await writeLocalBlogPostsFile(normalized);
    } catch {
      // Ignore read-only file mirror errors
    }
    return "mysql";
  }

  await writeLocalBlogPostsFile(normalized);
  return "file";
}

function collectReferencedBlogMediaFilenames(posts: BlogPost[]): Set<string> {
  const refs = new Set<string>();
  const prefix = "/api/blog/media/";
  const pattern = /\/api\/blog\/media\/([a-z0-9._-]+)/gi;

  for (const post of posts) {
    if (post.coverImage.startsWith(prefix)) {
      const name = post.coverImage.slice(prefix.length).split(/[?#]/)[0];
      if (name) refs.add(name);
    }
    for (const match of post.contentHtml.matchAll(pattern)) {
      if (match[1]) refs.add(match[1]);
    }
  }
  return refs;
}

function extractMediaFilenamesFromStrings(urls: string[]): string[] {
  const names = new Set<string>();
  const pattern = /\/api\/blog\/media\/([a-z0-9._-]+)/gi;
  for (const item of urls) {
    for (const match of item.matchAll(pattern)) {
      if (match[1]) names.add(match[1]);
    }
  }
  return Array.from(names);
}

export async function removeOrphanedBlogMediaIfUnused(
  candidateUrls: string[]
): Promise<string[]> {
  const candidates = extractMediaFilenamesFromStrings(candidateUrls);
  if (candidates.length === 0) return [];

  const posts = await readBlogPosts();
  const stillUsed = collectReferencedBlogMediaFilenames(posts);
  const removed: string[] = [];

  for (const filename of candidates) {
    if (stillUsed.has(filename) || !isSafeMediaFilename(filename)) continue;
    removed.push(filename);

    if (isMysqlConfigured()) {
      try {
        await deleteBlogMediaFromMysql(filename);
      } catch {
        // Non-fatal cleanup error
      }
    }

    try {
      await fs.unlink(path.join(getBlogUploadDir(), filename));
    } catch {
      // File may not exist locally
    }
  }

  return removed;
}

export async function deleteBlogPost(slug: string): Promise<{
  deleted: boolean;
  source: BlogStoreSource;
  removedMedia: string[];
}> {
  const { posts } = await readBlogPostsWithSource();
  const existing = posts.find((p) => p.slug === slug);
  if (!existing) {
    return {
      deleted: false,
      source: isMysqlConfigured() ? "mysql" : "file",
      removedMedia: [],
    };
  }

  let source: BlogStoreSource = "file";

  if (isMysqlConfigured()) {
    await deleteBlogPostFromMysql(slug);
    source = "mysql";
    try {
      const next = await readBlogPostsFromMysql();
      await writeLocalBlogPostsFile(next);
    } catch {
      // Ignore read-only file mirror errors
    }
  } else {
    const remaining = posts.filter((p) => p.slug !== slug);
    await writeLocalBlogPostsFile(remaining);
  }

  const removedMedia = await removeOrphanedBlogMediaIfUnused([
    existing.coverImage,
    existing.contentHtml,
  ]);

  return { deleted: true, source, removedMedia };
}

export async function resetBlogPosts(): Promise<{
  posts: BlogPost[];
  source: BlogStoreSource;
}> {
  if (isMysqlConfigured()) {
    const posts = await resetBlogPostsInMysql();
    try {
      await writeLocalBlogPostsFile(posts);
    } catch {
      // Ignore read-only file mirror errors
    }
    return { posts: sortPostsChronological(posts), source: "mysql" };
  }

  const defaults = getDefaultPosts();
  await writeLocalBlogPostsFile(defaults);
  return { posts: defaults, source: "file" };
}

export interface BlogValidationResult {
  ok: true;
  post: BlogPost;
}

export interface BlogValidationError {
  ok: false;
  error: string;
}

export function validateBlogPostInput(
  raw: unknown,
  existingSlugs: Set<string>,
  options?: { isUpdate?: boolean; currentSlug?: string }
): BlogValidationResult | BlogValidationError {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid post payload." };
  }

  const input = raw as Record<string, unknown>;
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const rawSlug = typeof input.slug === "string" ? input.slug.trim() : "";
  const dateRaw = typeof input.date === "string" ? input.date.trim() : getTodayIsoDate();
  const category = typeof input.category === "string" ? input.category.trim() : "";
  const author =
    typeof input.author === "string" && input.author.trim()
      ? input.author.trim()
      : "TechForbs Editorial";
  const coverImage =
    typeof input.coverImage === "string" ? input.coverImage.trim() : "";
  const rawHtml =
    typeof input.contentHtml === "string" ? input.contentHtml : "";
  const sanitizedHtml = sanitizeBlogHtml(rawHtml);
  const contentHtml = ensureBlogInlineImagesSeo(sanitizedHtml, title);
  const coverImageAlt =
    typeof input.coverImageAlt === "string" && input.coverImageAlt.trim()
      ? input.coverImageAlt.trim().slice(0, 220)
      : undefined;
  const coverImageTitle =
    typeof input.coverImageTitle === "string" && input.coverImageTitle.trim()
      ? input.coverImageTitle.trim().slice(0, 220)
      : undefined;
  const plainText = stripHtmlToText(contentHtml);
  const rawExcerpt = typeof input.excerpt === "string" ? input.excerpt.trim() : "";
  const rawMetaTitle =
    typeof input.metaTitle === "string" ? input.metaTitle.trim() : "";
  const rawMetaDesc =
    typeof input.metaDescription === "string" ? input.metaDescription.trim() : "";
  const statusRaw = typeof input.status === "string" ? input.status.trim() : "published";
  const status: BlogPostStatus = statusRaw === "draft" ? "draft" : "published";

  if (!title || title.length < 3 || title.length > 220) {
    return { ok: false, error: "Post title must be between 3 and 220 characters." };
  }
  if (!category || category.length > 80) {
    return { ok: false, error: "Please provide a post category (max 80 characters)." };
  }
  if (author.length > 100) {
    return { ok: false, error: "Author name must be 100 characters or fewer." };
  }
  if (!isAllowedBlogAssetUrl(coverImage)) {
    return {
      ok: false,
      error: "Please upload or provide a valid featured cover image URL.",
    };
  }
  if (!plainText && !/<img\b/i.test(contentHtml)) {
    return {
      ok: false,
      error: "Article body content cannot be empty.",
    };
  }

  const date = /^\d{4}-\d{2}-\d{2}$/.test(dateRaw) ? dateRaw : getTodayIsoDate();
  const formattedDate = formatBlogDate(date);

  let slug = normalizeBlogSlug(rawSlug || title);
  if (!slug || RESERVED_SLUGS.has(slug)) {
    slug = normalizeBlogSlug(`${title}-article`) || `post-${Date.now()}`;
  }

  const isSameSlug = Boolean(options?.isUpdate && options.currentSlug === slug);
  if (!isSameSlug && existingSlugs.has(slug)) {
    if (options?.isUpdate && rawSlug) {
      return {
        ok: false,
        error: `Another post already uses the permalink "${slug}".`,
      };
    }
    let suffix = 2;
    while (existingSlugs.has(`${slug}-${suffix}`)) {
      suffix += 1;
    }
    slug = `${slug}-${suffix}`;
  }

  const rawReadMinutes =
    typeof input.readMinutes === "number"
      ? input.readMinutes
      : typeof input.readMinutes === "string"
        ? Number.parseInt(input.readMinutes, 10)
        : 0;
  const readMinutes =
    Number.isFinite(rawReadMinutes) && rawReadMinutes > 0
      ? Math.max(1, Math.min(60, Math.round(rawReadMinutes)))
      : estimateReadMinutes(contentHtml);

  const excerpt = rawExcerpt
    ? rawExcerpt.slice(0, 400)
    : extractBlogExcerpt(contentHtml, 180) || title;

  const metaTitle = (rawMetaTitle || `${title} | TechForbs`).slice(0, 220);
  const metaDescription = (rawMetaDesc || excerpt).slice(0, 500);

  const tagsRaw = Array.isArray(input.tags) ? input.tags : [];
  const tags = Array.from(
    new Set(
      tagsRaw
        .map((t) => (typeof t === "string" ? t.trim() : ""))
        .filter((t) => t.length > 0 && t.length <= 40)
    )
  ).slice(0, 12);

  const templateRaw =
    typeof input.templateId === "string"
      ? (input.templateId.trim() as BlogDetailTemplateId)
      : "classic";
  const templateId: BlogDetailTemplateId = VALID_DETAIL_TEMPLATE_IDS.has(templateRaw)
    ? templateRaw
    : "classic";

  const copyrightNotice =
    typeof input.copyrightNotice === "string" && input.copyrightNotice.trim()
      ? input.copyrightNotice.trim().slice(0, 400)
      : undefined;

  const researchSources = Array.isArray(input.researchSources)
    ? input.researchSources
        .map((item): BlogResearchSource | null => {
          if (!item || typeof item !== "object" || Array.isArray(item)) return null;
          const o = item as Record<string, unknown>;
          const srcTitle = typeof o.title === "string" ? o.title.trim().slice(0, 220) : "";
          const srcUrl = typeof o.url === "string" ? o.url.trim().slice(0, 500) : "";
          const publisher = typeof o.publisher === "string" ? o.publisher.trim().slice(0, 120) : "";
          const publishedAt =
            typeof o.publishedAt === "string" ? o.publishedAt.trim().slice(0, 64) : undefined;
          if (!srcTitle || !isAllowedBlogAssetUrl(srcUrl)) return null;
          return { title: srcTitle, url: srcUrl, publisher: publisher || "Web", publishedAt };
        })
        .filter((x): x is BlogResearchSource => x !== null)
        .slice(0, 10)
    : undefined;

  const generationMeta =
    input.generationMeta &&
    typeof input.generationMeta === "object" &&
    !Array.isArray(input.generationMeta)
      ? (input.generationMeta as BlogGenerationMeta)
      : undefined;

  const faqTitle =
    typeof input.faqTitle === "string" && input.faqTitle.trim()
      ? input.faqTitle.trim().slice(0, 160)
      : undefined;
  const faqs = sanitizeBlogFaqs(input.faqs);

  return {
    ok: true,
    post: {
      slug,
      date,
      formattedDate,
      category,
      author,
      readMinutes,
      title,
      metaTitle,
      metaDescription,
      coverImage,
      ...(coverImageAlt ? { coverImageAlt } : {}),
      ...(coverImageTitle ? { coverImageTitle } : {}),
      excerpt,
      contentHtml,
      status,
      tags,
      templateId,
      ...(copyrightNotice ? { copyrightNotice } : {}),
      ...(researchSources && researchSources.length > 0 ? { researchSources } : {}),
      ...(generationMeta ? { generationMeta } : {}),
      ...(faqTitle ? { faqTitle } : {}),
      faqs,
      updatedAt: new Date().toISOString(),
    },
  };
}

export function isSafeMediaFilename(filename: string): boolean {
  return /^[a-z0-9._-]+$/i.test(filename) && !filename.includes("..");
}

export async function saveBlogUploadedMedia(
  filename: string,
  mimeType: string,
  bytes: Buffer
): Promise<string> {
  if (!isSafeMediaFilename(filename)) {
    throw new Error("Invalid media filename.");
  }

  if (isMysqlConfigured()) {
    await saveBlogMediaToMysql(filename, mimeType, bytes);
  }

  try {
    const uploadDir = getBlogUploadDir();
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, filename), bytes);
  } catch (err) {
    if (!isMysqlConfigured()) {
      throw err;
    }
  }

  return `/api/blog/media/${filename}`;
}

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

export async function readBlogUploadedMedia(
  filename: string
): Promise<{ bytes: Buffer; mimeType: string } | null> {
  if (!isSafeMediaFilename(filename)) return null;

  if (isMysqlConfigured()) {
    const fromDb = await readBlogMediaFromMysql(filename);
    if (fromDb) return fromDb;
  }

  try {
    const filePath = path.join(getBlogUploadDir(), filename);
    const bytes = await fs.readFile(filePath);
    const ext = path.extname(filename).toLowerCase();
    return {
      bytes,
      mimeType: MIME_BY_EXT[ext] || "application/octet-stream",
    };
  } catch {
    return null;
  }
}

function normalizeBlogPageSettings(raw: unknown): BlogPageSettings {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ...DEFAULT_BLOG_PAGE_SETTINGS };
  }
  const o = raw as Record<string, unknown>;
  const candidate =
    typeof o.indexTemplate === "string"
      ? (o.indexTemplate.trim() as BlogPageSettings["indexTemplate"])
      : DEFAULT_BLOG_PAGE_SETTINGS.indexTemplate;
  return {
    indexTemplate: VALID_INDEX_TEMPLATE_IDS.has(candidate)
      ? candidate
      : DEFAULT_BLOG_PAGE_SETTINGS.indexTemplate,
    featuredSlug:
      typeof o.featuredSlug === "string" && o.featuredSlug.trim()
        ? o.featuredSlug.trim().slice(0, 120)
        : undefined,
    updatedAt: typeof o.updatedAt === "string" ? o.updatedAt : undefined,
  };
}

export async function readBlogPageSettings(): Promise<BlogPageSettings> {
  if (isMysqlConfigured()) {
    try {
      return await readBlogPageSettingsFromMysql();
    } catch {
      // Fallback to local file cleanly if table unavailable
    }
  }

  try {
    const raw = await fs.readFile(getBlogSettingsJsonPath(), "utf8");
    return normalizeBlogPageSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_BLOG_PAGE_SETTINGS };
  }
}

export async function saveBlogPageSettings(
  nextInput: Partial<BlogPageSettings>
): Promise<{ settings: BlogPageSettings; source: BlogStoreSource }> {
  const current = await readBlogPageSettings();
  const merged = normalizeBlogPageSettings({
    ...current,
    ...nextInput,
    updatedAt: new Date().toISOString(),
  });

  if (isMysqlConfigured()) {
    const saved = await writeBlogPageSettingsToMysql(merged);
    try {
      const dataDir = getBlogDataDir();
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(
        getBlogSettingsJsonPath(),
        JSON.stringify(saved, null, 2) + "\n",
        "utf8"
      );
    } catch {
      // Ignore read-only file mirror failures on serverless
    }
    return { settings: saved, source: "mysql" };
  }

  const dataDir = getBlogDataDir();
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(
    getBlogSettingsJsonPath(),
    JSON.stringify(merged, null, 2) + "\n",
    "utf8"
  );
  return { settings: merged, source: "file" };
}
