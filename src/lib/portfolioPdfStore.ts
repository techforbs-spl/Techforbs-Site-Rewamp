import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import {
  isMysqlConfigured,
  readPortfolioPdfSettingFromMysql,
  writePortfolioPdfSettingToMysql,
} from "@/lib/mysql";

export interface PortfolioPdfConfig {
  slug: string;
  displayName: string;
  updatedAt: string;
  fileSizeBytes: number;
  source: "mysql" | "file" | "default";
}

export const DEFAULT_PORTFOLIO_PDF_SLUG = "techforbs-company-profile-2026";
export const DEFAULT_PORTFOLIO_PDF_TITLE = "TechForbs Company Profile";
export const PDF_CHUNK_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB keeps every response safely below Vercel 4.5 MB cap

const DATA_CONFIG_PATH = path.join(process.cwd(), "data", "portfolio-pdf-config.json");
const PRIVATE_PDF_DIR = path.join(process.cwd(), "private-assets");
const PRIVATE_PDF_PATH = path.join(
  PRIVATE_PDF_DIR,
  "TECHFORBS_Company_Profile.pdf"
);

const RESERVED_TOP_SLUGS = new Set([
  "about",
  "admin",
  "api",
  "blog",
  "blog-admin",
  "portfolio",
  "profile",
  "privacy",
  "terms",
  "services",
  "technologies",
  "sitemap",
  "sitemap.xml",
  "robots",
  "robots.txt",
  "llms.txt",
  "llm.txt",
  "favicon.ico",
  "favicon.png",
  "images",
  "fonts",
  "out",
]);

export function resolvePrivatePortfolioPdfPath(): string | null {
  if (fs.existsSync(/*turbopackIgnore: true*/ PRIVATE_PDF_PATH)) {
    return PRIVATE_PDF_PATH;
  }
  try {
    const entries = fs.readdirSync(/*turbopackIgnore: true*/ PRIVATE_PDF_DIR);
    const pdfs = entries
      .filter((name) => name.toLowerCase().endsWith(".pdf"))
      .map((name) => {
        const full = path.join(PRIVATE_PDF_DIR, name);
        const stat = fs.statSync(/*turbopackIgnore: true*/ full);
        return { full, mtimeMs: stat.mtimeMs };
      })
      .sort((a, b) => b.mtimeMs - a.mtimeMs);
    return pdfs[0]?.full ?? null;
  } catch {
    return null;
  }
}

export function getPrivatePortfolioPdfSizeBytes(): number {
  const pdfPath = resolvePrivatePortfolioPdfPath();
  if (!pdfPath) return 0;
  try {
    return fs.statSync(/*turbopackIgnore: true*/ pdfPath).size;
  } catch {
    return 0;
  }
}

export function validatePortfolioPdfSlug(rawSlug: unknown):
  | { ok: true; slug: string }
  | { ok: false; error: string } {
  if (typeof rawSlug !== "string") {
    return { ok: false, error: "Portfolio PDF slug must be text." };
  }

  const normalized = rawSlug
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.pdf$/i, "");

  if (normalized.length < 4 || normalized.length > 80) {
    return {
      ok: false,
      error: "Slug must be between 4 and 80 characters long.",
    };
  }

  if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(normalized)) {
    return {
      ok: false,
      error:
        "Use only lowercase letters (a-z), numbers (0-9), and hyphens (-), starting and ending with a letter or number.",
    };
  }

  if (normalized.includes("--")) {
    return { ok: false, error: "Avoid consecutive hyphens (--) in the slug." };
  }

  if (RESERVED_TOP_SLUGS.has(normalized) || normalized.startsWith("hire-") || normalized.startsWith("_next")) {
    return {
      ok: false,
      error: "That slug is reserved by an existing public route. Choose another private slug.",
    };
  }

  return { ok: true, slug: normalized };
}

export function generateRandomPortfolioPdfSlug(): string {
  const token = crypto.randomBytes(4).toString("hex");
  const yr = new Date().getFullYear();
  return `tf-profile-${yr}-${token}`;
}

async function readFromLocalFile(): Promise<{
  slug: string;
  displayName: string;
  updatedAt: string;
} | null> {
  try {
    const raw = await fsp.readFile(DATA_CONFIG_PATH, "utf8");
    const parsed = JSON.parse(raw) as {
      slug?: string;
      displayName?: string;
      updatedAt?: string;
    };
    const check = validatePortfolioPdfSlug(parsed.slug);
    if (!check.ok) return null;
    return {
      slug: check.slug,
      displayName: (parsed.displayName || DEFAULT_PORTFOLIO_PDF_TITLE).trim().slice(0, 120),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

async function writeToLocalFile(input: {
  slug: string;
  displayName: string;
  updatedAt: string;
}): Promise<void> {
  await fsp.mkdir(path.dirname(DATA_CONFIG_PATH), { recursive: true });
  await fsp.writeFile(DATA_CONFIG_PATH, JSON.stringify(input, null, 2), "utf8");
}

export async function readActivePortfolioPdfConfig(): Promise<PortfolioPdfConfig> {
  const fileSizeBytes = getPrivatePortfolioPdfSizeBytes();

  if (isMysqlConfigured()) {
    try {
      const mysqlVal = await readPortfolioPdfSettingFromMysql();
      if (mysqlVal) {
        const check = validatePortfolioPdfSlug(mysqlVal.slug);
        if (check.ok) {
          return {
            slug: check.slug,
            displayName: mysqlVal.displayName || DEFAULT_PORTFOLIO_PDF_TITLE,
            updatedAt: mysqlVal.updatedAt,
            fileSizeBytes,
            source: "mysql",
          };
        }
      }
      // First-time seed into MySQL cleanly if configured but empty
      const seeded = await writePortfolioPdfSettingToMysql({
        slug: DEFAULT_PORTFOLIO_PDF_SLUG,
        displayName: DEFAULT_PORTFOLIO_PDF_TITLE,
      });
      return {
        slug: seeded.slug,
        displayName: seeded.displayName,
        updatedAt: seeded.updatedAt,
        fileSizeBytes,
        source: "mysql",
      };
    } catch {
      // Fallback safely if local network blocks MySQL
    }
  }

  const localVal = await readFromLocalFile();
  if (localVal) {
    return {
      ...localVal,
      fileSizeBytes,
      source: "file",
    };
  }

  return {
    slug: DEFAULT_PORTFOLIO_PDF_SLUG,
    displayName: DEFAULT_PORTFOLIO_PDF_TITLE,
    updatedAt: new Date().toISOString(),
    fileSizeBytes,
    source: "default",
  };
}

export async function writeActivePortfolioPdfConfig(input: {
  slug: unknown;
  displayName?: unknown;
}): Promise<PortfolioPdfConfig> {
  const slugCheck = validatePortfolioPdfSlug(input.slug);
  if (!slugCheck.ok) {
    throw new Error(slugCheck.error);
  }

  const displayName =
    typeof input.displayName === "string" && input.displayName.trim()
      ? input.displayName.trim().slice(0, 120)
      : DEFAULT_PORTFOLIO_PDF_TITLE;

  const fileSizeBytes = getPrivatePortfolioPdfSizeBytes();

  if (isMysqlConfigured()) {
    const saved = await writePortfolioPdfSettingToMysql({
      slug: slugCheck.slug,
      displayName,
    });
    await writeToLocalFile(saved).catch(() => undefined);
    return {
      slug: saved.slug,
      displayName: saved.displayName,
      updatedAt: saved.updatedAt,
      fileSizeBytes,
      source: "mysql",
    };
  }

  const payload = {
    slug: slugCheck.slug,
    displayName,
    updatedAt: new Date().toISOString(),
  };
  await writeToLocalFile(payload);
  return {
    ...payload,
    fileSizeBytes,
    source: "file",
  };
}

export async function readPrivatePortfolioPdfChunk(partIndex: number): Promise<{
  bytes: Buffer;
  totalSize: number;
  totalChunks: number;
} | null> {
  const pdfPath = resolvePrivatePortfolioPdfPath();
  if (!pdfPath || !fs.existsSync(/*turbopackIgnore: true*/ pdfPath)) return null;

  const stat = await fsp.stat(/*turbopackIgnore: true*/ pdfPath);
  const totalSize = stat.size;
  const totalChunks = Math.max(1, Math.ceil(totalSize / PDF_CHUNK_SIZE_BYTES));

  if (!Number.isInteger(partIndex) || partIndex < 0 || partIndex >= totalChunks) {
    return null;
  }

  const startOffset = partIndex * PDF_CHUNK_SIZE_BYTES;
  const length = Math.min(PDF_CHUNK_SIZE_BYTES, totalSize - startOffset);
  const buf = Buffer.allocUnsafe(length);

  const fh = await fsp.open(/*turbopackIgnore: true*/ pdfPath, "r");
  try {
    let totalRead = 0;
    while (totalRead < length) {
      const { bytesRead } = await fh.read(buf, totalRead, length - totalRead, startOffset + totalRead);
      if (bytesRead === 0) break;
      totalRead += bytesRead;
    }
    return {
      bytes: totalRead === length ? buf : buf.subarray(0, totalRead),
      totalSize,
      totalChunks,
    };
  } finally {
    await fh.close();
  }
}
