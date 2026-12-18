import mysql, { type Pool, type PoolConnection, type RowDataPacket } from "mysql2/promise";
import {
  LEGACY_PORTFOLIO_SLUG_MAP,
  PORTFOLIO_SHOWCASE_DATA,
  type PortfolioShowcaseCategory,
  type PortfolioShowcaseItem,
} from "@/data/siteData";
import {
  PORTFOLIO_CASE_STUDIES,
  type PortfolioCaseStudy,
} from "@/data/portfolioCaseStudies";

export interface MysqlConfig {
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
  ssl: boolean;
}

export class MysqlConfigError extends Error {
  readonly statusCode: number;

  constructor(message: string, statusCode = 503) {
    super(message);
    this.name = "MysqlConfigError";
    this.statusCode = statusCode;
  }
}

interface PortfolioRow extends RowDataPacket {
  id: string;
  sort_order: number;
  brand: string;
  title: string;
  description: string;
  image: string;
  bg_color: string;
  logo_src: string;
  logo_alt: string;
  logo_mode: string;
  category: string;
  industry: string;
  deliverable: string;
  tags_json: string;
  is_published?: number;
}

interface CmsSectionRow extends RowDataPacket {
  section_key: string;
  payload_json: string;
}

interface CaseStudyRow extends RowDataPacket {
  id: string;
  study_json: string;
}

interface MediaRow extends RowDataPacket {
  filename: string;
  mime_type: string;
  bytes: Buffer;
}

interface CountRow extends RowDataPacket {
  total: number;
}

interface PortfolioPdfRow extends RowDataPacket {
  setting_key: string;
  slug: string;
  display_name: string;
  updated_at: Date | string;
}

const VALID_CATEGORIES = new Set<PortfolioShowcaseCategory>([
  "ecommerce",
  "healthcare",
  "enterprise",
  "experience",
]);

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS portfolio_projects (
    id VARCHAR(96) NOT NULL PRIMARY KEY,
    sort_order INT NOT NULL DEFAULT 0,
    brand VARCHAR(120) NOT NULL,
    title VARCHAR(180) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(512) NOT NULL,
    image_public_id VARCHAR(255) NULL,
    bg_color VARCHAR(16) NOT NULL DEFAULT '#13141f',
    logo_src VARCHAR(512) NOT NULL,
    logo_public_id VARCHAR(255) NULL,
    logo_alt VARCHAR(140) NOT NULL,
    logo_mode VARCHAR(32) NOT NULL DEFAULT 'white-filter',
    category VARCHAR(32) NOT NULL DEFAULT 'ecommerce',
    industry VARCHAR(120) NOT NULL,
    deliverable VARCHAR(140) NOT NULL,
    tags_json TEXT NOT NULL,
    is_published TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_portfolio_sort (sort_order)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS portfolio_case_studies (
    id VARCHAR(96) NOT NULL PRIMARY KEY,
    study_json LONGTEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS portfolio_media (
    filename VARCHAR(140) NOT NULL PRIMARY KEY,
    mime_type VARCHAR(80) NOT NULL,
    size_bytes INT UNSIGNED NOT NULL,
    bytes LONGBLOB NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS contact_submissions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(256) NOT NULL,
    email VARCHAR(256) NOT NULL,
    message TEXT NOT NULL,
    remote_ip VARCHAR(64) NULL,
    delivery_status VARCHAR(32) NOT NULL DEFAULT 'sent',
    error_detail VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_contact_created (created_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS site_cms_sections (
    section_key VARCHAR(64) NOT NULL PRIMARY KEY,
    payload_json LONGTEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS portfolio_pdf_settings (
    setting_key VARCHAR(64) NOT NULL PRIMARY KEY,
    slug VARCHAR(120) NOT NULL,
    display_name VARCHAR(160) NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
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
  `CREATE TABLE IF NOT EXISTS admin_users (
    id VARCHAR(96) NOT NULL PRIMARY KEY,
    display_name VARCHAR(120) NOT NULL,
    role VARCHAR(48) NOT NULL DEFAULT 'employee',
    password_hash VARCHAR(255) NOT NULL,
    permissions_json TEXT NOT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_by VARCHAR(96) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

declare global {
  var __techforbsMysqlPool: Pool | undefined;
  var __techforbsMysqlPoolKey: string | undefined;
  var __techforbsMysqlSchemaReady: Promise<void> | undefined;
  var __techforbsLegacySlugsMigrated: boolean | undefined;
}

async function migrateLegacyPortfolioSlugsInMysql(pool: Pool): Promise<void> {
  if (global.__techforbsLegacySlugsMigrated) return;
  global.__techforbsLegacySlugsMigrated = true;

  try {
    // Replace legacy Hype Distribution rows with Structural Acrylic Systems
    const sasProject = PORTFOLIO_SHOWCASE_DATA.find(
      (item) => item.id === "structural-acrylic-systems"
    );
    const sasStudy = PORTFOLIO_CASE_STUDIES["structural-acrylic-systems"];
    if (sasProject) {
      const [hypeRows] = await pool.query<PortfolioRow[]>(
        `SELECT id, sort_order FROM portfolio_projects
         WHERE id IN ('07-hype-distribution', 'hype-distribution') OR LOWER(brand) LIKE '%hype%'`
      );
      if (hypeRows.length > 0) {
        const targetSortOrder = hypeRows[0].sort_order ?? 6;
        await pool.query(
          `DELETE FROM portfolio_projects
           WHERE id IN ('07-hype-distribution', 'hype-distribution', 'structural-acrylic-systems')
              OR LOWER(brand) LIKE '%hype%'`
        );
        await pool.query(
          `INSERT INTO portfolio_projects (
            id, sort_order, brand, title, description, image, image_public_id,
            bg_color, logo_src, logo_public_id, logo_alt, logo_mode, category,
            industry, deliverable, tags_json, is_published
          ) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?, NULL, ?, ?, ?, ?, ?, ?, 1)`,
          [
            sasProject.id,
            targetSortOrder,
            sasProject.brand,
            sasProject.title,
            sasProject.description,
            sasProject.image,
            sasProject.bgColor || "#0c3556",
            sasProject.logoSrc,
            sasProject.logoAlt || sasProject.brand,
            sasProject.logoMode === "original" ? "original" : "white-filter",
            sasProject.category,
            sasProject.industry,
            sasProject.deliverable,
            JSON.stringify(sasProject.tags),
          ]
        );
      }
    }
    if (sasStudy) {
      const [hypeCases] = await pool.query<CountRow[]>(
        `SELECT COUNT(*) AS total FROM portfolio_case_studies
         WHERE id IN ('07-hype-distribution', 'hype-distribution')`
      );
      if (Number(hypeCases[0]?.total ?? 0) > 0) {
        await pool.query(
          "DELETE FROM portfolio_case_studies WHERE id IN ('07-hype-distribution', 'hype-distribution')"
        );
        await pool.query(
          `INSERT INTO portfolio_case_studies (id, study_json)
           VALUES (?, ?)
           ON DUPLICATE KEY UPDATE study_json = VALUES(study_json)`,
          [sasStudy.id, JSON.stringify(sasStudy)]
        );
      }
    }

    for (const [oldId, newId] of Object.entries(LEGACY_PORTFOLIO_SLUG_MAP)) {
      const [oldProjects] = await pool.query<CountRow[]>(
        "SELECT COUNT(*) AS total FROM portfolio_projects WHERE id = ?",
        [oldId]
      );
      if (Number(oldProjects[0]?.total ?? 0) > 0) {
        const [newProjects] = await pool.query<CountRow[]>(
          "SELECT COUNT(*) AS total FROM portfolio_projects WHERE id = ?",
          [newId]
        );
        if (Number(newProjects[0]?.total ?? 0) === 0) {
          await pool.query("UPDATE portfolio_projects SET id = ? WHERE id = ?", [
            newId,
            oldId,
          ]);
        } else {
          await pool.query("DELETE FROM portfolio_projects WHERE id = ?", [oldId]);
        }
      }

      const [oldCases] = await pool.query<CaseStudyRow[]>(
        "SELECT id, study_json FROM portfolio_case_studies WHERE id = ?",
        [oldId]
      );
      if (oldCases.length > 0) {
        const [newCases] = await pool.query<CountRow[]>(
          "SELECT COUNT(*) AS total FROM portfolio_case_studies WHERE id = ?",
          [newId]
        );
        if (Number(newCases[0]?.total ?? 0) === 0) {
          let updatedJson = oldCases[0].study_json;
          try {
            const parsed = JSON.parse(updatedJson) as Record<string, unknown>;
            parsed.id = newId;
            updatedJson = JSON.stringify(parsed);
          } catch {
            // Keep existing payload string
          }
          await pool.query(
            "UPDATE portfolio_case_studies SET id = ?, study_json = ? WHERE id = ?",
            [newId, updatedJson, oldId]
          );
        } else {
          await pool.query("DELETE FROM portfolio_case_studies WHERE id = ?", [oldId]);
        }
      }
    }

    // Update retired adeeva.com URL to combined bodhihealth.com domain in persisted case study JSON
    const [adeevaRows] = await pool.query<CaseStudyRow[]>(
      "SELECT id, study_json FROM portfolio_case_studies WHERE id = ?",
      ["adeeva-nutritionals"]
    );
    if (adeevaRows.length > 0 && /adeeva\.com/i.test(adeevaRows[0].study_json)) {
      try {
        const parsed = JSON.parse(adeevaRows[0].study_json) as Record<string, unknown>;
        if (
          typeof parsed.websiteUrl === "string" &&
          /^https?:\/\/(www\.)?adeeva\.com(\/.*)?$/i.test(parsed.websiteUrl.trim())
        ) {
          parsed.websiteUrl = "https://bodhihealth.com";
          await pool.query("UPDATE portfolio_case_studies SET study_json = ? WHERE id = ?", [
            JSON.stringify(parsed),
            "adeeva-nutritionals",
          ]);
        }
      } catch {
        // Ignore malformed JSON row
      }
    }
  } catch (err) {
    console.warn("[mysql] Legacy slug migration skipped:", err);
    global.__techforbsLegacySlugsMigrated = false;
  }
}

function parseConnectionUrl(rawUrl: string): Partial<MysqlConfig> | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "mysql:" && parsed.protocol !== "mysql2:") return null;
    const sslParam = (parsed.searchParams.get("ssl") || "").toLowerCase();
    return {
      host: parsed.hostname || undefined,
      port: parsed.port ? Number.parseInt(parsed.port, 10) : 3306,
      database: parsed.pathname ? decodeURIComponent(parsed.pathname.replace(/^\/+/, "")) : undefined,
      user: parsed.username ? decodeURIComponent(parsed.username) : undefined,
      password: parsed.password ? decodeURIComponent(parsed.password) : undefined,
      ssl: sslParam === "true" || sslParam === "1" || sslParam === "required",
    };
  } catch {
    return null;
  }
}

export function getMysqlConfig(): MysqlConfig | null {
  const urlParsed = parseConnectionUrl(
    process.env.MYSQL_URL || process.env.DATABASE_URL || ""
  );

  const host = (process.env.MYSQL_HOST || urlParsed?.host || "").trim();
  const portRaw = (process.env.MYSQL_PORT || "").trim();
  const port = portRaw ? Number.parseInt(portRaw, 10) : urlParsed?.port || 3306;
  const database = (process.env.MYSQL_DATABASE || urlParsed?.database || "").trim();
  const user = (process.env.MYSQL_USER || urlParsed?.user || "").trim();
  const password = (process.env.MYSQL_PASSWORD ?? urlParsed?.password ?? "").trim();
  const sslEnv = (process.env.MYSQL_SSL || "").trim().toLowerCase();
  const ssl =
    sslEnv === "true" || sslEnv === "1" || (sslEnv !== "false" && Boolean(urlParsed?.ssl));

  if (!host || !database || !user || !password || !Number.isFinite(port) || port <= 0) {
    return null;
  }

  return { host, port, database, user, password, ssl };
}

export function isMysqlConfigured(): boolean {
  return getMysqlConfig() !== null;
}

export function getMysqlPool(): Pool {
  const cfg = getMysqlConfig();
  if (!cfg) {
    throw new MysqlConfigError(
      "MySQL database is not configured. Set MYSQL_HOST, MYSQL_PORT, MYSQL_DATABASE, MYSQL_USER, and MYSQL_PASSWORD.",
      503
    );
  }

  const key = `${cfg.host}:${cfg.port}/${cfg.database}@${cfg.user}:${cfg.ssl ? "ssl" : "plain"}`;
  if (!globalThis.__techforbsMysqlPool || globalThis.__techforbsMysqlPoolKey !== key) {
    if (globalThis.__techforbsMysqlPool) {
      void globalThis.__techforbsMysqlPool.end().catch(() => undefined);
      globalThis.__techforbsMysqlSchemaReady = undefined;
    }

    globalThis.__techforbsMysqlPool = mysql.createPool({
      host: cfg.host,
      port: cfg.port,
      database: cfg.database,
      user: cfg.user,
      password: cfg.password,
      waitForConnections: true,
      connectionLimit: 5,
      maxIdle: 2,
      idleTimeout: 30000,
      connectTimeout: 10000,
      enableKeepAlive: true,
      charset: "utf8mb4",
      ...(cfg.ssl ? { ssl: { rejectUnauthorized: false } } : {}),
    });
    globalThis.__techforbsMysqlPoolKey = key;
  }

  return globalThis.__techforbsMysqlPool;
}

function getPool(): Pool {
  return getMysqlPool();
}

export async function ensureMysqlSchema(pool: Pool = getPool()): Promise<void> {
  if (!globalThis.__techforbsMysqlSchemaReady) {
    globalThis.__techforbsMysqlSchemaReady = (async () => {
      for (const stmt of SCHEMA_STATEMENTS) {
        await pool.query(stmt);
      }
      // Idempotent column migration for existing portfolio_projects tables on Hostinger
      const [colRows] = await pool.query<CountRow[]>(
        `SELECT COUNT(*) AS total
         FROM INFORMATION_SCHEMA.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE()
           AND TABLE_NAME = 'portfolio_projects'
           AND COLUMN_NAME = 'is_published'`
      );
      if (Number(colRows[0]?.total ?? 0) === 0) {
        await pool.query(
          "ALTER TABLE portfolio_projects ADD COLUMN is_published TINYINT(1) NOT NULL DEFAULT 1 AFTER tags_json"
        );
      }
    })().catch((err) => {
      globalThis.__techforbsMysqlSchemaReady = undefined;
      throw err;
    });
  }

  await globalThis.__techforbsMysqlSchemaReady;
}

function parseTags(rawJson: string): string[] {
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter((t): t is string => typeof t === "string" && t.trim().length > 0);
    }
  } catch {
    // Fall back to default
  }
  return ["Web Development"];
}

function mapRowToItem(row: PortfolioRow): PortfolioShowcaseItem {
  const category: PortfolioShowcaseCategory = VALID_CATEGORIES.has(
    row.category as PortfolioShowcaseCategory
  )
    ? (row.category as PortfolioShowcaseCategory)
    : "ecommerce";

  const logoMode: "white-filter" | "original" =
    row.logo_mode === "original" ? "original" : "white-filter";

  const tags = parseTags(row.tags_json);

  return {
    id: row.id,
    brand: row.brand,
    title: row.title,
    description: row.description,
    image: row.image,
    bgColor: row.bg_color || "#13141f",
    logoSrc: row.logo_src,
    logoAlt: row.logo_alt || row.brand,
    logoMode,
    category,
    industry: row.industry,
    deliverable: row.deliverable,
    tags: tags.length > 0 ? tags : ["Web Development"],
    visible: row.is_published === undefined ? true : Number(row.is_published) !== 0,
  };
}

async function insertShowcaseItems(
  conn: Pool | PoolConnection,
  items: PortfolioShowcaseItem[]
): Promise<void> {
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    await conn.query(
      `INSERT INTO portfolio_projects (
        id, sort_order, brand, title, description, image, image_public_id,
        bg_color, logo_src, logo_public_id, logo_alt, logo_mode, category,
        industry, deliverable, tags_json, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?)`,
      [
        item.id,
        i,
        item.brand,
        item.title,
        item.description,
        item.image,
        item.bgColor || "#13141f",
        item.logoSrc,
        item.logoAlt || item.brand,
        item.logoMode === "original" ? "original" : "white-filter",
        item.category,
        item.industry,
        item.deliverable,
        JSON.stringify(item.tags),
        item.visible === false ? 0 : 1,
      ]
    );
  }
}

export async function readPortfolioFromMysql(): Promise<PortfolioShowcaseItem[] | null> {
  if (!isMysqlConfigured()) return null;

  const pool = getPool();
  await ensureMysqlSchema(pool);
  await migrateLegacyPortfolioSlugsInMysql(pool);

  const [countRows] = await pool.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM portfolio_projects"
  );
  const total = Number(countRows[0]?.total ?? 0);

  if (total === 0) {
    const seeded: PortfolioShowcaseItem[] = PORTFOLIO_SHOWCASE_DATA.map((item) => ({
      ...item,
      logoMode: "white-filter",
    }));
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const [recheck] = await conn.query<CountRow[]>(
        "SELECT COUNT(*) AS total FROM portfolio_projects"
      );
      if (Number(recheck[0]?.total ?? 0) === 0) {
        await insertShowcaseItems(conn, seeded);
      }
      await conn.commit();
    } catch (err) {
      await conn.rollback().catch(() => undefined);
      throw err;
    } finally {
      conn.release();
    }
  }

  const [rows] = await pool.query<PortfolioRow[]>(
    `SELECT id, sort_order, brand, title, description, image,
            bg_color, logo_src, logo_alt, logo_mode, category,
            industry, deliverable, tags_json, is_published
     FROM portfolio_projects
     ORDER BY sort_order ASC, created_at ASC`
  );

  return rows.map(mapRowToItem);
}

export async function writePortfolioToMysql(
  items: PortfolioShowcaseItem[]
): Promise<void> {
  const pool = getPool();
  await ensureMysqlSchema(pool);

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query("DELETE FROM portfolio_projects");
    if (items.length > 0) {
      await insertShowcaseItems(conn, items);
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback().catch(() => undefined);
    throw err;
  } finally {
    conn.release();
  }
}

async function seedDefaultCaseStudiesIfEmpty(pool: Pool): Promise<void> {
  const [countRows] = await pool.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM portfolio_case_studies"
  );
  if (Number(countRows[0]?.total ?? 0) > 0) return;

  const entries = Object.values(PORTFOLIO_CASE_STUDIES);
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [recheck] = await conn.query<CountRow[]>(
      "SELECT COUNT(*) AS total FROM portfolio_case_studies"
    );
    if (Number(recheck[0]?.total ?? 0) === 0) {
      for (const study of entries) {
        await conn.query(
          "INSERT INTO portfolio_case_studies (id, study_json) VALUES (?, ?)",
          [study.id, JSON.stringify(study)]
        );
      }
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback().catch(() => undefined);
    throw err;
  } finally {
    conn.release();
  }
}

export async function readAllCaseStudiesFromMysql(): Promise<Record<string, PortfolioCaseStudy> | null> {
  if (!isMysqlConfigured()) return null;
  const pool = getPool();
  await ensureMysqlSchema(pool);
  await migrateLegacyPortfolioSlugsInMysql(pool);
  await seedDefaultCaseStudiesIfEmpty(pool);

  const [rows] = await pool.query<CaseStudyRow[]>(
    "SELECT id, study_json FROM portfolio_case_studies"
  );
  const out: Record<string, PortfolioCaseStudy> = {};
  for (const row of rows) {
    try {
      out[row.id] = JSON.parse(row.study_json) as PortfolioCaseStudy;
    } catch {
      // Ignore malformed row
    }
  }
  return out;
}

export async function readCaseStudyFromMysql(id: string): Promise<PortfolioCaseStudy | null> {
  if (!isMysqlConfigured()) return null;
  const pool = getPool();
  await ensureMysqlSchema(pool);
  await migrateLegacyPortfolioSlugsInMysql(pool);
  await seedDefaultCaseStudiesIfEmpty(pool);

  const [rows] = await pool.query<CaseStudyRow[]>(
    "SELECT id, study_json FROM portfolio_case_studies WHERE id = ? LIMIT 1",
    [id]
  );
  const row = rows[0];
  if (!row) return null;
  try {
    return JSON.parse(row.study_json) as PortfolioCaseStudy;
  } catch {
    return null;
  }
}

export async function writeCaseStudyToMysql(study: PortfolioCaseStudy): Promise<void> {
  const pool = getPool();
  await ensureMysqlSchema(pool);
  await pool.query(
    `INSERT INTO portfolio_case_studies (id, study_json)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE study_json = VALUES(study_json)`,
    [study.id, JSON.stringify(study)]
  );
}

export async function deleteCaseStudyFromMysql(id: string): Promise<void> {
  if (!isMysqlConfigured()) return;
  const pool = getPool();
  await ensureMysqlSchema(pool);
  await pool.query("DELETE FROM portfolio_case_studies WHERE id = ?", [id]);
}

export async function resetCaseStudiesInMysql(studies: PortfolioCaseStudy[]): Promise<void> {
  const pool = getPool();
  await ensureMysqlSchema(pool);
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query("DELETE FROM portfolio_case_studies");
    for (const study of studies) {
      await conn.query(
        "INSERT INTO portfolio_case_studies (id, study_json) VALUES (?, ?)",
        [study.id, JSON.stringify(study)]
      );
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback().catch(() => undefined);
    throw err;
  } finally {
    conn.release();
  }
}

export async function saveMediaToMysql(
  filename: string,
  mimeType: string,
  bytes: Buffer
): Promise<void> {
  const pool = getPool();
  await ensureMysqlSchema(pool);
  await pool.query(
    `INSERT INTO portfolio_media (filename, mime_type, size_bytes, bytes)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       mime_type = VALUES(mime_type),
       size_bytes = VALUES(size_bytes),
       bytes = VALUES(bytes)`,
    [filename, mimeType, bytes.length, bytes]
  );
}

export async function readMediaFromMysql(
  filename: string
): Promise<{ mimeType: string; bytes: Buffer } | null> {
  if (!isMysqlConfigured()) return null;
  const pool = getPool();
  await ensureMysqlSchema(pool);

  const [rows] = await pool.query<MediaRow[]>(
    "SELECT filename, mime_type, bytes FROM portfolio_media WHERE filename = ? LIMIT 1",
    [filename]
  );
  const row = rows[0];
  if (!row) return null;
  return {
    mimeType: row.mime_type,
    bytes: Buffer.isBuffer(row.bytes) ? row.bytes : Buffer.from(row.bytes),
  };
}

export async function deleteMediaFromMysql(filename: string): Promise<void> {
  if (!isMysqlConfigured()) return;
  const pool = getPool();
  await ensureMysqlSchema(pool);
  await pool.query("DELETE FROM portfolio_media WHERE filename = ?", [filename]);
}

export async function recordContactSubmission(entry: {
  name: string;
  email: string;
  message: string;
  remoteIp?: string;
  deliveryStatus: "sent" | "failed";
  errorDetail?: string;
}): Promise<boolean> {
  if (!isMysqlConfigured()) return false;

  try {
    const pool = getPool();
    await ensureMysqlSchema(pool);
    await pool.query(
      `INSERT INTO contact_submissions (name, email, message, remote_ip, delivery_status, error_detail)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        entry.name.slice(0, 256),
        entry.email.slice(0, 256),
        entry.message.slice(0, 5000),
        entry.remoteIp ? entry.remoteIp.slice(0, 64) : null,
        entry.deliveryStatus,
        entry.errorDetail ? entry.errorDetail.slice(0, 255) : null,
      ]
    );
    return true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[mysql] Failed to record contact submission:", msg);
    return false;
  }
}

export async function readSiteCmsSectionsFromMysql(): Promise<Record<string, unknown> | null> {
  if (!isMysqlConfigured()) return null;
  const pool = getPool();
  await ensureMysqlSchema(pool);

  const [rows] = await pool.query<CmsSectionRow[]>(
    "SELECT section_key, payload_json FROM site_cms_sections"
  );
  const result: Record<string, unknown> = {};
  for (const row of rows) {
    try {
      result[row.section_key] = JSON.parse(row.payload_json) as unknown;
    } catch {
      // Ignore malformed row
    }
  }
  return result;
}

export async function writeSiteCmsSectionsToMysql(
  entries: Array<{ sectionKey: string; payload: unknown }>
): Promise<void> {
  if (entries.length === 0) return;
  const pool = getPool();
  await ensureMysqlSchema(pool);
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    for (const entry of entries) {
      await conn.query(
        `INSERT INTO site_cms_sections (section_key, payload_json)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE payload_json = VALUES(payload_json)`,
        [entry.sectionKey, JSON.stringify(entry.payload)]
      );
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback().catch(() => undefined);
    throw err;
  } finally {
    conn.release();
  }
}

export async function deleteSiteCmsSectionsFromMysql(sectionKey?: string): Promise<void> {
  if (!isMysqlConfigured()) return;
  const pool = getPool();
  await ensureMysqlSchema(pool);
  if (sectionKey) {
    await pool.query("DELETE FROM site_cms_sections WHERE section_key = ?", [sectionKey]);
  } else {
    await pool.query("DELETE FROM site_cms_sections");
  }
}

export async function readPortfolioPdfSettingFromMysql(): Promise<{
  slug: string;
  displayName: string;
  updatedAt: string;
} | null> {
  if (!isMysqlConfigured()) return null;
  const pool = getPool();
  await ensureMysqlSchema(pool);

  const [rows] = await pool.query<PortfolioPdfRow[]>(
    "SELECT setting_key, slug, display_name, updated_at FROM portfolio_pdf_settings WHERE setting_key = ? LIMIT 1",
    ["active_profile_pdf"]
  );
  const row = rows[0];
  if (!row || !row.slug) return null;
  const ts =
    row.updated_at instanceof Date
      ? row.updated_at.toISOString()
      : String(row.updated_at || new Date().toISOString());
  return {
    slug: row.slug,
    displayName: row.display_name || "TechForbs Company Profile",
    updatedAt: ts,
  };
}

export async function writePortfolioPdfSettingToMysql(input: {
  slug: string;
  displayName: string;
}): Promise<{ slug: string; displayName: string; updatedAt: string }> {
  const pool = getPool();
  await ensureMysqlSchema(pool);
  await pool.query(
    `INSERT INTO portfolio_pdf_settings (setting_key, slug, display_name)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       slug = VALUES(slug),
       display_name = VALUES(display_name),
       updated_at = CURRENT_TIMESTAMP`,
    ["active_profile_pdf", input.slug, input.displayName]
  );
  const saved = await readPortfolioPdfSettingFromMysql();
  return (
    saved ?? {
      slug: input.slug,
      displayName: input.displayName,
      updatedAt: new Date().toISOString(),
    }
  );
}

export async function verifyMysqlHealth(): Promise<{
  connected: boolean;
  portfolioCount: number;
  caseStudyCount: number;
  mediaCount: number;
  contactCount: number;
  cmsSectionCount: number;
}> {
  const portfolioItems = await readPortfolioFromMysql();
  const caseStudies = await readAllCaseStudiesFromMysql();
  const pool = getPool();
  const [mediaRows] = await pool.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM portfolio_media"
  );
  const [contactRows] = await pool.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM contact_submissions"
  );
  const [cmsRows] = await pool.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM site_cms_sections"
  );
  return {
    connected: true,
    portfolioCount: portfolioItems ? portfolioItems.length : 0,
    caseStudyCount: caseStudies ? Object.keys(caseStudies).length : 0,
    mediaCount: Number(mediaRows[0]?.total ?? 0),
    contactCount: Number(contactRows[0]?.total ?? 0),
    cmsSectionCount: Number(cmsRows[0]?.total ?? 0),
  };
}
