import type { Pool, PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import {
  TECHFORBS_BLOG_POSTS,
  type BlogFaqItem,
  type BlogGenerationMeta,
  type BlogPost,
  type BlogPostStatus,
  type BlogResearchSource,
} from "@/data/blogPosts";
import { sanitizeBlogFaqs } from "@/lib/blogHelpers";
import {
  DEFAULT_BLOG_PAGE_SETTINGS,
  VALID_DETAIL_TEMPLATE_IDS,
  VALID_INDEX_TEMPLATE_IDS,
  type BlogDetailTemplateId,
  type BlogPageSettings,
} from "@/data/blogTemplates";
import { MysqlConfigError, isMysqlConfigured, verifyMysqlHealth } from "@/lib/mysql";

declare global {
  var __techforbsBlogSchemaReady: Promise<void> | undefined;
  var __techforbsBlogSeeded: Promise<void> | undefined;
}

const BLOG_TABLE_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS blog_posts (
    slug VARCHAR(120) NOT NULL PRIMARY KEY,
    sort_order INT NOT NULL DEFAULT 0,
    status VARCHAR(24) NOT NULL DEFAULT 'published',
    post_date VARCHAR(20) NOT NULL,
    formatted_date VARCHAR(64) NOT NULL,
    category VARCHAR(80) NOT NULL,
    author VARCHAR(100) NOT NULL,
    read_minutes INT NOT NULL DEFAULT 3,
    title VARCHAR(220) NOT NULL,
    meta_title VARCHAR(220) NOT NULL,
    meta_description VARCHAR(500) NOT NULL,
    cover_image VARCHAR(512) NOT NULL,
    excerpt TEXT NOT NULL,
    tags_json TEXT NOT NULL,
    content_html LONGTEXT NOT NULL,
    template_id VARCHAR(48) NOT NULL DEFAULT 'classic',
    extras_json LONGTEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS blog_media (
    filename VARCHAR(140) NOT NULL PRIMARY KEY,
    mime_type VARCHAR(80) NOT NULL,
    size_bytes INT UNSIGNED NOT NULL,
    bytes LONGBLOB NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS blog_settings (
    setting_key VARCHAR(64) NOT NULL PRIMARY KEY,
    setting_json LONGTEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

interface BlogPostRow extends RowDataPacket {
  slug: string;
  sort_order: number;
  status: string;
  post_date: string;
  formatted_date: string;
  category: string;
  author: string;
  read_minutes: number;
  title: string;
  meta_title: string;
  meta_description: string;
  cover_image: string;
  excerpt: string;
  tags_json: string;
  content_html: string;
  template_id?: string | null;
  extras_json?: string | null;
  updated_at: Date | string | null;
}

interface BlogSettingsRow extends RowDataPacket {
  setting_key: string;
  setting_json: string;
  updated_at: Date | string | null;
}

interface BlogCountRow extends RowDataPacket {
  total: number;
}

interface BlogMediaRow extends RowDataPacket {
  mime_type: string;
  bytes: Buffer;
}

/**
 * Ensures the shared MySQL connection pool and blog tables exist once per process.
 */
async function ensureBlogMysqlPool(): Promise<Pool> {
  if (!isMysqlConfigured()) {
    throw new MysqlConfigError("MySQL database credentials are not configured.");
  }

  if (!global.__techforbsMysqlPool || !global.__techforbsMysqlSchemaReady) {
    const health = await verifyMysqlHealth();
    if (!health.connected) {
      throw new MysqlConfigError("MySQL connection verification failed.");
    }
  }

  const pool = global.__techforbsMysqlPool;
  if (!pool) {
    throw new MysqlConfigError("MySQL connection pool is unavailable.");
  }

  if (!global.__techforbsBlogSchemaReady) {
    global.__techforbsBlogSchemaReady = (async () => {
      for (const sql of BLOG_TABLE_STATEMENTS) {
        await pool.query(sql);
      }

      // Idempotent column migrations for existing Hostinger blog_posts tables
      const [cols] = await pool.query<(RowDataPacket & { col_name: string })[]>(
        `SELECT COLUMN_NAME AS col_name
         FROM INFORMATION_SCHEMA.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE()
           AND TABLE_NAME = 'blog_posts'
           AND COLUMN_NAME IN ('template_id', 'extras_json')`
      );
      const existingCols = new Set(cols.map((c) => c.col_name));
      if (!existingCols.has("template_id")) {
        await pool.query(
          "ALTER TABLE blog_posts ADD COLUMN template_id VARCHAR(48) NOT NULL DEFAULT 'classic' AFTER content_html"
        );
      }
      if (!existingCols.has("extras_json")) {
        await pool.query(
          "ALTER TABLE blog_posts ADD COLUMN extras_json LONGTEXT NULL AFTER template_id"
        );
      }
    })().catch((err) => {
      global.__techforbsBlogSchemaReady = undefined;
      throw err;
    });
  }

  await global.__techforbsBlogSchemaReady;
  return pool;
}

function parseTagsJson(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter((t): t is string => typeof t === "string" && t.trim().length > 0);
    }
  } catch {
    // Ignore malformed tags json
  }
  return [];
}

interface BlogExtrasPayload {
  copyrightNotice?: string;
  researchSources?: BlogResearchSource[];
  generationMeta?: BlogGenerationMeta;
  coverImageAlt?: string;
  coverImageTitle?: string;
  faqTitle?: string;
  faqs?: BlogFaqItem[];
}

function parseExtrasJson(raw?: string | null): BlogExtrasPayload {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as BlogExtrasPayload;
    }
  } catch {
    // Ignore malformed extras json
  }
  return {};
}

function serializeExtrasJson(post: BlogPost): string | null {
  const payload: BlogExtrasPayload = {};
  if (post.copyrightNotice) payload.copyrightNotice = post.copyrightNotice;
  if (post.researchSources && post.researchSources.length > 0) {
    payload.researchSources = post.researchSources;
  }
  if (post.generationMeta) payload.generationMeta = post.generationMeta;
  if (post.coverImageAlt && post.coverImageAlt.trim()) {
    payload.coverImageAlt = post.coverImageAlt.trim().slice(0, 220);
  }
  if (post.coverImageTitle && post.coverImageTitle.trim()) {
    payload.coverImageTitle = post.coverImageTitle.trim().slice(0, 220);
  }
  if (post.faqTitle && post.faqTitle.trim()) {
    payload.faqTitle = post.faqTitle.trim().slice(0, 160);
  }
  const cleanFaqs = sanitizeBlogFaqs(post.faqs);
  if (cleanFaqs.length > 0) {
    payload.faqs = cleanFaqs;
  }
  return Object.keys(payload).length > 0 ? JSON.stringify(payload) : null;
}

function rowToBlogPost(row: BlogPostRow): BlogPost {
  const status: BlogPostStatus = row.status === "draft" ? "draft" : "published";
  const updatedAt =
    row.updated_at instanceof Date
      ? row.updated_at.toISOString()
      : typeof row.updated_at === "string"
        ? row.updated_at
        : undefined;
  const templateCandidate = (row.template_id || "classic").trim() as BlogDetailTemplateId;
  const templateId: BlogDetailTemplateId = VALID_DETAIL_TEMPLATE_IDS.has(templateCandidate)
    ? templateCandidate
    : "classic";
  const extras = parseExtrasJson(row.extras_json);
  const cleanFaqs = sanitizeBlogFaqs(extras.faqs);
  const coverImageAlt =
    typeof extras.coverImageAlt === "string" && extras.coverImageAlt.trim()
      ? extras.coverImageAlt.trim().slice(0, 220)
      : undefined;
  const coverImageTitle =
    typeof extras.coverImageTitle === "string" && extras.coverImageTitle.trim()
      ? extras.coverImageTitle.trim().slice(0, 220)
      : undefined;
  const faqTitle =
    typeof extras.faqTitle === "string" && extras.faqTitle.trim()
      ? extras.faqTitle.trim().slice(0, 160)
      : undefined;

  return {
    slug: row.slug,
    date: row.post_date,
    formattedDate: row.formatted_date,
    category: row.category,
    author: row.author,
    readMinutes: Number(row.read_minutes) || 3,
    title: row.title,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    coverImage: row.cover_image,
    ...(coverImageAlt ? { coverImageAlt } : {}),
    ...(coverImageTitle ? { coverImageTitle } : {}),
    excerpt: row.excerpt,
    contentHtml: row.content_html,
    status,
    tags: parseTagsJson(row.tags_json),
    updatedAt,
    templateId,
    ...(extras.copyrightNotice ? { copyrightNotice: extras.copyrightNotice } : {}),
    ...(extras.researchSources ? { researchSources: extras.researchSources } : {}),
    ...(extras.generationMeta ? { generationMeta: extras.generationMeta } : {}),
    ...(faqTitle ? { faqTitle } : {}),
    ...(cleanFaqs.length > 0 ? { faqs: cleanFaqs } : {}),
  };
}

async function seedDefaultPostsIfEmpty(pool: Pool): Promise<void> {
  if (!global.__techforbsBlogSeeded) {
    global.__techforbsBlogSeeded = (async () => {
      const [rows] = await pool.query<BlogCountRow[]>("SELECT COUNT(*) AS total FROM blog_posts");
      const total = Number(rows[0]?.total ?? 0);
      if (total > 0) return;

      const conn: PoolConnection = await pool.getConnection();
      try {
        await conn.beginTransaction();
        for (let i = 0; i < TECHFORBS_BLOG_POSTS.length; i += 1) {
          const post = TECHFORBS_BLOG_POSTS[i];
          await conn.query(
            `INSERT INTO blog_posts (
              slug, sort_order, status, post_date, formatted_date, category, author,
              read_minutes, title, meta_title, meta_description, cover_image, excerpt,
              tags_json, content_html
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              sort_order = VALUES(sort_order)`,
            [
              post.slug,
              i,
              post.status === "draft" ? "draft" : "published",
              post.date,
              post.formattedDate,
              post.category,
              post.author,
              post.readMinutes,
              post.title,
              post.metaTitle,
              post.metaDescription,
              post.coverImage,
              post.excerpt,
              JSON.stringify(post.tags ?? []),
              post.contentHtml,
            ]
          );
        }
        await conn.commit();
      } catch (err) {
        await conn.rollback();
        throw err;
      } finally {
        conn.release();
      }
    })().catch((err) => {
      global.__techforbsBlogSeeded = undefined;
      throw err;
    });
  }
  await global.__techforbsBlogSeeded;
}

/**
 * Reads all blog posts ordered by explicit sort order first, then newest date.
 */
export async function readBlogPostsFromMysql(): Promise<BlogPost[]> {
  const pool = await ensureBlogMysqlPool();
  await seedDefaultPostsIfEmpty(pool);

  const [rows] = await pool.query<BlogPostRow[]>(
    `SELECT slug, sort_order, status, post_date, formatted_date, category, author,
            read_minutes, title, meta_title, meta_description, cover_image, excerpt,
            tags_json, content_html, template_id, extras_json, updated_at
     FROM blog_posts
     ORDER BY sort_order ASC, post_date DESC, created_at DESC`
  );

  return rows.map(rowToBlogPost);
}

/**
 * Replaces all blog_posts rows with the provided ordered list inside a single transaction.
 */
export async function writeBlogPostsToMysql(posts: BlogPost[]): Promise<void> {
  const pool = await ensureBlogMysqlPool();
  const conn: PoolConnection = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query("DELETE FROM blog_posts");
    for (let i = 0; i < posts.length; i += 1) {
      const post = posts[i];
      await conn.query(
        `INSERT INTO blog_posts (
          slug, sort_order, status, post_date, formatted_date, category, author,
          read_minutes, title, meta_title, meta_description, cover_image, excerpt,
          tags_json, content_html, template_id, extras_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          post.slug,
          i,
          post.status === "draft" ? "draft" : "published",
          post.date,
          post.formattedDate,
          post.category,
          post.author,
          post.readMinutes,
          post.title,
          post.metaTitle,
          post.metaDescription,
          post.coverImage,
          post.excerpt,
          JSON.stringify(post.tags ?? []),
          post.contentHtml,
          post.templateId ?? "classic",
          serializeExtrasJson(post),
        ]
      );
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

/**
 * Inserts or updates a single blog post cleanly, handling optional permalink slug renames.
 */
export async function upsertBlogPostInMysql(
  post: BlogPost,
  previousSlug?: string
): Promise<void> {
  const pool = await ensureBlogMysqlPool();
  await seedDefaultPostsIfEmpty(pool);

  const conn: PoolConnection = await pool.getConnection();
  try {
    await conn.beginTransaction();

    let sortOrder = 0;
    const lookupSlug = previousSlug && previousSlug !== post.slug ? previousSlug : post.slug;
    const [existing] = await conn.query<(RowDataPacket & { sort_order: number })[]>(
      "SELECT sort_order FROM blog_posts WHERE slug = ?",
      [lookupSlug]
    );

    if (existing.length > 0) {
      sortOrder = Number(existing[0].sort_order) || 0;
      if (previousSlug && previousSlug !== post.slug) {
        await conn.query("DELETE FROM blog_posts WHERE slug = ?", [previousSlug]);
      }
    } else {
      const [minRow] = await conn.query<(RowDataPacket & { min_order: number | null })[]>(
        "SELECT MIN(sort_order) AS min_order FROM blog_posts"
      );
      const minOrder = minRow[0]?.min_order;
      sortOrder = typeof minOrder === "number" ? minOrder - 1 : 0;
    }

    await conn.query(
      `INSERT INTO blog_posts (
        slug, sort_order, status, post_date, formatted_date, category, author,
        read_minutes, title, meta_title, meta_description, cover_image, excerpt,
        tags_json, content_html, template_id, extras_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        sort_order = VALUES(sort_order),
        status = VALUES(status),
        post_date = VALUES(post_date),
        formatted_date = VALUES(formatted_date),
        category = VALUES(category),
        author = VALUES(author),
        read_minutes = VALUES(read_minutes),
        title = VALUES(title),
        meta_title = VALUES(meta_title),
        meta_description = VALUES(meta_description),
        cover_image = VALUES(cover_image),
        excerpt = VALUES(excerpt),
        tags_json = VALUES(tags_json),
        content_html = VALUES(content_html),
        template_id = VALUES(template_id),
        extras_json = VALUES(extras_json)`,
      [
        post.slug,
        sortOrder,
        post.status === "draft" ? "draft" : "published",
        post.date,
        post.formattedDate,
        post.category,
        post.author,
        post.readMinutes,
        post.title,
        post.metaTitle,
        post.metaDescription,
        post.coverImage,
        post.excerpt,
        JSON.stringify(post.tags ?? []),
        post.contentHtml,
        post.templateId ?? "classic",
        serializeExtrasJson(post),
      ]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

export async function deleteBlogPostFromMysql(slug: string): Promise<boolean> {
  const pool = await ensureBlogMysqlPool();
  const [result] = await pool.query<ResultSetHeader>("DELETE FROM blog_posts WHERE slug = ?", [
    slug,
  ]);
  return result.affectedRows > 0;
}

export async function resetBlogPostsInMysql(): Promise<BlogPost[]> {
  global.__techforbsBlogSeeded = Promise.resolve();
  await writeBlogPostsToMysql(
    TECHFORBS_BLOG_POSTS.map((p) => ({
      ...p,
      status: p.status ?? "published",
      tags: p.tags ?? [],
    }))
  );
  return readBlogPostsFromMysql();
}

export async function saveBlogMediaToMysql(
  filename: string,
  mimeType: string,
  bytes: Buffer
): Promise<void> {
  const pool = await ensureBlogMysqlPool();
  await pool.query(
    `INSERT INTO blog_media (filename, mime_type, size_bytes, bytes)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       mime_type = VALUES(mime_type),
       size_bytes = VALUES(size_bytes),
       bytes = VALUES(bytes)`,
    [filename, mimeType, bytes.length, bytes]
  );
}

export async function readBlogMediaFromMysql(
  filename: string
): Promise<{ bytes: Buffer; mimeType: string } | null> {
  const pool = await ensureBlogMysqlPool();
  const [rows] = await pool.query<BlogMediaRow[]>(
    "SELECT mime_type, bytes FROM blog_media WHERE filename = ?",
    [filename]
  );
  if (rows.length === 0) return null;
  return {
    bytes: Buffer.isBuffer(rows[0].bytes) ? rows[0].bytes : Buffer.from(rows[0].bytes),
    mimeType: rows[0].mime_type || "application/octet-stream",
  };
}

export async function deleteBlogMediaFromMysql(filename: string): Promise<void> {
  const pool = await ensureBlogMysqlPool();
  await pool.query("DELETE FROM blog_media WHERE filename = ?", [filename]);
}

export async function readBlogPageSettingsFromMysql(): Promise<BlogPageSettings> {
  const pool = await ensureBlogMysqlPool();
  const [rows] = await pool.query<BlogSettingsRow[]>(
    "SELECT setting_key, setting_json, updated_at FROM blog_settings WHERE setting_key = ? LIMIT 1",
    ["blog_page_layout"]
  );
  const row = rows[0];
  if (!row || !row.setting_json) return { ...DEFAULT_BLOG_PAGE_SETTINGS };
  try {
    const parsed = JSON.parse(row.setting_json) as Partial<BlogPageSettings>;
    const indexTemplate =
      parsed.indexTemplate && VALID_INDEX_TEMPLATE_IDS.has(parsed.indexTemplate)
        ? parsed.indexTemplate
        : DEFAULT_BLOG_PAGE_SETTINGS.indexTemplate;
    return {
      indexTemplate,
      featuredSlug: typeof parsed.featuredSlug === "string" ? parsed.featuredSlug : undefined,
      updatedAt:
        row.updated_at instanceof Date
          ? row.updated_at.toISOString()
          : typeof row.updated_at === "string"
            ? row.updated_at
            : parsed.updatedAt,
    };
  } catch {
    return { ...DEFAULT_BLOG_PAGE_SETTINGS };
  }
}

export async function writeBlogPageSettingsToMysql(
  settings: BlogPageSettings
): Promise<BlogPageSettings> {
  const pool = await ensureBlogMysqlPool();
  const normalized: BlogPageSettings = {
    indexTemplate: VALID_INDEX_TEMPLATE_IDS.has(settings.indexTemplate)
      ? settings.indexTemplate
      : DEFAULT_BLOG_PAGE_SETTINGS.indexTemplate,
    featuredSlug: settings.featuredSlug?.trim() || undefined,
    updatedAt: new Date().toISOString(),
  };
  await pool.query(
    `INSERT INTO blog_settings (setting_key, setting_json)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE setting_json = VALUES(setting_json)`,
    ["blog_page_layout", JSON.stringify(normalized)]
  );
  return readBlogPageSettingsFromMysql();
}
