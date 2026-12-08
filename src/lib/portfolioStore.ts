import { promises as fs } from "node:fs";
import path from "node:path";
import {
  destroyCloudinaryAsset,
  isCloudinaryConfigured,
  readJsonStoreFromCloudinary,
  uploadJsonStoreToCloudinary,
} from "@/lib/cloudinary";
import {
  PORTFOLIO_SHOWCASE_DATA,
  type PortfolioShowcaseCategory,
  type PortfolioShowcaseItem,
} from "@/data/siteData";

const VALID_CATEGORIES = new Set<PortfolioShowcaseCategory>([
  "ecommerce",
  "healthcare",
  "enterprise",
  "experience",
]);

export function getPortfolioDataDir(): string {
  return process.env.PORTFOLIO_DATA_DIR
    ? path.resolve(process.env.PORTFOLIO_DATA_DIR)
    : path.join(process.cwd(), "data");
}

export function getPortfolioJsonPath(): string {
  return path.join(getPortfolioDataDir(), "portfolio-projects.json");
}

export function getPortfolioUploadsDir(): string {
  return path.join(getPortfolioDataDir(), "portfolio-uploads");
}

export function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function isAllowedAssetUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validatePortfolioItemInput(
  raw: unknown,
  existingIds?: Set<string>
): { ok: true; item: PortfolioShowcaseItem } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid project payload." };
  }

  const input = raw as Record<string, unknown>;
  const brand = typeof input.brand === "string" ? input.brand.trim() : "";
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const image = typeof input.image === "string" ? input.image.trim() : "";
  const logoSrc = typeof input.logoSrc === "string" ? input.logoSrc.trim() : "";
  const logoAlt =
    typeof input.logoAlt === "string" && input.logoAlt.trim()
      ? input.logoAlt.trim()
      : brand;
  const industry = typeof input.industry === "string" ? input.industry.trim() : "";
  const deliverable =
    typeof input.deliverable === "string" ? input.deliverable.trim() : "";
  const bgColorRaw = typeof input.bgColor === "string" ? input.bgColor.trim() : "#13141f";
  const categoryRaw =
    typeof input.category === "string" ? input.category.trim() : "ecommerce";
  const logoModeRaw = input.logoMode === "original" ? "original" : "white-filter";
  const sanitizePublicId = (val: unknown): string | undefined => {
    if (typeof val !== "string") return undefined;
    const trimmed = val.trim();
    if (!trimmed || trimmed.length > 240) return undefined;
    return /^[a-zA-Z0-9._/-]+$/.test(trimmed) ? trimmed : undefined;
  };
  const imagePublicId = sanitizePublicId(input.imagePublicId);
  const logoPublicId = sanitizePublicId(input.logoPublicId);

  if (!brand || brand.length > 120) {
    return { ok: false, error: "Brand name is required (max 120 characters)." };
  }
  if (!title || title.length > 180) {
    return { ok: false, error: "Card headline title is required (max 180 characters)." };
  }
  if (!description || description.length > 600) {
    return { ok: false, error: "Description text is required (max 600 characters)." };
  }
  if (!industry || industry.length > 100) {
    return { ok: false, error: "Industry caption is required." };
  }
  if (!deliverable || deliverable.length > 120) {
    return { ok: false, error: "Deliverable highlight caption is required." };
  }
  if (!isAllowedAssetUrl(image)) {
    return { ok: false, error: "Please upload or provide a valid showcase card image." };
  }
  if (!isAllowedAssetUrl(logoSrc)) {
    return { ok: false, error: "Please upload or provide a valid brand logo image." };
  }

  const category: PortfolioShowcaseCategory = VALID_CATEGORIES.has(
    categoryRaw as PortfolioShowcaseCategory
  )
    ? (categoryRaw as PortfolioShowcaseCategory)
    : "ecommerce";

  const bgColor = /^#[0-9a-fA-F]{3,8}$/.test(bgColorRaw) ? bgColorRaw : "#13141f";

  const tagsRaw = Array.isArray(input.tags) ? input.tags : [];
  const tags = Array.from(
    new Set(
      tagsRaw
        .map((t) => (typeof t === "string" ? t.trim() : ""))
        .filter((t) => t.length > 0 && t.length <= 48)
    )
  ).slice(0, 12);

  if (tags.length === 0) {
    return { ok: false, error: "Please add at least one capsule tag." };
  }

  let id =
    typeof input.id === "string" && sanitizeSlug(input.id)
      ? sanitizeSlug(input.id)
      : sanitizeSlug(brand) || `project-${Date.now()}`;

  if (existingIds && existingIds.has(id)) {
    let suffix = 2;
    while (existingIds.has(`${id}-${suffix}`)) {
      suffix += 1;
    }
    id = `${id}-${suffix}`;
  }

  return {
    ok: true,
    item: {
      id,
      brand,
      title,
      description,
      image,
      bgColor,
      tags,
      industry,
      logoSrc,
      logoAlt,
      category,
      deliverable,
      logoMode: logoModeRaw,
      ...(imagePublicId ? { imagePublicId } : {}),
      ...(logoPublicId ? { logoPublicId } : {}),
    },
  };
}

export type PortfolioStoreSource = "cloudinary" | "file" | "default";

function normalizePortfolioList(raw: unknown): PortfolioShowcaseItem[] | null {
  if (!Array.isArray(raw)) return null;
  const normalized: PortfolioShowcaseItem[] = [];
  for (const entry of raw) {
    const res = validatePortfolioItemInput(entry);
    if (res.ok) normalized.push(res.item);
  }
  return normalized.length > 0 || raw.length === 0 ? normalized : null;
}

export async function readPortfolioShowcase(
  options: { fresh?: boolean } = {}
): Promise<{
  items: PortfolioShowcaseItem[];
  source: PortfolioStoreSource;
}> {
  if (isCloudinaryConfigured()) {
    const remoteRaw = await readJsonStoreFromCloudinary({ fresh: options.fresh });
    const remoteItems = normalizePortfolioList(remoteRaw);
    if (remoteItems) {
      return { items: remoteItems, source: "cloudinary" };
    }
  }

  const jsonPath = getPortfolioJsonPath();
  try {
    const raw = await fs.readFile(jsonPath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    const fileItems = normalizePortfolioList(parsed);
    if (fileItems) {
      return { items: fileItems, source: "file" };
    }
  } catch {
    // Missing or unreadable file falls back cleanly to default seeded 10 brands
  }

  return {
    items: PORTFOLIO_SHOWCASE_DATA.map((item) => ({ ...item, logoMode: "white-filter" })),
    source: "default",
  };
}

export async function writePortfolioShowcase(
  items: PortfolioShowcaseItem[]
): Promise<PortfolioStoreSource> {
  const cloudinaryActive = isCloudinaryConfigured();
  let cloudinarySaved = false;

  if (cloudinaryActive) {
    await uploadJsonStoreToCloudinary(items);
    cloudinarySaved = true;
  }

  const dataDir = getPortfolioDataDir();
  const jsonPath = getPortfolioJsonPath();
  const tmpPath = `${jsonPath}.tmp-${process.pid}-${Date.now()}`;

  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(tmpPath, JSON.stringify(items, null, 2) + "\n", "utf8");
    await fs.rename(tmpPath, jsonPath);
  } catch (error) {
    if (!cloudinarySaved) {
      throw error;
    }
    // On read-only serverless runtimes (such as Vercel), Cloudinary raw storage already persisted the update.
  }

  return cloudinarySaved ? "cloudinary" : "file";
}

const UPLOAD_MEDIA_PREFIX = "/api/portfolio/media/";

export function extractUploadedFilename(url: string): string | null {
  if (!url.startsWith(UPLOAD_MEDIA_PREFIX)) return null;
  const name = url.slice(UPLOAD_MEDIA_PREFIX.length);
  if (!/^[a-z0-9][a-z0-9._-]*\.(?:png|jpe?g|webp|svg|avif)$/i.test(name)) {
    return null;
  }
  return name;
}

export async function removeOrphanedUploadIfUnused(
  candidateUrls: string[],
  remainingItems: PortfolioShowcaseItem[],
  candidatePublicIds: Array<string | undefined> = []
): Promise<void> {
  const stillUsed = new Set<string>();
  const stillUsedPublicIds = new Set<string>();
  for (const item of remainingItems) {
    stillUsed.add(item.image);
    stillUsed.add(item.logoSrc);
    if (item.imagePublicId) stillUsedPublicIds.add(item.imagePublicId);
    if (item.logoPublicId) stillUsedPublicIds.add(item.logoPublicId);
  }

  const uploadsDir = getPortfolioUploadsDir();
  for (const url of candidateUrls) {
    if (stillUsed.has(url)) continue;
    const filename = extractUploadedFilename(url);
    if (!filename) continue;
    try {
      await fs.unlink(path.join(uploadsDir, filename));
    } catch {
      // Ignore if file already missing
    }
  }

  for (const publicId of candidatePublicIds) {
    if (!publicId || stillUsedPublicIds.has(publicId)) continue;
    await destroyCloudinaryAsset(publicId);
  }
}
