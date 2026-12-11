import { existsSync, promises as fs } from "node:fs";
import path from "node:path";
import { unstable_cache } from "next/cache";
import {
  getDefaultSiteCmsConfig,
  type CmsFooterLink,
  type CmsNavItem,
  type CmsNavServiceGroup,
  type CmsNavSubLink,
  type CmsTeamImage,
  type SiteCmsConfig,
  type SiteCmsSectionKey,
} from "@/data/siteCmsDefaults";
import { resolveTestimonialAvatar } from "@/data/siteData";
import {
  deleteSiteCmsSectionsFromMysql,
  isMysqlConfigured,
  readSiteCmsSectionsFromMysql,
  writeSiteCmsSectionsToMysql,
} from "@/lib/mysql";

export type CmsStoreSource = "mysql" | "file" | "default";

const ALL_SECTION_KEYS: SiteCmsSectionKey[] = [
  "navbar",
  "home.hero",
  "home.buildFor",
  "home.brandLogos",
  "home.customers",
  "home.solutions",
  "home.portfolio",
  "home.testimonials",
  "home.team",
  "home.faq",
  "home.contact",
  "footer",
];

function getDataDir(): string {
  return process.env.PORTFOLIO_DATA_DIR
    ? path.resolve(process.env.PORTFOLIO_DATA_DIR)
    : path.join(process.cwd(), "data");
}

function getCmsJsonPath(): string {
  return path.join(getDataDir(), "site-cms.json");
}

function isAllowedUrl(raw: unknown): raw is string {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed === "#") return true;
  if (trimmed.startsWith("#")) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (/^(mailto|tel):/i.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function str(val: unknown, fallback: string, maxLen = 400): string {
  if (typeof val !== "string") return fallback;
  const cleaned = val.trim();
  return cleaned.length > 0 ? cleaned.slice(0, maxLen) : fallback;
}

function strAllowEmpty(val: unknown, fallback: string, maxLen = 600): string {
  if (typeof val !== "string") return fallback;
  return val.trim().slice(0, maxLen);
}

export function resolveVerifiedAssetUrl(raw: unknown, fallback: string): string {
  if (!isAllowedUrl(raw)) return fallback;
  let candidate = raw.trim();
  if (/cloudinary\.com/i.test(candidate)) {
    return fallback;
  }
  if (candidate.startsWith("/") && !candidate.startsWith("/api/")) {
    const cleanRel = candidate.split("?")[0].split("#")[0].slice(1);
    const publicDir = path.join(process.cwd(), "public");
    if (cleanRel.toLowerCase().endsWith(".avif")) {
      const webpRel = cleanRel.slice(0, -5) + ".webp";
      if (existsSync(path.join(publicDir, webpRel))) {
        return "/" + webpRel;
      }
    }
    if (!existsSync(path.join(publicDir, cleanRel))) {
      return fallback;
    }
  }
  return candidate;
}

function assetStr(val: unknown, fallback: string): string {
  return resolveVerifiedAssetUrl(val, fallback);
}

function boolVal(val: unknown, fallback = true): boolean {
  return typeof val === "boolean" ? val : fallback;
}

function asObj(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === "object" && !Array.isArray(raw)
    ? (raw as Record<string, unknown>)
    : {};
}

function sanitizeSubLinks(
  raw: unknown,
  fallback: CmsNavSubLink[],
  allowEmpty = false
): CmsNavSubLink[] {
  if (!Array.isArray(raw)) return fallback;
  const out: CmsNavSubLink[] = [];
  raw.forEach((entry, idx) => {
    const o = asObj(entry);
    const label = typeof o.label === "string" ? o.label.trim().slice(0, 80) : "";
    const href = isAllowedUrl(o.href) ? o.href.trim() : "";
    if (!label || !href) return;
    out.push({
      id: typeof o.id === "string" && o.id.trim() ? o.id.trim().slice(0, 64) : `sub-${idx + 1}`,
      label,
      href,
      ...(isAllowedUrl(o.icon) ? { icon: o.icon.trim() } : {}),
      ...(typeof o.iconKey === "string" ? { iconKey: o.iconKey as CmsNavSubLink["iconKey"] } : {}),
      visible: boolVal(o.visible, true),
    });
  });
  return out.length > 0 || allowEmpty ? out : fallback;
}

function sanitizeNavGroups(raw: unknown, fallback: CmsNavServiceGroup[]): CmsNavServiceGroup[] {
  if (!Array.isArray(raw)) return fallback;
  const out: CmsNavServiceGroup[] = [];
  raw.forEach((entry, idx) => {
    const o = asObj(entry);
    const title = typeof o.title === "string" ? o.title.trim().slice(0, 80) : "";
    if (!title) return;
    const fbGroup = fallback[idx];
    out.push({
      id: typeof o.id === "string" && o.id.trim() ? o.id.trim().slice(0, 64) : `grp-${idx + 1}`,
      title,
      items: sanitizeSubLinks(o.items, fbGroup ? fbGroup.items : [], true),
    });
  });
  return out.length > 0 ? out : fallback;
}

function sanitizeNavItems(raw: unknown, fallback: CmsNavItem[]): CmsNavItem[] {
  if (!Array.isArray(raw)) return fallback;
  const out: CmsNavItem[] = [];
  raw.forEach((entry, idx) => {
    const o = asObj(entry);
    const label = typeof o.label === "string" ? o.label.trim().slice(0, 60) : "";
    if (!label) return;
    const typeRaw = o.type;
    const type: CmsNavItem["type"] =
      typeRaw === "dropdown" || typeRaw === "tech-grid" || typeRaw === "services-mega"
        ? typeRaw
        : "link";
    const fb = fallback.find((item) => item.id === o.id) ?? fallback[idx];
    const featuredObj = asObj(o.featured);
    out.push({
      id: typeof o.id === "string" && o.id.trim() ? o.id.trim().slice(0, 64) : `nav-${idx + 1}`,
      label,
      type,
      href: type === "link" ? assetStr(o.href, fb?.href || "/") : undefined,
      groupTitle: typeof o.groupTitle === "string" ? o.groupTitle.trim().slice(0, 80) : fb?.groupTitle,
      align: o.align === "right" ? "right" : "left",
      visible: boolVal(o.visible, true),
      ...(type === "dropdown" || type === "tech-grid"
        ? { links: sanitizeSubLinks(o.links, fb?.links ?? [], true) }
        : {}),
      ...(type === "services-mega"
        ? {
            groups: sanitizeNavGroups(o.groups, fb?.groups ?? []),
            featured: {
              heading: str(featuredObj.heading, fb?.featured?.heading || "Built to launch fast & scale safely.", 140),
              sub: str(featuredObj.sub, fb?.featured?.sub || "Full-Cycle Digital Delivery", 100),
              ctaLabel: str(featuredObj.ctaLabel, fb?.featured?.ctaLabel || "Book a call", 40),
              ctaHref: assetStr(featuredObj.ctaHref, fb?.featured?.ctaHref || "#contact-section"),
            },
          }
        : {}),
    });
  });
  return out.length > 0 ? out : fallback;
}

function migrateNavbarItems(
  items: CmsNavItem[],
  defaultItems: CmsNavItem[],
  rawMenuVersion: unknown
): CmsNavItem[] {
  const version = typeof rawMenuVersion === "number" ? rawMenuVersion : Number(rawMenuVersion || 0);
  if (Number.isFinite(version) && version >= 2) return items;

  const defaultHire = defaultItems.find((item) => item.id === "hire");
  if (!defaultHire?.links?.length) return items;

  return items.map((item) => {
    if (item.id !== "hire" && item.href !== "/hire-shopify-developers") {
      if (item.type !== "dropdown" || !item.links?.some((l) => l.href === "/hire-shopify-developers")) {
        return item;
      }
    }
    const existingLinks = item.links ?? [];
    const existingHrefs = new Set(existingLinks.map((l) => l.href));
    const missingLinks = (defaultHire.links ?? []).filter((dl) => !existingHrefs.has(dl.href));
    if (missingLinks.length === 0) return item;

    const uxIdx = existingLinks.findIndex(
      (l) => l.id === "hire-ux" || l.href === "/hire-ui-ux-designers"
    );
    const mergedLinks =
      uxIdx >= 0
        ? [...existingLinks.slice(0, uxIdx), ...missingLinks, ...existingLinks.slice(uxIdx)]
        : [...existingLinks, ...missingLinks];
    return { ...item, links: mergedLinks };
  });
}

function sanitizeFooterLinks(raw: unknown, fallback: CmsFooterLink[]): CmsFooterLink[] {
  if (!Array.isArray(raw)) return fallback;
  const out: CmsFooterLink[] = [];
  raw.forEach((entry, idx) => {
    const o = asObj(entry);
    const label = typeof o.label === "string" ? o.label.trim().slice(0, 80) : "";
    const href = isAllowedUrl(o.href) ? o.href.trim() : "";
    if (!label || !href) return;
    out.push({
      id: typeof o.id === "string" && o.id.trim() ? o.id.trim().slice(0, 64) : `ftr-${idx + 1}`,
      label,
      href,
      visible: boolVal(o.visible, true),
    });
  });
  return out.length > 0 ? out : fallback;
}

export function normalizeSiteCmsConfig(raw: unknown): SiteCmsConfig {
  const d = getDefaultSiteCmsConfig();
  const root = asObj(raw);
  const nav = asObj(root.navbar);
  const navCta = asObj(nav.cta);
  const home = asObj(root.home);
  const hero = asObj(home.hero);
  const buildFor = asObj(home.buildFor);
  const brandLogos = asObj(home.brandLogos);
  const customers = asObj(home.customers);
  const solutions = asObj(home.solutions);
  const portfolio = asObj(home.portfolio);
  const testimonials = asObj(home.testimonials);
  const team = asObj(home.team);
  const faq = asObj(home.faq);
  const contact = asObj(home.contact);
  const footer = asObj(root.footer);

  const rotatingWords = Array.isArray(hero.rotatingWords)
    ? hero.rotatingWords
        .map((w) => (typeof w === "string" ? w.trim().slice(0, 40) : ""))
        .filter((w) => w.length > 0)
        .slice(0, 8)
    : d.home.hero.rotatingWords;

  const rotateIntervalNum = Number(hero.rotateInterval);
  const rotateInterval =
    Number.isFinite(rotateIntervalNum) && rotateIntervalNum >= 800 && rotateIntervalNum <= 10000
      ? Math.round(rotateIntervalNum)
      : d.home.hero.rotateInterval;

  const buildForCards = Array.isArray(buildFor.cards)
    ? buildFor.cards
        .map((entry, idx) => {
          const o = asObj(entry);
          const fb = d.home.buildFor.cards[idx] ?? d.home.buildFor.cards[0];
          const title = str(o.title, fb.title, 80);
          return {
            id: str(o.id, `bf-${idx + 1}`, 64),
            title,
            icon: assetStr(o.icon, fb.icon),
            tag: str(o.tag, fb.tag, 120),
            image: assetStr(o.image, fb.image),
            text: str(o.text, fb.text, 500),
            highlight: str(o.highlight, fb.highlight, 400),
            kineticHeading: str(o.kineticHeading, `for ${title}.`, 80),
            kineticPara: str(o.kineticPara, title, 80),
            visible: boolVal(o.visible, true),
          };
        })
        .slice(0, 12)
    : d.home.buildFor.cards;

  const rawLogos = Array.isArray(brandLogos.logos)
    ? brandLogos.logos
        .map((entry, idx) => {
          const o = asObj(entry);
          const fb = d.home.brandLogos.logos[idx] ?? d.home.brandLogos.logos[0];
          const widthNum = Number(o.width);
          const heightNum = Number(o.height);
          return {
            id: str(o.id, `brand-${idx + 1}`, 64),
            name: str(o.name, fb.name, 80),
            src: assetStr(o.src, fb.src),
            alt: str(o.alt, fb.alt, 100),
            width: Number.isFinite(widthNum) && widthNum > 0 ? Math.min(600, Math.round(widthNum)) : fb.width,
            height: Number.isFinite(heightNum) && heightNum > 0 ? Math.min(400, Math.round(heightNum)) : fb.height,
            maxHeight: str(o.maxHeight, fb.maxHeight || "70px", 24),
            maxWidth: str(o.maxWidth, fb.maxWidth || "260px", 24),
            link: isAllowedUrl(o.link) ? o.link.trim() : "#",
            visible: boolVal(o.visible, true),
          };
        })
        .slice(0, 24)
    : d.home.brandLogos.logos;

  const sasDefaultLogo = d.home.brandLogos.logos.find(
    (l) => l.name === "Structural Acrylic Systems"
  );
  const logos = sasDefaultLogo
    ? rawLogos.map((logo) =>
        /hype/i.test(logo.name) || /hype/i.test(logo.alt) || /hype/i.test(logo.src)
          ? { ...sasDefaultLogo, id: logo.id || sasDefaultLogo.id }
          : logo
      )
    : rawLogos;

  const rawCustomerCards = Array.isArray(customers.cards)
    ? customers.cards
        .map((entry, idx) => {
          const o = asObj(entry);
          const fb = d.home.customers.cards[idx] ?? d.home.customers.cards[0];
          return {
            id: str(o.id, `cust-${idx + 1}`, 64),
            brand: str(o.brand, fb.brand, 120),
            logo: assetStr(o.logo, fb.logo),
            bgImage: assetStr(o.bgImage, fb.bgImage),
            description: str(o.description, fb.description, 500),
            visible: boolVal(o.visible, true),
          };
        })
        .slice(0, 24)
    : d.home.customers.cards;

  const sasDefaultCustomer = d.home.customers.cards.find(
    (c) => c.id === "customer-05-sas"
  );
  const customerCards = sasDefaultCustomer
    ? rawCustomerCards.map((card) =>
        card.id === "customer-05-hype" || /hype/i.test(card.brand) || /hype/i.test(card.bgImage)
          ? { ...sasDefaultCustomer }
          : card
      )
    : rawCustomerCards;

  const categories = (
    Array.isArray(solutions.categories)
      ? solutions.categories
          .map((entry, idx) => {
            const o = asObj(entry);
            const fb = d.home.solutions.categories[idx] ?? d.home.solutions.categories[0];
            const rawItems = Array.isArray(o.items) ? o.items : fb.items;
            const items = rawItems
              .map((it) => {
                const io = asObj(it);
                const t = typeof io.title === "string" ? io.title.trim().slice(0, 120) : "";
                if (!t) return null;
                const desc = typeof io.desc === "string" && io.desc.trim() ? io.desc.trim().slice(0, 300) : undefined;
                return desc ? { title: t, desc } : { title: t };
              })
              .filter((x): x is { title: string; desc?: string } => x !== null)
              .slice(0, 24);
            return {
              id: str(o.id, `sol-${idx + 1}`, 64),
              name: str(o.name, fb.name, 100),
              tag: str(o.tag, fb.tag, 100),
              description: str(o.description, fb.description, 600),
              items: items.length > 0 ? items : fb.items,
              visible: boolVal(o.visible, true),
            };
          })
          .slice(0, 16)
      : d.home.solutions.categories
  ).map((cat) =>
    cat.id === "shopify-dev" && /certified\s+shopify/i.test(cat.tag)
      ? { ...cat, tag: "Shopify Plus Experts" }
      : cat
  );

  const testimonialItems = Array.isArray(testimonials.items)
    ? testimonials.items
        .map((entry, idx) => {
          const o = asObj(entry);
          const fb = d.home.testimonials.items[idx] ?? d.home.testimonials.items[0];
          const resolvedName = str(o.name, fb.name, 100);
          return {
            id: str(o.id, `testi-${idx + 1}`, 64),
            name: resolvedName,
            company: str(o.company, fb.company, 120),
            avatar: resolveTestimonialAvatar(assetStr(o.avatar, fb.avatar), resolvedName),
            logo: assetStr(o.logo, fb.logo),
            pullQuote: str(o.pullQuote, fb.pullQuote, 240),
            fullQuote: str(o.fullQuote, fb.fullQuote, 900),
            visible: boolVal(o.visible, true),
          };
        })
        .slice(0, 24)
    : d.home.testimonials.items;

  const teamImages: CmsTeamImage[] = Array.isArray(team.images)
    ? team.images
        .map((entry, idx) => {
          const o = asObj(entry);
          const fb = d.home.team.images[idx] ?? d.home.team.images[0];
          return {
            id: str(o.id, `team-img-${idx + 1}`, 64),
            src: assetStr(o.src, fb.src),
            alt: str(o.alt, fb.alt, 120),
            visible: boolVal(o.visible, true),
          };
        })
        .slice(0, 64)
    : d.home.team.images;

  const faqItems = Array.isArray(faq.items)
    ? faq.items
        .map((entry, idx) => {
          const o = asObj(entry);
          const q = typeof o.question === "string" ? o.question.trim().slice(0, 240) : "";
          const a = typeof o.answer === "string" ? o.answer.trim().slice(0, 2000) : "";
          if (!q || !a) return null;
          return {
            id: str(o.id, `faq-${idx + 1}`, 64),
            question: q,
            answer: a,
            visible: boolVal(o.visible, true),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null)
        .slice(0, 40)
    : d.home.faq.items;

  const sanitizedNavItems = migrateNavbarItems(
    sanitizeNavItems(nav.items, d.navbar.items),
    d.navbar.items,
    nav.menuVersion
  );

  const rawNavLogoMobile = assetStr(nav.logoMobile, d.navbar.logoMobile);
  const resolvedNavLogoMobile =
    rawNavLogoMobile === "/images/brand/techforbs-emblem.webp"
      ? d.navbar.logoMobile
      : rawNavLogoMobile;

  return {
    navbar: {
      menuVersion: 2,
      visible: boolVal(nav.visible, d.navbar.visible),
      logoDesktop: assetStr(nav.logoDesktop, d.navbar.logoDesktop),
      logoMobile: resolvedNavLogoMobile,
      logoAlt: str(nav.logoAlt, d.navbar.logoAlt, 80),
      cta: {
        visible: boolVal(navCta.visible, d.navbar.cta.visible),
        label: str(navCta.label, d.navbar.cta.label, 40),
        href: assetStr(navCta.href, d.navbar.cta.href),
      },
      items: sanitizedNavItems,
    },
    home: {
      hero: {
        visible: boolVal(hero.visible, d.home.hero.visible),
        word1: str(hero.word1, d.home.hero.word1, 40),
        word2: str(hero.word2, d.home.hero.word2, 40),
        word3: str(hero.word3, d.home.hero.word3, 40),
        rotatingWords: rotatingWords.length > 0 ? rotatingWords : d.home.hero.rotatingWords,
        rotateInterval,
        srHeadline: str(hero.srHeadline, d.home.hero.srHeadline, 140),
        supportingText: str(hero.supportingText, d.home.hero.supportingText, 400),
        backgroundImage: assetStr(hero.backgroundImage, d.home.hero.backgroundImage),
        mobileBackgroundImage: assetStr(hero.mobileBackgroundImage, d.home.hero.mobileBackgroundImage),
        backgroundAlt: str(hero.backgroundAlt, d.home.hero.backgroundAlt, 140),
        ctaHref: assetStr(hero.ctaHref, d.home.hero.ctaHref),
      },
      buildFor: {
        visible: boolVal(buildFor.visible, d.home.buildFor.visible),
        label: str(buildFor.label, d.home.buildFor.label, 80),
        title: str(buildFor.title, d.home.buildFor.title, 180),
        descriptionPrefix: str(buildFor.descriptionPrefix, d.home.buildFor.descriptionPrefix, 400),
        descriptionSuffix: str(buildFor.descriptionSuffix, d.home.buildFor.descriptionSuffix, 200),
        cards: buildForCards.length > 0 ? buildForCards : d.home.buildFor.cards,
      },
      brandLogos: {
        visible: boolVal(brandLogos.visible, d.home.brandLogos.visible),
        logos: logos.length > 0 ? logos : d.home.brandLogos.logos,
      },
      customers: {
        visible: boolVal(customers.visible, d.home.customers.visible),
        label: str(customers.label, d.home.customers.label, 80),
        titleLine1: str(customers.titleLine1, d.home.customers.titleLine1, 80),
        strikethroughWord: str(customers.strikethroughWord, d.home.customers.strikethroughWord, 60),
        titleLine2: str(customers.titleLine2, d.home.customers.titleLine2, 60),
        titleLine3: str(customers.titleLine3, d.home.customers.titleLine3, 60),
        cards: customerCards.length > 0 ? customerCards : d.home.customers.cards,
      },
      solutions: {
        visible: boolVal(solutions.visible, d.home.solutions.visible),
        label: str(solutions.label, d.home.solutions.label, 80),
        title: str(solutions.title, d.home.solutions.title, 180),
        categories: categories.length > 0 ? categories : d.home.solutions.categories,
      },
      portfolio: {
        visible: boolVal(portfolio.visible, d.home.portfolio.visible),
        label: str(portfolio.label, d.home.portfolio.label, 80),
        headingPrefix: str(portfolio.headingPrefix, d.home.portfolio.headingPrefix, 100),
        headingHighlight: str(portfolio.headingHighlight, d.home.portfolio.headingHighlight, 80),
        headingSuffix: str(portfolio.headingSuffix, d.home.portfolio.headingSuffix, 60),
      },
      testimonials: {
        visible: boolVal(testimonials.visible, d.home.testimonials.visible),
        label: str(testimonials.label, d.home.testimonials.label, 80),
        title: str(testimonials.title, d.home.testimonials.title, 180),
        items: testimonialItems.length > 0 ? testimonialItems : d.home.testimonials.items,
      },
      team: {
        visible: boolVal(team.visible, d.home.team.visible),
        label: str(team.label, d.home.team.label, 80),
        headingPrefix: str(team.headingPrefix, d.home.team.headingPrefix, 80),
        headingHighlight: str(team.headingHighlight, d.home.team.headingHighlight, 80),
        caption: str(team.caption, d.home.team.caption, 180),
        quote: str(team.quote, d.home.team.quote, 800),
        images: teamImages.length > 0 ? teamImages : d.home.team.images,
      },
      faq: {
        visible: boolVal(faq.visible, d.home.faq.visible),
        title: str(faq.title, d.home.faq.title, 180),
        items: faqItems.length > 0 ? faqItems : d.home.faq.items,
      },
      contact: {
        visible: boolVal(contact.visible, d.home.contact.visible),
        label: str(contact.label, d.home.contact.label, 80),
        title: str(contact.title, d.home.contact.title, 200),
        subtitle: strAllowEmpty(contact.subtitle, d.home.contact.subtitle, 300),
        hqHeading: str(contact.hqHeading, d.home.contact.hqHeading, 80),
        hqLocation: str(contact.hqLocation, d.home.contact.hqLocation, 140),
        hqAddress: str(contact.hqAddress, d.home.contact.hqAddress, 240),
        directHeading: str(contact.directHeading, d.home.contact.directHeading, 80),
        phone: str(contact.phone, d.home.contact.phone, 60),
        email: str(contact.email, d.home.contact.email, 120),
        deliveryHeading: str(contact.deliveryHeading, d.home.contact.deliveryHeading, 80),
        partnerBadge: str(contact.partnerBadge, d.home.contact.partnerBadge, 40),
        partnerName: str(contact.partnerName, d.home.contact.partnerName, 80),
        partnerDesc: str(contact.partnerDesc, d.home.contact.partnerDesc, 140),
        partnerUrl: assetStr(contact.partnerUrl, d.home.contact.partnerUrl),
        partnerFlag: assetStr(contact.partnerFlag, d.home.contact.partnerFlag),
        formTitle: str(contact.formTitle, d.home.contact.formTitle, 100),
        formSubtitle: str(contact.formSubtitle, d.home.contact.formSubtitle, 200),
        submitButtonLabel: str(contact.submitButtonLabel, d.home.contact.submitButtonLabel, 60),
        marqueeText: str(contact.marqueeText, d.home.contact.marqueeText, 300).replace(
          /Certified Specialists/gi,
          "Dedicated Specialists"
        ),
        backgroundImage: assetStr(contact.backgroundImage, d.home.contact.backgroundImage),
      },
    },
    footer: {
      visible: boolVal(footer.visible, d.footer.visible),
      logoSrc:
        assetStr(footer.logoSrc, d.footer.logoSrc) === "/images/brand/techforbs-logo-white.webp"
          ? d.footer.logoSrc
          : assetStr(footer.logoSrc, d.footer.logoSrc),
      logoAlt: str(footer.logoAlt, d.footer.logoAlt, 80),
      column1Links: sanitizeFooterLinks(footer.column1Links, d.footer.column1Links),
      column2Links: sanitizeFooterLinks(footer.column2Links, d.footer.column2Links),
      socialVisible: boolVal(footer.socialVisible, d.footer.socialVisible),
      socialUrl: assetStr(footer.socialUrl, d.footer.socialUrl),
      socialIcon: assetStr(footer.socialIcon, d.footer.socialIcon),
      socialLabel: str(footer.socialLabel, d.footer.socialLabel, 80),
      addressLine: str(footer.addressLine, d.footer.addressLine, 240),
      deliveryLine: str(footer.deliveryLine, d.footer.deliveryLine, 200),
      contactLine: str(footer.contactLine, d.footer.contactLine, 200),
      emblemSrc: "",
      copyrightText: str(footer.copyrightText, d.footer.copyrightText, 160),
      legalLinks: sanitizeFooterLinks(footer.legalLinks, d.footer.legalLinks),
    },
  };
}

function getSectionValue(config: SiteCmsConfig, key: SiteCmsSectionKey): unknown {
  if (key === "navbar") return config.navbar;
  if (key === "footer") return config.footer;
  if (key.startsWith("home.")) {
    const subKey = key.slice(5) as keyof SiteCmsConfig["home"];
    return config.home[subKey];
  }
  return undefined;
}

function applyMysqlSectionsToConfig(rows: Record<string, unknown>): SiteCmsConfig {
  const base = getDefaultSiteCmsConfig();
  if (rows["navbar"]) base.navbar = rows["navbar"] as SiteCmsConfig["navbar"];
  if (rows["footer"]) base.footer = rows["footer"] as SiteCmsConfig["footer"];
  for (const key of ALL_SECTION_KEYS) {
    if (key.startsWith("home.") && rows[key] !== undefined) {
      const subKey = key.slice(5) as keyof SiteCmsConfig["home"];
      (base.home as Record<string, unknown>)[subKey] = rows[key];
    }
  }
  return normalizeSiteCmsConfig(base);
}

export async function readSiteCmsConfig(): Promise<{
  config: SiteCmsConfig;
  source: CmsStoreSource;
}> {
  if (isMysqlConfigured()) {
    try {
      const rows = await readSiteCmsSectionsFromMysql();
      if (rows && Object.keys(rows).length > 0) {
        return { config: applyMysqlSectionsToConfig(rows), source: "mysql" };
      }
      if (rows && Object.keys(rows).length === 0) {
        const seeded = getDefaultSiteCmsConfig();
        await writeSiteCmsSectionsToMysql(
          ALL_SECTION_KEYS.map((key) => ({
            sectionKey: key,
            payload: getSectionValue(seeded, key),
          }))
        ).catch(() => undefined);
        return { config: seeded, source: "mysql" };
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn("[cmsStore] MySQL read failed, falling back:", msg);
    }
  }

  try {
    const raw = await fs.readFile(getCmsJsonPath(), "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return { config: normalizeSiteCmsConfig(parsed), source: "file" };
  } catch {
    return { config: getDefaultSiteCmsConfig(), source: "default" };
  }
}

export const getCachedSiteCmsConfig = unstable_cache(
  async () => readSiteCmsConfig(),
  ["site-cms-config-v1"],
  {
    tags: ["site-cms"],
    revalidate: 60,
  }
);

export async function writeSiteCmsConfig(
  nextRaw: unknown,
  sectionKey?: SiteCmsSectionKey
): Promise<{ config: SiteCmsConfig; source: CmsStoreSource }> {
  const current = await readSiteCmsConfig();
  let mergedCandidate: unknown = nextRaw;

  if (sectionKey) {
    const base: SiteCmsConfig = structuredClone(current.config);
    if (sectionKey === "navbar") {
      base.navbar = nextRaw as SiteCmsConfig["navbar"];
    } else if (sectionKey === "footer") {
      base.footer = nextRaw as SiteCmsConfig["footer"];
    } else if (sectionKey.startsWith("home.")) {
      const subKey = sectionKey.slice(5) as keyof SiteCmsConfig["home"];
      (base.home as Record<string, unknown>)[subKey] = nextRaw;
    }
    mergedCandidate = base;
  }

  const normalized = normalizeSiteCmsConfig(mergedCandidate);

  if (isMysqlConfigured()) {
    const entries = sectionKey
      ? [{ sectionKey, payload: getSectionValue(normalized, sectionKey) }]
      : ALL_SECTION_KEYS.map((key) => ({
          sectionKey: key,
          payload: getSectionValue(normalized, key),
        }));
    await writeSiteCmsSectionsToMysql(entries);
  }

  const dataDir = getDataDir();
  const jsonPath = getCmsJsonPath();
  const tmpPath = `${jsonPath}.tmp-${process.pid}-${Date.now()}`;
  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(tmpPath, JSON.stringify(normalized, null, 2) + "\n", "utf8");
    await fs.rename(tmpPath, jsonPath);
  } catch (error) {
    if (!isMysqlConfigured()) throw error;
  }

  return {
    config: normalized,
    source: isMysqlConfigured() ? "mysql" : "file",
  };
}

export async function resetSiteCmsConfig(
  sectionKey?: SiteCmsSectionKey
): Promise<{ config: SiteCmsConfig; source: CmsStoreSource }> {
  const defaults = getDefaultSiteCmsConfig();

  if (!sectionKey) {
    if (isMysqlConfigured()) {
      await deleteSiteCmsSectionsFromMysql();
      await writeSiteCmsSectionsToMysql(
        ALL_SECTION_KEYS.map((key) => ({
          sectionKey: key,
          payload: getSectionValue(defaults, key),
        }))
      );
    }
    try {
      await fs.unlink(getCmsJsonPath());
    } catch {
      // Ignore if absent
    }
    return { config: defaults, source: isMysqlConfigured() ? "mysql" : "default" };
  }

  return writeSiteCmsConfig(getSectionValue(defaults, sectionKey), sectionKey);
}

export function collectCmsAssetUrls(cms: SiteCmsConfig): string[] {
  const urls: string[] = [
    cms.navbar.logoDesktop,
    cms.navbar.logoMobile,
    cms.home.hero.backgroundImage,
    cms.home.hero.mobileBackgroundImage,
    cms.home.contact.backgroundImage,
    cms.home.contact.partnerFlag,
    cms.footer.logoSrc,
    cms.footer.socialIcon,
    cms.footer.emblemSrc,
  ];

  for (const item of cms.navbar.items) {
    for (const sub of item.links ?? []) {
      if (sub.icon) urls.push(sub.icon);
    }
  }
  for (const card of cms.home.buildFor.cards) {
    urls.push(card.icon, card.image);
  }
  for (const logo of cms.home.brandLogos.logos) {
    urls.push(logo.src);
  }
  for (const card of cms.home.customers.cards) {
    urls.push(card.bgImage, card.logo);
  }
  for (const item of cms.home.testimonials.items) {
    urls.push(item.avatar, item.logo);
  }
  for (const img of cms.home.team.images) {
    urls.push(img.src);
  }

  return urls.filter((u) => typeof u === "string" && u.length > 0);
}
