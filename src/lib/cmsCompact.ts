import {
  getDefaultSiteCmsConfig,
  type SiteCmsConfig,
} from "@/data/siteCmsDefaults";
import {
  PORTFOLIO_SHOWCASE_DATA,
  type PortfolioShowcaseItem,
} from "@/data/siteData";

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

/**
 * Strips fields matching defaults before SSR serialization so default copy
 * is not duplicated inside inline RSC HTML scripts.
 */
export function stripDefaults<T>(current: T, defaults: T): Partial<T> | null {
  if (Object.is(current, defaults)) return null;

  if (Array.isArray(current)) {
    if (Array.isArray(defaults) && JSON.stringify(current) === JSON.stringify(defaults)) {
      return null;
    }
    return current as unknown as Partial<T>;
  }

  if (isPlainObject(current) && isPlainObject(defaults)) {
    const delta: Record<string, unknown> = {};
    let hasDiff = false;
    for (const key of Object.keys(current)) {
      const sub = stripDefaults(current[key], defaults[key]);
      if (sub !== null && sub !== undefined) {
        delta[key] = sub;
        hasDiff = true;
      }
    }
    return hasDiff ? (delta as Partial<T>) : null;
  }

  return current as Partial<T>;
}

function mergeDelta<T>(defaults: T, delta: unknown): T {
  if (delta === null || delta === undefined) return defaults;
  if (Array.isArray(delta)) return delta as unknown as T;
  if (isPlainObject(defaults) && isPlainObject(delta)) {
    const out: Record<string, unknown> = { ...defaults };
    for (const key of Object.keys(delta)) {
      out[key] = mergeDelta(defaults[key], delta[key]);
    }
    return out as T;
  }
  return delta as T;
}

export function compactSiteCmsForSsr(config: SiteCmsConfig): Partial<SiteCmsConfig> | null {
  return stripDefaults(config, getDefaultSiteCmsConfig());
}

export function expandSiteCmsFromSsr(
  compactOrFull: Partial<SiteCmsConfig> | SiteCmsConfig | null | undefined
): SiteCmsConfig {
  const defaults = getDefaultSiteCmsConfig();
  if (!compactOrFull) return defaults;
  return mergeDelta(defaults, compactOrFull);
}

export function compactPortfolioForSsr(
  items: PortfolioShowcaseItem[]
): PortfolioShowcaseItem[] | null {
  if (JSON.stringify(items) === JSON.stringify(PORTFOLIO_SHOWCASE_DATA)) {
    return null;
  }
  return items;
}

export function expandPortfolioFromSsr(
  compactOrFull: PortfolioShowcaseItem[] | null | undefined
): PortfolioShowcaseItem[] {
  return compactOrFull ?? PORTFOLIO_SHOWCASE_DATA;
}
