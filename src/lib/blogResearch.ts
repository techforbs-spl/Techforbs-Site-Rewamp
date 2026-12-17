import type { BlogResearchSource } from "@/data/blogPosts";
import { getCategoryConfig } from "@/data/blogTemplates";

export interface RawCandidateArticle {
  title: string;
  url: string;
  publisher: string;
  publishedAt?: string;
  snippet: string;
  score: number;
  tags: string[];
}

export interface ResearchedTopicBrief {
  sources: BlogResearchSource[];
  extractedThemes: string[];
  ecosystemSignals: string[];
  observedMetrics: string[];
  distilledFacts: string[];
  sourceNGrams: Set<string>;
}

const STOP_WORDS = new Set([
  "about", "after", "again", "against", "almost", "already", "also", "although",
  "always", "among", "another", "around", "because", "before", "being", "below",
  "between", "beyond", "build", "building", "cannot", "could", "doing", "during",
  "either", "every", "first", "found", "going", "great", "however", "having",
  "https", "important", "including", "instead", "known", "large", "later", "learn",
  "least", "making", "might", "moreover", "mostly", "never", "often", "other",
  "otherwise", "should", "since", "small", "someone", "something", "still",
  "study", "system", "systems", "taken", "their", "there", "these", "thing",
  "things", "think", "those", "though", "three", "through", "today", "under",
  "until", "using", "various", "website", "websites", "where", "which", "while",
  "within", "without", "world", "would", "years", "your",
]);

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number.parseInt(n, 10) || 32))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWithTimeout(
  url: string,
  timeoutMs = 5000,
  accept = "application/json, application/xml, text/xml, text/html, */*"
): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent":
          "TechForbsEditorialResearchBot/1.0 (+https://www.techforbs.com; editorial-research)",
        Accept: accept,
      },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function tokenizeQueryTerms(input: string): string[] {
  return Array.from(
    new Set(
      input
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, " ")
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 3 && !STOP_WORDS.has(t))
    )
  ).slice(0, 14);
}

function computeRelevanceScore(text: string, terms: string[]): number {
  if (!text || terms.length === 0) return 0;
  const lower = text.toLowerCase();
  let score = 0;
  for (const term of terms) {
    if (lower.includes(term)) score += 1;
  }
  return score;
}

/**
 * Queries Hacker News Algolia Search API for recent technical articles matching the topic.
 */
async function fetchHackerNewsStories(
  query: string,
  terms: string[]
): Promise<RawCandidateArticle[]> {
  const url = `https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(
    query
  )}&tags=story&hitsPerPage=10`;
  const res = await fetchWithTimeout(url, 4800, "application/json");
  if (!res) return [];

  try {
    const json = (await res.json()) as {
      hits?: Array<{
        title?: string;
        url?: string;
        author?: string;
        created_at?: string;
        story_text?: string;
        points?: number;
      }>;
    };
    const hits = Array.isArray(json.hits) ? json.hits : [];
    const results: RawCandidateArticle[] = [];
    for (const hit of hits) {
      const title = (hit.title || "").trim();
      const targetUrl = (hit.url || "").trim();
      if (!title || !targetUrl.startsWith("http")) continue;
      let hostname = "Hacker News Link";
      try {
        hostname = new URL(targetUrl).hostname.replace(/^www\./, "");
      } catch {
        continue;
      }
      const snippet = decodeXmlEntities(hit.story_text || "");
      const score =
        computeRelevanceScore(`${title} ${snippet}`, terms) +
        ((hit.points ?? 0) >= 20 ? 1 : 0);
      results.push({
        title,
        url: targetUrl,
        publisher: hostname,
        publishedAt: hit.created_at?.slice(0, 10),
        snippet,
        score,
        tags: [],
      });
    }
    return results;
  } catch {
    return [];
  }
}

/**
 * Queries Dev.to public JSON API for top/recent developer articles matching category tag.
 */
async function fetchDevToArticles(
  tag: string,
  terms: string[]
): Promise<RawCandidateArticle[]> {
  const url = `https://dev.to/api/articles?tag=${encodeURIComponent(
    tag
  )}&top=30&per_page=10`;
  const res = await fetchWithTimeout(url, 4800, "application/json");
  if (!res) return [];

  try {
    const items = (await res.json()) as Array<{
      title?: string;
      url?: string;
      description?: string;
      published_at?: string;
      tag_list?: string[];
      user?: { name?: string };
    }>;
    if (!Array.isArray(items)) return [];

    return items
      .filter((item) => item.title && item.url && item.url.startsWith("http"))
      .map((item) => {
        const title = item.title!.trim();
        const snippet = (item.description || "").trim();
        const tags = Array.isArray(item.tag_list) ? item.tag_list : [];
        return {
          title,
          url: item.url!.trim(),
          publisher: item.user?.name ? `DEV Community (${item.user.name})` : "DEV Community",
          publishedAt: item.published_at?.slice(0, 10),
          snippet,
          score: computeRelevanceScore(`${title} ${snippet} ${tags.join(" ")}`, terms),
          tags,
        };
      });
  } catch {
    return [];
  }
}

/**
 * Parses Google News global RSS search feed for current industry news coverage.
 */
async function fetchGoogleNewsRss(
  query: string,
  terms: string[]
): Promise<RawCandidateArticle[]> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(
    query
  )}&hl=en-US&gl=US&ceid=US:en`;
  const res = await fetchWithTimeout(url, 4800, "application/rss+xml, application/xml, text/xml");
  if (!res) return [];

  try {
    const xml = (await res.text()).slice(0, 260_000);
    const itemBlocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
    const results: RawCandidateArticle[] = [];

    for (const block of itemBlocks.slice(0, 10)) {
      const titleMatch = /<title>([\s\S]*?)<\/title>/i.exec(block);
      const linkMatch = /<link>([\s\S]*?)<\/link>/i.exec(block);
      const sourceMatch = /<source[^>]*>([\s\S]*?)<\/source>/i.exec(block);
      const dateMatch = /<pubDate>([\s\S]*?)<\/pubDate>/i.exec(block);
      const descMatch = /<description>([\s\S]*?)<\/description>/i.exec(block);

      const rawTitle = titleMatch ? decodeXmlEntities(titleMatch[1]) : "";
      const link = linkMatch ? linkMatch[1].trim() : "";
      const publisher = sourceMatch ? decodeXmlEntities(sourceMatch[1]) : "Global News";
      const snippet = descMatch ? decodeXmlEntities(descMatch[1]) : "";
      if (!rawTitle || !link.startsWith("http")) continue;

      const cleanTitle = rawTitle.replace(/\s+-\s+[^-]+$/, "").trim() || rawTitle;
      let publishedAt: string | undefined;
      if (dateMatch) {
        const d = new Date(dateMatch[1].trim());
        if (!Number.isNaN(d.getTime())) publishedAt = d.toISOString().slice(0, 10);
      }

      results.push({
        title: cleanTitle,
        url: link,
        publisher,
        publishedAt,
        snippet,
        score: computeRelevanceScore(`${cleanTitle} ${snippet}`, terms),
        tags: [],
      });
    }
    return results;
  } catch {
    return [];
  }
}

function getCategoryEcosystemFeed(category: string): string | null {
  const lower = category.toLowerCase();
  if (lower.includes("wordpress")) return "https://wordpress.org/news/feed/";
  if (lower.includes("seo") || lower.includes("design") || lower.includes("web")) {
    return "https://web.dev/feed.xml";
  }
  if (lower.includes("cloud")) return "https://nodejs.org/en/feed/blog.xml";
  return null;
}

async function fetchAtomOrRssFeed(
  feedUrl: string,
  terms: string[]
): Promise<RawCandidateArticle[]> {
  const res = await fetchWithTimeout(feedUrl, 4500, "application/atom+xml, application/rss+xml, text/xml");
  if (!res) return [];
  try {
    const xml = (await res.text()).slice(0, 260_000);
    const blocks =
      xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ||
      xml.match(/<item\b[\s\S]*?<\/item>/gi) ||
      [];
    const host = new URL(feedUrl).hostname.replace(/^www\./, "");
    const out: RawCandidateArticle[] = [];

    for (const block of blocks.slice(0, 8)) {
      const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(block);
      const atomLink = /<link\b[^>]*href=["']([^"']+)["']/i.exec(block);
      const rssLink = /<link>([\s\S]*?)<\/link>/i.exec(block);
      const dateMatch = /<(?:updated|published|pubDate)>([\s\S]*?)<\/(?:updated|published|pubDate)>/i.exec(
        block
      );
      const title = titleMatch ? decodeXmlEntities(titleMatch[1]) : "";
      const url = (atomLink?.[1] || rssLink?.[1] || "").trim();
      if (!title || !url.startsWith("http")) continue;

      let publishedAt: string | undefined;
      if (dateMatch) {
        const d = new Date(dateMatch[1].trim());
        if (!Number.isNaN(d.getTime())) publishedAt = d.toISOString().slice(0, 10);
      }

      out.push({
        title,
        url,
        publisher: host,
        publishedAt,
        snippet: "",
        score: computeRelevanceScore(title, terms) + 1,
        tags: [],
      });
    }
    return out;
  } catch {
    return [];
  }
}

/**
 * Fetches an external article HTML page and extracts headings, factual paragraphs,
 * technical terms, and 5-gram plagiarism fingerprints safely.
 */
async function readAndAnalyzeArticlePage(candidate: RawCandidateArticle): Promise<{
  headings: string[];
  paragraphs: string[];
  metrics: string[];
}> {
  if (candidate.url.includes("news.google.com/rss/articles")) {
    return { headings: [], paragraphs: candidate.snippet ? [candidate.snippet] : [], metrics: [] };
  }

  const res = await fetchWithTimeout(candidate.url, 3800, "text/html,application/xhtml+xml");
  if (!res) {
    return { headings: [], paragraphs: candidate.snippet ? [candidate.snippet] : [], metrics: [] };
  }

  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
    return { headings: [], paragraphs: [], metrics: [] };
  }

  try {
    const rawHtml = (await res.text()).slice(0, 320_000);
    const cleaned = rawHtml
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<(nav|footer|header|aside)\b[\s\S]*?<\/\1>/gi, " ");

    const mainSliceMatch =
      /<(?:article|main)\b[^>]*>([\s\S]*?)<\/(?:article|main)>/i.exec(cleaned);
    const scope = mainSliceMatch ? mainSliceMatch[1] : cleaned;

    const headings: string[] = [];
    for (const m of scope.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)) {
      const h = decodeXmlEntities(m[1]);
      if (h.length >= 12 && h.length <= 90 && !/cookie|subscribe|sign in|menu|comment/i.test(h)) {
        headings.push(h);
      }
      if (headings.length >= 8) break;
    }

    const paragraphs: string[] = [];
    for (const m of scope.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
      const p = decodeXmlEntities(m[1]);
      if (
        p.length >= 70 &&
        p.length <= 650 &&
        !/cookie policy|all rights reserved|subscribe|newsletter|sign up/i.test(p)
      ) {
        paragraphs.push(p);
      }
      if (paragraphs.length >= 10) break;
    }

    const combined = `${paragraphs.join(" ")} ${candidate.snippet}`;
    const metrics: string[] = [];
    for (const m of combined.matchAll(
      /\b\d+(?:\.\d+)?(?:\s*(?:%|ms|seconds?|x|KB|MB|billion|million))\b/gi
    )) {
      const cleanMetric = m[0].trim();
      if (!metrics.includes(cleanMetric)) metrics.push(cleanMetric);
      if (metrics.length >= 6) break;
    }

    return { headings, paragraphs, metrics };
  } catch {
    return { headings: [], paragraphs: [], metrics: [] };
  }
}

export function extractNormalizedNGrams(text: string, n = 5): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length < n) return [];
  const grams: string[] = [];
  for (let i = 0; i <= words.length - n; i += 1) {
    grams.push(words.slice(i, i + n).join(" "));
  }
  return grams;
}

/**
 * Researches global public tech/news feeds & full article bodies for the requested topic,
 * producing distilled non-plagiarized facts and 5-gram anti-copying fingerprints.
 */
export async function researchGlobalSources(params: {
  category: string;
  topic: string;
  domainAnswer: string;
  customKeywords?: string;
}): Promise<ResearchedTopicBrief> {
  const catCfg = getCategoryConfig(params.category);
  const queryBase = [params.topic, params.customKeywords || ""]
    .join(" ")
    .trim();
  const primaryQuery =
    queryBase.length >= 6 ? queryBase : catCfg.searchQueries[0] || params.category;
  const secondaryQuery = catCfg.searchQueries[0] || params.category;

  const queryTerms = tokenizeQueryTerms(
    `${params.topic} ${params.category} ${params.domainAnswer} ${params.customKeywords || ""}`
  );

  const feedUrl = getCategoryEcosystemFeed(params.category);
  const fetches = await Promise.allSettled([
    fetchHackerNewsStories(primaryQuery, queryTerms),
    fetchHackerNewsStories(secondaryQuery, queryTerms),
    fetchDevToArticles(catCfg.devToTag, queryTerms),
    fetchGoogleNewsRss(primaryQuery, queryTerms),
    feedUrl ? fetchAtomOrRssFeed(feedUrl, queryTerms) : Promise.resolve([]),
  ]);

  const seenUrls = new Set<string>();
  const candidates: RawCandidateArticle[] = [];

  for (const res of fetches) {
    if (res.status !== "fulfilled") continue;
    for (const item of res.value) {
      if (seenUrls.has(item.url)) continue;
      seenUrls.add(item.url);
      candidates.push(item);
    }
  }

  candidates.sort((a, b) => {
    const directBoostA = a.url.includes("news.google.com") ? 0 : 1.5;
    const directBoostB = b.url.includes("news.google.com") ? 0 : 1.5;
    return b.score + directBoostB - (a.score + directBoostA);
  });

  const topForDeepRead = candidates.slice(0, 5);
  const analyzed = await Promise.allSettled(
    topForDeepRead.map((item) => readAndAnalyzeArticlePage(item))
  );

  const sourceNGrams = new Set<string>();
  const extractedThemes: string[] = [];
  const observedMetrics: string[] = [];
  const entityCounts = new Map<string, number>();

  for (let i = 0; i < topForDeepRead.length; i += 1) {
    const cand = topForDeepRead[i];
    for (const gram of extractNormalizedNGrams(`${cand.title} ${cand.snippet}`)) {
      sourceNGrams.add(gram);
    }

    const pageRes = analyzed[i];
    if (pageRes && pageRes.status === "fulfilled") {
      for (const h of pageRes.value.headings) {
        if (extractedThemes.length < 8 && !extractedThemes.includes(h)) {
          extractedThemes.push(h);
        }
        for (const gram of extractNormalizedNGrams(h)) sourceNGrams.add(gram);
      }

      for (const p of pageRes.value.paragraphs) {
        for (const gram of extractNormalizedNGrams(p)) sourceNGrams.add(gram);
        for (const tok of tokenizeQueryTerms(p)) {
          entityCounts.set(tok, (entityCounts.get(tok) || 0) + 1);
        }
      }

      for (const m of pageRes.value.metrics) {
        if (observedMetrics.length < 6 && !observedMetrics.includes(m)) {
          observedMetrics.push(m);
        }
      }
    }

    for (const tag of cand.tags) {
      const cleanTag = tag.trim().toLowerCase();
      if (cleanTag.length >= 2) {
        entityCounts.set(cleanTag, (entityCounts.get(cleanTag) || 0) + 2);
      }
    }
  }

  const ecosystemSignals = Array.from(entityCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([token]) => token)
    .filter((token) => !queryTerms.slice(0, 2).includes(token))
    .slice(0, 8);

  const sources: BlogResearchSource[] = candidates.slice(0, 8).map((c) => ({
    title: c.title,
    url: c.url,
    publisher: c.publisher,
    ...(c.publishedAt ? { publishedAt: c.publishedAt } : {}),
  }));

  const distilledFacts = candidates.slice(0, 6).map((c) => {
    const cleanPub = c.publisher.replace(/\s*\([^)]*\)/g, "");
    const dateTag = c.publishedAt ? ` (${c.publishedAt})` : "";
    return `${cleanPub}${dateTag} highlights practical industry focus on ${c.title.replace(
      /[?!.]+$/,
      ""
    )}.`;
  });

  return {
    sources,
    extractedThemes,
    ecosystemSignals,
    observedMetrics,
    distilledFacts,
    sourceNGrams,
  };
}
