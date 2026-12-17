import { promises as fs } from "node:fs";
import path from "node:path";
import { unstable_cache } from "next/cache";
import {
  PORTFOLIO_SHOWCASE_DATA,
  resolveCanonicalPortfolioSlug,
  type PortfolioShowcaseCategory,
  type PortfolioShowcaseItem,
} from "@/data/siteData";
import {
  collectCmsAssetUrls,
  readSiteCmsConfig,
  resolveVerifiedAssetUrl,
} from "@/lib/cmsStore";
import {
  buildDefaultCaseStudyForCard,
  DEFAULT_DIRECTOR_AVATAR,
  PORTFOLIO_CASE_STUDIES,
  type PortfolioCaseMetric,
  type PortfolioCaseStudy,
} from "@/data/portfolioCaseStudies";
import {
  deleteCaseStudyFromMysql,
  deleteMediaFromMysql,
  isMysqlConfigured,
  readAllCaseStudiesFromMysql,
  readCaseStudyFromMysql,
  readMediaFromMysql,
  readPortfolioFromMysql,
  resetCaseStudiesInMysql,
  saveMediaToMysql,
  writeCaseStudyToMysql,
  writePortfolioToMysql,
} from "@/lib/mysql";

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

export function getPortfolioCaseStudiesJsonPath(): string {
  return path.join(getPortfolioDataDir(), "portfolio-case-studies.json");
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
  const visible = typeof input.visible === "boolean" ? input.visible : true;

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
      ? resolveCanonicalPortfolioSlug(sanitizeSlug(input.id))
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
      visible,
    },
  };
}

function cleanStringList(raw: unknown, fallback: string[], maxLen = 180, maxItems = 12): string[] {
  if (!Array.isArray(raw)) return fallback;
  const cleaned = raw
    .map((v) => (typeof v === "string" ? v.trim() : ""))
    .filter((v) => v.length > 0 && v.length <= maxLen)
    .slice(0, maxItems);
  return cleaned.length > 0 ? cleaned : fallback;
}

function cleanParagraphList(raw: unknown, fallback: string[], maxLen = 2000): string[] {
  if (!Array.isArray(raw)) return fallback;
  const cleaned = raw
    .map((v) => (typeof v === "string" ? v.trim() : ""))
    .filter((v) => v.length > 0 && v.length <= maxLen)
    .slice(0, 6);
  return cleaned.length > 0 ? cleaned : fallback;
}

function cleanMetrics(raw: unknown, fallback: PortfolioCaseMetric[]): PortfolioCaseMetric[] {
  if (!Array.isArray(raw)) return fallback;
  const cleaned = raw
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === "object"))
    .map((entry) => ({
      value: typeof entry.value === "string" ? entry.value.trim().slice(0, 32) : "",
      label: typeof entry.label === "string" ? entry.label.trim().slice(0, 200) : "",
    }))
    .filter((entry) => entry.value.length > 0 && entry.label.length > 0)
    .slice(0, 6);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function validateCaseStudyInput(
  raw: unknown,
  linkedCard: PortfolioShowcaseItem
): PortfolioCaseStudy {
  const defaults = buildDefaultCaseStudyForCard(linkedCard);
  if (!raw || typeof raw !== "object") {
    return defaults;
  }
  const input = raw as Record<string, unknown>;
  const str = (val: unknown, fb: string, maxLen = 400): string =>
    typeof val === "string" && val.trim() ? val.trim().slice(0, maxLen) : fb;
  const asset = (val: unknown, fb: string): string =>
    typeof val === "string" && isAllowedAssetUrl(val) ? val.trim() : fb;

  const chParas = cleanParagraphList(input.challengeParagraphs, defaults.challengeParagraphs);
  const challengeParagraphs: [string, string] = [
    chParas[0] || defaults.challengeParagraphs[0],
    chParas[1] || defaults.challengeParagraphs[1],
  ];

  const galleryRaw = Array.isArray(input.galleryImages) ? input.galleryImages : [];
  const galleryImages: [string, string] = [
    asset(galleryRaw[0], defaults.galleryImages[0]),
    asset(galleryRaw[1], defaults.galleryImages[1]),
  ];

  const websiteUrlRaw = typeof input.websiteUrl === "string" ? input.websiteUrl.trim() : "";
  const websiteUrl =
    websiteUrlRaw && isAllowedAssetUrl(websiteUrlRaw) ? websiteUrlRaw : defaults.websiteUrl;

  return {
    id: linkedCard.id,
    brand: linkedCard.brand,
    headline: str(input.headline, defaults.headline, 240),
    heroImage: asset(input.heroImage, defaults.heroImage),
    aboutHeading: str(input.aboutHeading, defaults.aboutHeading, 1200),
    websiteUrl,
    challengeHeading: str(input.challengeHeading, defaults.challengeHeading, 240),
    challengeParagraphs,
    country: str(input.country, defaults.country, 120),
    industry: linkedCard.industry,
    services: cleanStringList(input.services, defaults.services, 100, 10),
    challengeImage: asset(input.challengeImage, defaults.challengeImage),
    quoteText: str(input.quoteText, defaults.quoteText, 800),
    quoteAuthorName: str(input.quoteAuthorName, defaults.quoteAuthorName, 120),
    quoteAuthorRole: str(input.quoteAuthorRole, defaults.quoteAuthorRole, 140),
    quoteAuthorAvatar: asset(
      input.quoteAuthorAvatar,
      defaults.quoteAuthorAvatar || DEFAULT_DIRECTOR_AVATAR
    ),
    insightsHeading: str(input.insightsHeading, defaults.insightsHeading, 240),
    insightsParagraphs: cleanParagraphList(input.insightsParagraphs, defaults.insightsParagraphs),
    solutions: cleanStringList(input.solutions, defaults.solutions, 120, 10),
    techStack: cleanStringList(input.techStack, defaults.techStack, 64, 16),
    implementationHeading: str(
      input.implementationHeading,
      defaults.implementationHeading,
      240
    ),
    implementationParagraphs: cleanParagraphList(
      input.implementationParagraphs,
      defaults.implementationParagraphs
    ),
    implementationImage: asset(input.implementationImage, defaults.implementationImage),
    outcomeHeading: str(input.outcomeHeading, defaults.outcomeHeading, 240),
    outcomeParagraphs: cleanParagraphList(input.outcomeParagraphs, defaults.outcomeParagraphs),
    metrics: cleanMetrics(input.metrics, defaults.metrics),
    lastWordsHeading: str(input.lastWordsHeading, defaults.lastWordsHeading, 240),
    lastWordsIntro: str(input.lastWordsIntro, defaults.lastWordsIntro, 400),
    lastWordsChecklist: cleanStringList(
      input.lastWordsChecklist,
      defaults.lastWordsChecklist,
      140,
      12
    ),
    lastWordsClosing: cleanParagraphList(input.lastWordsClosing, defaults.lastWordsClosing),
    galleryImages,
    bgColor: linkedCard.bgColor,
    tags: linkedCard.tags,
  };
}

export type PortfolioStoreSource = "mysql" | "file" | "default";

function normalizePortfolioList(raw: unknown): PortfolioShowcaseItem[] | null {
  if (!Array.isArray(raw)) return null;
  const normalized: PortfolioShowcaseItem[] = [];
  for (const entry of raw) {
    const res = validatePortfolioItemInput(entry);
    if (res.ok) normalized.push(res.item);
  }
  return normalized.length > 0 || raw.length === 0 ? normalized : null;
}

const DEFAULT_SHOWCASE_BY_ID = new Map(
  PORTFOLIO_SHOWCASE_DATA.map((item) => [item.id, item])
);

function sanitizeShowcaseAssets(items: PortfolioShowcaseItem[]): PortfolioShowcaseItem[] {
  return items.map((item) => {
    const def = DEFAULT_SHOWCASE_BY_ID.get(item.id);
    const defaultImg = def?.image || "/images/portfolio/techforbs-home-hero.jpg";
    const defaultLogo = def?.logoSrc || "/images/brand/techforbs-logo-white.webp";
    return {
      ...item,
      image: resolveVerifiedAssetUrl(item.image, defaultImg),
      logoSrc: resolveVerifiedAssetUrl(item.logoSrc, defaultLogo),
    };
  });
}

function sanitizeCaseStudyAssets(study: PortfolioCaseStudy): PortfolioCaseStudy {
  const def = PORTFOLIO_CASE_STUDIES[study.id];
  const fallbackHero = def?.heroImage || "/images/portfolio/techforbs-home-hero.jpg";
  const fallbackChallenge = def?.challengeImage || fallbackHero;
  const fallbackImpl = def?.implementationImage || fallbackHero;
  const cleanRole =
    typeof study.quoteAuthorRole === "string"
      ? study.quoteAuthorRole.replace(/,\s*TechForbs$/i, "").trim()
      : "Founder & Director";
  const rawWebsiteUrl = typeof study.websiteUrl === "string" ? study.websiteUrl.trim() : "";
  // Adëeva Nutritionals migrated/combined into Bodhi Health; keep legacy URL records clean.
  const websiteUrl = /^https?:\/\/(www\.)?adeeva\.com(\/.*)?$/i.test(rawWebsiteUrl)
    ? "https://bodhihealth.com"
    : rawWebsiteUrl;
  return {
    ...study,
    websiteUrl,
    heroImage: resolveVerifiedAssetUrl(study.heroImage, fallbackHero),
    challengeImage: resolveVerifiedAssetUrl(study.challengeImage, fallbackChallenge),
    implementationImage: resolveVerifiedAssetUrl(study.implementationImage, fallbackImpl),
    quoteAuthorRole: cleanRole || "Founder & Director",
    quoteAuthorAvatar: resolveVerifiedAssetUrl(
      study.quoteAuthorAvatar,
      DEFAULT_DIRECTOR_AVATAR
    ),
    galleryImages: [
      resolveVerifiedAssetUrl(
        study.galleryImages[0],
        def?.galleryImages[0] || fallbackHero
      ),
      resolveVerifiedAssetUrl(
        study.galleryImages[1],
        def?.galleryImages[1] || fallbackHero
      ),
    ],
  };
}

export async function readPortfolioShowcase(): Promise<{
  items: PortfolioShowcaseItem[];
  source: PortfolioStoreSource;
}> {
  if (isMysqlConfigured()) {
    try {
      const mysqlItems = await readPortfolioFromMysql();
      if (mysqlItems) {
        return { items: sanitizeShowcaseAssets(mysqlItems), source: "mysql" };
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[portfolioStore] MySQL read failed, falling back:", msg);
    }
  }

  const jsonPath = getPortfolioJsonPath();
  try {
    const raw = await fs.readFile(jsonPath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    const fileItems = normalizePortfolioList(parsed);
    if (fileItems) {
      return { items: sanitizeShowcaseAssets(fileItems), source: "file" };
    }
  } catch {
    // Missing or unreadable file falls back cleanly to default seeded 10 brands
  }

  return {
    items: PORTFOLIO_SHOWCASE_DATA.map((item) => ({
      ...item,
      logoMode: "white-filter",
      visible: true,
    })),
    source: "default",
  };
}

export const getCachedPortfolioShowcase = unstable_cache(
  async () => readPortfolioShowcase(),
  ["portfolio-showcase-v1"],
  {
    tags: ["portfolio", "site-cms"],
    revalidate: 60,
  }
);

export async function writePortfolioShowcase(
  items: PortfolioShowcaseItem[]
): Promise<PortfolioStoreSource> {
  if (isMysqlConfigured()) {
    await writePortfolioToMysql(items);
  }

  const dataDir = getPortfolioDataDir();
  const jsonPath = getPortfolioJsonPath();
  const tmpPath = `${jsonPath}.tmp-${process.pid}-${Date.now()}`;

  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(tmpPath, JSON.stringify(items, null, 2) + "\n", "utf8");
    await fs.rename(tmpPath, jsonPath);
  } catch (error) {
    if (!isMysqlConfigured()) {
      throw error;
    }
  }

  return isMysqlConfigured() ? "mysql" : "file";
}

async function readLocalCaseStudiesFile(): Promise<Record<string, PortfolioCaseStudy>> {
  try {
    const raw = await fs.readFile(getPortfolioCaseStudiesJsonPath(), "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, PortfolioCaseStudy>;
    }
  } catch {
    // Ignore missing local file
  }
  return { ...PORTFOLIO_CASE_STUDIES };
}

async function writeLocalCaseStudiesFile(
  map: Record<string, PortfolioCaseStudy>
): Promise<void> {
  const dataDir = getPortfolioDataDir();
  const jsonPath = getPortfolioCaseStudiesJsonPath();
  const tmpPath = `${jsonPath}.tmp-${process.pid}-${Date.now()}`;
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(tmpPath, JSON.stringify(map, null, 2) + "\n", "utf8");
  await fs.rename(tmpPath, jsonPath);
}

export async function readAllPortfolioCaseStudies(
  items?: PortfolioShowcaseItem[]
): Promise<Record<string, PortfolioCaseStudy>> {
  let storedMap: Record<string, PortfolioCaseStudy> = {};

  if (isMysqlConfigured()) {
    try {
      const fromMysql = await readAllCaseStudiesFromMysql();
      if (fromMysql) storedMap = fromMysql;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[portfolioStore] MySQL case study read failed, falling back:", msg);
      storedMap = await readLocalCaseStudiesFile();
    }
  } else {
    storedMap = await readLocalCaseStudiesFile();
  }

  if (!items) return storedMap;

  const filled: Record<string, PortfolioCaseStudy> = {};
  for (const [rawId, st] of Object.entries(storedMap)) {
    const id = resolveCanonicalPortfolioSlug(rawId);
    filled[id] = sanitizeCaseStudyAssets({ ...st, id });
  }
  for (const card of items) {
    filled[card.id] = sanitizeCaseStudyAssets(validateCaseStudyInput(storedMap[card.id], card));
  }
  return filled;
}

export async function readPortfolioCaseStudyById(
  id: string
): Promise<PortfolioCaseStudy | null> {
  if (isMysqlConfigured()) {
    try {
      const study = await readCaseStudyFromMysql(id);
      return study ? sanitizeCaseStudyAssets(study) : null;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[portfolioStore] MySQL single case study read failed:", msg);
    }
  }
  const localMap = await readLocalCaseStudiesFile();
  return localMap[id] ? sanitizeCaseStudyAssets(localMap[id]) : null;
}

export async function writePortfolioCaseStudy(
  study: PortfolioCaseStudy
): Promise<void> {
  if (isMysqlConfigured()) {
    await writeCaseStudyToMysql(study);
  }

  try {
    const localMap = await readLocalCaseStudiesFile();
    localMap[study.id] = study;
    await writeLocalCaseStudiesFile(localMap);
  } catch (err) {
    if (!isMysqlConfigured()) throw err;
  }
}

export async function deletePortfolioCaseStudy(id: string): Promise<void> {
  if (isMysqlConfigured()) {
    await deleteCaseStudyFromMysql(id);
  }

  try {
    const localMap = await readLocalCaseStudiesFile();
    if (id in localMap) {
      delete localMap[id];
      await writeLocalCaseStudiesFile(localMap);
    }
  } catch (err) {
    if (!isMysqlConfigured()) throw err;
  }
}

export async function resetAllPortfolioCaseStudies(): Promise<
  Record<string, PortfolioCaseStudy>
> {
  const defaults = Object.values(PORTFOLIO_CASE_STUDIES);
  if (isMysqlConfigured()) {
    await resetCaseStudiesInMysql(defaults);
  }

  try {
    await writeLocalCaseStudiesFile({ ...PORTFOLIO_CASE_STUDIES });
  } catch (err) {
    if (!isMysqlConfigured()) throw err;
  }

  return { ...PORTFOLIO_CASE_STUDIES };
}

export async function saveUploadedMedia(
  filename: string,
  mimeType: string,
  buf: Buffer
): Promise<"mysql" | "file"> {
  if (isMysqlConfigured()) {
    await saveMediaToMysql(filename, mimeType, buf);
    return "mysql";
  }

  const uploadsDir = getPortfolioUploadsDir();
  await fs.mkdir(uploadsDir, { recursive: true });
  await fs.writeFile(path.join(uploadsDir, filename), buf);
  return "file";
}

export async function readUploadedMedia(
  filename: string
): Promise<{ mimeType?: string; bytes: Buffer } | null> {
  if (isMysqlConfigured()) {
    try {
      const row = await readMediaFromMysql(filename);
      if (row) return row;
    } catch {
      // Fallback to disk below if present
    }
  }

  try {
    const bytes = await fs.readFile(path.join(getPortfolioUploadsDir(), filename));
    return { bytes };
  } catch {
    return null;
  }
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

export function collectCaseStudyAssetUrls(study?: PortfolioCaseStudy | null): string[] {
  if (!study) return [];
  return [
    study.heroImage,
    study.challengeImage,
    study.implementationImage,
    study.quoteAuthorAvatar,
    study.galleryImages[0],
    study.galleryImages[1],
  ].filter((u): u is string => typeof u === "string" && u.length > 0);
}

export async function removeOrphanedUploadIfUnused(
  candidateUrls: string[],
  remainingItems: PortfolioShowcaseItem[],
  remainingCaseStudies: Record<string, PortfolioCaseStudy> = {}
): Promise<void> {
  const stillUsed = new Set<string>();
  for (const item of remainingItems) {
    stillUsed.add(item.image);
    stillUsed.add(item.logoSrc);
  }
  for (const study of Object.values(remainingCaseStudies)) {
    for (const url of collectCaseStudyAssetUrls(study)) {
      stillUsed.add(url);
    }
  }
  try {
    const { config: cms } = await readSiteCmsConfig();
    for (const url of collectCmsAssetUrls(cms)) {
      stillUsed.add(url);
    }
  } catch {
    // Ignore CMS lookup failure during asset cleanup
  }

  const uploadsDir = getPortfolioUploadsDir();
  for (const url of candidateUrls) {
    if (stillUsed.has(url)) continue;
    const filename = extractUploadedFilename(url);
    if (!filename) continue;
    if (isMysqlConfigured()) {
      await deleteMediaFromMysql(filename).catch(() => undefined);
    }
    try {
      await fs.unlink(path.join(uploadsDir, filename));
    } catch {
      // Ignore if file already missing on disk
    }
  }
}
