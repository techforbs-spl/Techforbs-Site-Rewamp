import {
  BRAND_LOGOS,
  BUILD_FOR_CARDS,
  CUSTOMERS_CARDS,
  HOME_FAQS,
  SOLUTIONS,
  STACKED_TESTIMONIALS,
  TECHNOLOGIES_DATA,
  type BrandLogo,
  type BuildForCard,
  type CustomerCard,
  type FaqItem,
  type SolutionCategory,
  type StackedTestimonial,
} from "@/data/siteData";

export type ServiceIconKey =
  | "shopify"
  | "wordpress"
  | "ecommerce"
  | "webdev"
  | "software"
  | "api"
  | "speed"
  | "marketing"
  | "email"
  | "ai"
  | "mobile"
  | "design";

export interface CmsNavSubLink {
  id: string;
  label: string;
  href: string;
  icon?: string;
  iconKey?: ServiceIconKey;
  visible: boolean;
}

export interface CmsNavServiceGroup {
  id: string;
  title: string;
  items: CmsNavSubLink[];
}

export interface CmsNavItem {
  id: string;
  label: string;
  type: "link" | "dropdown" | "tech-grid" | "services-mega";
  href?: string;
  groupTitle?: string;
  align?: "left" | "right";
  visible: boolean;
  links?: CmsNavSubLink[];
  groups?: CmsNavServiceGroup[];
  featured?: {
    heading: string;
    sub: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface CmsFooterLink {
  id: string;
  label: string;
  href: string;
  visible: boolean;
}

export interface CmsTeamImage {
  id: string;
  src: string;
  alt: string;
  visible: boolean;
}

export interface CmsHeroConfig {
  visible: boolean;
  word1: string;
  word2: string;
  word3: string;
  rotatingWords: string[];
  rotateInterval: number;
  srHeadline: string;
  supportingText: string;
  backgroundImage: string;
  mobileBackgroundImage: string;
  backgroundAlt: string;
  ctaHref: string;
}

export interface CmsBuildForConfig {
  visible: boolean;
  label: string;
  title: string;
  descriptionPrefix: string;
  descriptionSuffix: string;
  cards: BuildForCard[];
}

export interface CmsBrandLogosConfig {
  visible: boolean;
  logos: BrandLogo[];
}

export interface CmsCustomersConfig {
  visible: boolean;
  label: string;
  titleLine1: string;
  strikethroughWord: string;
  titleLine2: string;
  titleLine3: string;
  cards: CustomerCard[];
}

export interface CmsSolutionsConfig {
  visible: boolean;
  label: string;
  title: string;
  categories: SolutionCategory[];
}

export interface CmsHomePortfolioConfig {
  visible: boolean;
  label: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
}

export interface CmsTestimonialsConfig {
  visible: boolean;
  label: string;
  title: string;
  items: StackedTestimonial[];
}

export interface CmsTeamConfig {
  visible: boolean;
  label: string;
  headingPrefix: string;
  headingHighlight: string;
  caption: string;
  quote: string;
  images: CmsTeamImage[];
}

export interface CmsFaqConfig {
  visible: boolean;
  title: string;
  items: FaqItem[];
}

export interface CmsContactConfig {
  visible: boolean;
  label: string;
  title: string;
  subtitle: string;
  hqHeading: string;
  hqLocation: string;
  hqAddress: string;
  directHeading: string;
  phone: string;
  email: string;
  deliveryHeading: string;
  partnerBadge: string;
  partnerName: string;
  partnerDesc: string;
  partnerUrl: string;
  partnerFlag: string;
  formTitle: string;
  formSubtitle: string;
  submitButtonLabel: string;
  marqueeText: string;
  backgroundImage: string;
}

export interface CmsNavbarConfig {
  menuVersion?: number;
  visible: boolean;
  logoDesktop: string;
  logoMobile: string;
  logoAlt: string;
  cta: {
    visible: boolean;
    label: string;
    href: string;
  };
  items: CmsNavItem[];
}

export interface CmsFooterConfig {
  visible: boolean;
  logoSrc: string;
  logoAlt: string;
  column1Links: CmsFooterLink[];
  column2Links: CmsFooterLink[];
  socialVisible: boolean;
  socialUrl: string;
  socialIcon: string;
  socialLabel: string;
  addressLine: string;
  deliveryLine: string;
  contactLine: string;
  emblemSrc: string;
  copyrightText: string;
  legalLinks: CmsFooterLink[];
}

export interface SiteCmsConfig {
  navbar: CmsNavbarConfig;
  home: {
    hero: CmsHeroConfig;
    buildFor: CmsBuildForConfig;
    brandLogos: CmsBrandLogosConfig;
    customers: CmsCustomersConfig;
    solutions: CmsSolutionsConfig;
    portfolio: CmsHomePortfolioConfig;
    testimonials: CmsTestimonialsConfig;
    team: CmsTeamConfig;
    faq: CmsFaqConfig;
    contact: CmsContactConfig;
  };
  footer: CmsFooterConfig;
}

export type SiteCmsSectionKey =
  | "navbar"
  | "home.hero"
  | "home.buildFor"
  | "home.brandLogos"
  | "home.customers"
  | "home.solutions"
  | "home.portfolio"
  | "home.testimonials"
  | "home.team"
  | "home.faq"
  | "home.contact"
  | "footer";

const BUILD_FOR_KINETIC: Array<{ heading: string; para: string }> = [
  { heading: "for Agencies.", para: "Agencies" },
  { heading: "for SMEs & Scaleups.", para: "SMEs & Scaleups" },
  { heading: "for Startups.", para: "Startups" },
  { heading: "for Enterprise.", para: "Enterprise" },
];

const DEFAULT_TEAM_IMAGES: CmsTeamImage[] = Array.from({ length: 32 }, (_, idx) => ({
  id: `team-${String(idx + 1).padStart(2, "0")}`,
  src: `/Our-Team-Caraousal/team-${String(idx + 1).padStart(2, "0")}.webp`,
  alt: `TechForbs Engineering Team Member ${idx + 1}`,
  visible: true,
}));

export function getDefaultSiteCmsConfig(): SiteCmsConfig {
  return {
    navbar: {
      menuVersion: 2,
      visible: true,
      logoDesktop: "/images/brand/techforbs-logo-white.webp",
      logoMobile: "/images/brand/techforbs-horizontal-mobile-white.png",
      logoAlt: "TechForbs",
      cta: {
        visible: true,
        label: "Let's Talk",
        href: "#contact-section",
      },
      items: [
        {
          id: "hire",
          label: "Hire Developers",
          type: "dropdown",
          align: "left",
          visible: true,
          links: [
            { id: "hire-shopify", label: "Hire Shopify Developers", href: "/hire-shopify-developers", visible: true },
            { id: "hire-woo", label: "Hire WooCommerce Developers", href: "/hire-woocommerce-developers", visible: true },
            { id: "hire-wp", label: "Hire WordPress Developers", href: "/hire-wordpress-developers", visible: true },
            { id: "hire-php", label: "Hire PHP Developers", href: "/hire-php-developers", visible: true },
            { id: "hire-react", label: "Hire React Developers", href: "/hire-react-developers", visible: true },
            { id: "hire-node", label: "Hire Node.js Developers", href: "/hire-node-js-developers", visible: true },
            { id: "hire-laravel", label: "Hire Laravel Developers", href: "/hire-laravel-developers", visible: true },
            { id: "hire-ux", label: "Hire UI/UX Designers", href: "/hire-ui-ux-designers", visible: true },
          ],
        },
        {
          id: "technologies",
          label: "Technologies",
          type: "tech-grid",
          groupTitle: "Our technology stack",
          align: "left",
          visible: true,
          links: TECHNOLOGIES_DATA.map((tech, idx) => ({
            id: `tech-${idx + 1}`,
            label: tech.name,
            href: tech.href,
            icon: tech.icon,
            visible: true,
          })),
        },
        {
          id: "services",
          label: "Services",
          type: "services-mega",
          visible: true,
          groups: [
            {
              id: "grp-ecommerce",
              title: "E-COMMERCE & CMS",
              items: [
                { id: "srv-shopify", label: "Shopify Services", href: "/services/shopify-services", iconKey: "shopify", visible: true },
                { id: "srv-wp", label: "WordPress Services", href: "/services/wordpress-services", iconKey: "wordpress", visible: true },
                { id: "srv-ecom", label: "E-commerce Development", href: "/services/ecommerce-development", iconKey: "ecommerce", visible: true },
              ],
            },
            {
              id: "grp-dev",
              title: "DEVELOPMENT & APIS",
              items: [
                { id: "srv-web", label: "Website Development", href: "/services/web-development", iconKey: "webdev", visible: true },
                { id: "srv-custom", label: "Custom Software & Web Apps", href: "/services/custom-software", iconKey: "software", visible: true },
                { id: "srv-api", label: "API Integrations", href: "/services/api-integrations", iconKey: "api", visible: true },
              ],
            },
            {
              id: "grp-growth",
              title: "GROWTH & OPTIMIZATION",
              items: [
                { id: "srv-opt", label: "Website Optimization", href: "/services/website-optimization", iconKey: "speed", visible: true },
                { id: "srv-dm", label: "Digital Marketing", href: "/services/digital-marketing", iconKey: "marketing", visible: true },
                { id: "srv-email", label: "Email Marketing", href: "/services/email-marketing", iconKey: "email", visible: true },
              ],
            },
            {
              id: "grp-other",
              title: "OTHER SERVICES",
              items: [
                { id: "srv-ai", label: "AI Automation", href: "/services/ai-automation", iconKey: "ai", visible: true },
                { id: "srv-mobile", label: "Mobile App Development", href: "/services/mobile-development", iconKey: "mobile", visible: true },
                { id: "srv-uiux", label: "UI/UX Design", href: "/services/ui-ux-design", iconKey: "design", visible: true },
              ],
            },
          ],
          featured: {
            heading: "Built to launch fast & scale safely.",
            sub: "Full-Cycle Digital Delivery",
            ctaLabel: "Book a call",
            ctaHref: "#contact-section",
          },
        },
        {
          id: "portfolio",
          label: "Portfolio",
          type: "link",
          href: "/portfolio",
          visible: true,
        },
        {
          id: "company",
          label: "Company",
          type: "dropdown",
          align: "right",
          visible: true,
          links: [
            { id: "cmp-about", label: "About", href: "/about", visible: true },
            { id: "cmp-blog", label: "Blog", href: "/blog", visible: true },
          ],
        },
      ],
    },
    home: {
      hero: {
        visible: true,
        word1: "Stores",
        word2: "built",
        word3: "to",
        rotatingWords: ["sell.", "scale.", "convert.", "win."],
        rotateInterval: 2400,
        srHeadline: "Stores built to sell.",
        supportingText:
          "Scale your e-commerce platform with precision engineering, headless Shopify architectures, and enterprise development.",
        backgroundImage: "/images/hero/hero-section-image-extended.webp",
        mobileBackgroundImage: "/images/hero/hero-section-mobile.webp",
        backgroundAlt: "TechForbs: Stores built to convert",
        ctaHref: "#contact-section",
      },
      buildFor: {
        visible: true,
        label: "Who We Build For",
        title: "Empowering global brands with scalable IT solutions",
        descriptionPrefix:
          "Every stage comes with different priorities, constraints, and opportunities. We tailor the technology, team, and delivery approach for",
        descriptionSuffix: "to help you move forward with confidence.",
        cards: BUILD_FOR_CARDS.map((card, idx) => ({
          ...card,
          id: `build-for-${idx + 1}`,
          kineticHeading: BUILD_FOR_KINETIC[idx]?.heading ?? `for ${card.title}.`,
          kineticPara: BUILD_FOR_KINETIC[idx]?.para ?? card.title,
          visible: true,
        })),
      },
      brandLogos: {
        visible: true,
        logos: BRAND_LOGOS.map((logo, idx) => ({
          ...logo,
          id: `brand-logo-${idx + 1}`,
          link: logo.link || "#",
          visible: true,
        })),
      },
      customers: {
        visible: true,
        label: "Our Customers",
        titleLine1: "The wonderful",
        strikethroughWord: "companies",
        titleLine2: "people we",
        titleLine3: "work with",
        cards: CUSTOMERS_CARDS.map((card) => ({
          ...card,
          visible: true,
        })),
      },
      solutions: {
        visible: true,
        label: "What We Do",
        title: "Full-cycle web development and automation in one place",
        categories: SOLUTIONS.map((cat) => ({
          ...cat,
          items: cat.items.map((pt) => ({ ...pt })),
          visible: true,
        })),
      },
      portfolio: {
        visible: true,
        label: "Portfolio",
        headingPrefix: "From designs to",
        headingHighlight: "pixel perfect",
        headingSuffix: "web",
      },
      testimonials: {
        visible: true,
        label: "TESTIMONIALS",
        title: "What our clients are saying... verified feedback",
        items: STACKED_TESTIMONIALS.map((t) => ({
          ...t,
          visible: true,
        })),
      },
      team: {
        visible: true,
        label: "Our Team",
        headingPrefix: "Meet our",
        headingHighlight: "expert team",
        caption: "25+ dedicated full-stack engineers & specialists",
        quote:
          "“We engineer robust, high-converting digital flagships. Our focus is absolute technical quality, speed to delivery, and building systems that scale seamlessly with your growth.”",
        images: DEFAULT_TEAM_IMAGES.map((img) => ({ ...img })),
      },
      faq: {
        visible: true,
        title: "Frequently asked questions (FAQ)",
        items: HOME_FAQS.map((item) => ({
          ...item,
          visible: true,
        })),
      },
      contact: {
        visible: true,
        label: "CONTACT US",
        title: "Let’s build your\nnext digital\nflagship together",
        subtitle: "",
        hqHeading: "GLOBAL HEADQUARTERS",
        hqLocation: "INDIA (HQ), GUJARAT 382470",
        hqAddress: "E-1219, Ganesh Glory 11, S.G. Highway, Ahmedabad",
        directHeading: "DIRECT CONTACT",
        phone: "+91 971 401 9476",
        email: "INFO@TECHFORBS.COM",
        deliveryHeading: "GLOBAL DELIVERY HUBS",
        partnerBadge: "Partner",
        partnerName: "DIGICIO",
        partnerDesc: "Enterprise Digital & Transformation",
        partnerUrl: "https://digicio.ca/",
        partnerFlag: "/images/ui/flag-ca.svg",
        formTitle: "Get in touch",
        formSubtitle: "OUR TEAM WILL RESPOND TO YOU WITHIN 1 BUSINESS DAY",
        submitButtonLabel: "Submit request",
        marqueeText:
          "Global Innovation · Scalable Web Platforms · Dedicated Specialists · TechForbs Delivery",
        backgroundImage: "/images/ui/67b881da6e1f8edccf9d22dc_contact-bg.webp",
      },
    },
    footer: {
      visible: true,
      logoSrc: "/images/brand/techforbs-services-horizontal-white.png",
      logoAlt: "TechForbs Services Pvt. Ltd.",
      column1Links: [
        { id: "ftr-portfolio", label: "Portfolio", href: "/portfolio", visible: true },
        { id: "ftr-teams", label: "Dedicated teams", href: "/services/dedicated-team", visible: true },
        { id: "ftr-design", label: "Web design", href: "/services/web-design", visible: true },
      ],
      column2Links: [
        { id: "ftr-dev", label: "Web development", href: "/services/web-development", visible: true },
        { id: "ftr-ai", label: "AI & automation", href: "/services/ai-automation", visible: true },
      ],
      socialVisible: true,
      socialUrl: "https://in.linkedin.com/company/techforbs",
      socialIcon: "/images/ui/64e730fba5cb6fdbf9f1b2d9_icon-linkedin.svg",
      socialLabel: "TechForbs on LinkedIn",
      addressLine:
        "India (HQ) — E-1219, Ganesh Glory 11, S.G. Highway, Ahmedabad, Gujarat 382470",
      deliveryLine: "Global Client Delivery: US · UK · Canada · Australia · Europe",
      contactLine: "Email: info@techforbs.com  |  Direct: +91 971 401 9476",
      emblemSrc: "",
      copyrightText: "© 2026 TechForbs. All rights reserved",
      legalLinks: [
        { id: "ftr-privacy", label: "Privacy", href: "/privacy", visible: true },
        { id: "ftr-terms", label: "Terms of use", href: "/terms", visible: true },
      ],
    },
  };
}
