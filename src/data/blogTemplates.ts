export type BlogDetailTemplateId =
  | "classic"
  | "magazine-toc"
  | "tech-blueprint"
  | "executive-spotlight";

export type BlogIndexTemplateId =
  | "classic-grid"
  | "magazine-featured"
  | "editorial-stream";

export interface BlogPageSettings {
  indexTemplate: BlogIndexTemplateId;
  featuredSlug?: string;
  updatedAt?: string;
}

export interface BlogDetailTemplateMeta {
  id: BlogDetailTemplateId;
  name: string;
  badge: string;
  tagline: string;
  bestFor: string;
  accent: string;
  features: string[];
}

export interface BlogIndexTemplateMeta {
  id: BlogIndexTemplateId;
  name: string;
  badge: string;
  tagline: string;
  bestFor: string;
  accent: string;
}

export const DEFAULT_BLOG_PAGE_SETTINGS: BlogPageSettings = {
  indexTemplate: "classic-grid",
};

export const VALID_DETAIL_TEMPLATE_IDS = new Set<BlogDetailTemplateId>([
  "classic",
  "magazine-toc",
  "tech-blueprint",
  "executive-spotlight",
]);

export const VALID_INDEX_TEMPLATE_IDS = new Set<BlogIndexTemplateId>([
  "classic-grid",
  "magazine-featured",
  "editorial-stream",
]);

export const BLOG_DETAIL_TEMPLATES: BlogDetailTemplateMeta[] = [
  {
    id: "classic",
    name: "Classic TechForbs Editorial",
    badge: "Signature",
    tagline: "Centered glass hero with crisp single-column reading focus.",
    bestFor: "Opinion pieces, announcements & evergreen essays",
    accent: "#00beff",
    features: ["Hero dark gradient", "Centered reading width", "Clean tag pills"],
  },
  {
    id: "magazine-toc",
    name: "Magazine Split + Sticky TOC",
    badge: "Most Engaging",
    tagline: "Split hero showcase with live reading bar & sticky chapter index.",
    bestFor: "Long-form strategy guides, multi-section deep dives & tutorials",
    accent: "#38bdf8",
    features: ["Top reading progress", "Auto chapter TOC rail", "Split cover hero"],
  },
  {
    id: "tech-blueprint",
    name: "Technical Engineering Blueprint",
    badge: "Architecture",
    tagline: "Spec summary deck with high-contrast engineering callout framing.",
    bestFor: "System architecture, benchmarks, DevOps & Shopify Plus builds",
    accent: "#10b981",
    features: ["4-card brief strip", "Code & table emphasis", "Numbered chapters"],
  },
  {
    id: "executive-spotlight",
    name: "Executive Case Spotlight",
    badge: "Leadership",
    tagline: "Editorial brief summary deck with widescreen banner & next-reads shelf.",
    bestFor: "Industry trend briefings, CTO perspectives & market reports",
    accent: "#818cf8",
    features: ["Executive takeaway box", "Distraction-free prose", "Related articles shelf"],
  },
];

export const BLOG_INDEX_TEMPLATES: BlogIndexTemplateMeta[] = [
  {
    id: "classic-grid",
    name: "Classic 3-Column Grid",
    badge: "Current Default",
    tagline: "Clean uniform 3-column dark cards with date & read-time strip.",
    bestFor: "Balanced showcase across all recent posts",
    accent: "#00beff",
  },
  {
    id: "magazine-featured",
    name: "Featured Spotlight + Magazine Grid",
    badge: "Editorial",
    tagline: "Wide hero lead article paired with interactive category filter tabs & cards.",
    bestFor: "Highlighting flagship stories while letting visitors filter topics",
    accent: "#38bdf8",
  },
  {
    id: "editorial-stream",
    name: "Executive Editorial Stream",
    badge: "Reader-First",
    tagline: "Rich horizontal list rows with category pills, full excerpts & tags.",
    bestFor: "High-scannability technical & news-driven publication hubs",
    accent: "#10b981",
  },
];

export interface GeneratorCategoryQuestion {
  key: string;
  label: string;
  options: Array<{ value: string; label: string; hint: string }>;
}

export interface GeneratorCategoryConfig {
  id: string;
  label: string;
  description: string;
  devToTag: string;
  searchQueries: string[];
  suggestedTopics: string[];
  defaultTags: string[];
  domainQuestion: GeneratorCategoryQuestion;
}

export const GENERATOR_CATEGORIES: GeneratorCategoryConfig[] = [
  {
    id: "AI & Automation",
    label: "AI & Automation",
    description: "AI agents, enterprise workflows, RAG systems & vertical AI operations.",
    devToTag: "ai",
    searchQueries: [
      "enterprise AI agents workflow automation",
      "retrieval augmented generation production engineering",
    ],
    suggestedTopics: [
      "Building Reliable Enterprise AI Agents Beyond Simple Chatbots",
      "RAG vs Fine-Tuning: Selecting the Right Architecture for Business Data",
      "Automating Customer Operations Without Losing Human Oversight",
      "Reducing LLM Inference Latency and Cost in Production Apps",
      "AI Guardrails, Evaluation Pipelines & Enterprise Data Privacy",
    ],
    defaultTags: ["AI Automation", "Enterprise AI", "Workflow Engineering", "LLM Systems"],
    domainQuestion: {
      key: "domainAnswer",
      label: "Primary AI Implementation Goal?",
      options: [
        {
          value: "Operational Cost Reduction & Workflow Speed",
          label: "Operational Speed & Cost Reduction",
          hint: "Focus on back-office automation, routing & ROI metrics",
        },
        {
          value: "Private Data Retrieval & Guardrails",
          label: "Private Knowledge & Guardrails",
          hint: "Focus on secure RAG, access controls & hallucination prevention",
        },
        {
          value: "Customer Experience & Support Triage",
          label: "Customer Experience & Support",
          hint: "Focus on response quality, omnichannel handoff & CSAT",
        },
        {
          value: "Engineering & Product Velocity",
          label: "Engineering & Product Velocity",
          hint: "Focus on eval harnesses, observability & model orchestration",
        },
      ],
    },
  },
  {
    id: "Shopify Plus",
    label: "Shopify Plus",
    description: "Headless storefronts, Checkout Extensibility, Functions & global D2C scale.",
    devToTag: "shopify",
    searchQueries: [
      "Shopify Plus checkout extensibility functions ecommerce",
      "headless ecommerce Hydrogen Core Web Vitals Shopify",
    ],
    suggestedTopics: [
      "Shopify Checkout Extensibility & Functions: Migrating Safely from Scripts",
      "Headless Shopify Hydrogen vs Optimized Dawn Liquid Storefronts",
      "Scaling Shopify Plus for International Multi-Currency & B2B Wholesale",
      "Cutting Third-Party App Bloat to Hit Sub-2s Mobile LCP on Shopify",
      "Integrating ERP, WMS & Subscription Flows cleanly with Shopify APIs",
    ],
    defaultTags: ["Shopify Plus", "E-Commerce", "Checkout Optimization", "Headless"],
    domainQuestion: {
      key: "domainAnswer",
      label: "Primary Storefront Priority?",
      options: [
        {
          value: "Checkout Conversion & Average Order Value",
          label: "Checkout Conversion & AOV",
          hint: "Extensible checkout UI blocks, upsells & payment friction removal",
        },
        {
          value: "Mobile Speed & Core Web Vitals",
          label: "Mobile Speed & Core Web Vitals",
          hint: "Liquid hygiene, INP reduction & script governance",
        },
        {
          value: "B2B Wholesale & Multi-Region Markets",
          label: "B2B & Multi-Region Markets",
          hint: "Custom price lists, tax duties & catalog localization",
        },
        {
          value: "ERP Integration & Custom App Architecture",
          label: "ERP Sync & Custom Apps",
          hint: "GraphQL webhooks, inventory accuracy & fulfillment resilience",
        },
      ],
    },
  },
  {
    id: "Web Engineering",
    label: "Web Engineering",
    description: "Next.js, React, Node.js, Laravel, scalable APIs & clean architecture.",
    devToTag: "webdev",
    searchQueries: [
      "Next.js React Server Components web performance architecture",
      "Node.js API scalability caching database performance",
    ],
    suggestedTopics: [
      "Server Components vs Client State: Structuring Fast Modern Web Apps",
      "Designing High-Throughput APIs with Edge Caching & Database Pools",
      "Monolith vs Modular Services for Fast-Growing SaaS Engineering Teams",
      "Preventing Hydration & Cumulative Layout Shift Bottlenecks in React",
      "Zero-Downtime Database Migrations and Blue-Green Deployments",
    ],
    defaultTags: ["Web Engineering", "Next.js", "Architecture", "Performance"],
    domainQuestion: {
      key: "domainAnswer",
      label: "Core Engineering Focus?",
      options: [
        {
          value: "Frontend Speed, SSR & Core Web Vitals",
          label: "Frontend Speed & SSR",
          hint: "Streaming, minimal hydration & predictable rendering",
        },
        {
          value: "Backend Scalability & Database Throughput",
          label: "Backend & Database Scale",
          hint: "Connection pooling, indexing, queues & caching tiers",
        },
        {
          value: "API Reliability & System Integrations",
          label: "API Reliability & Integrations",
          hint: "Idempotency, retries, webhooks & schema contracts",
        },
        {
          value: "Long-Term Codebase Maintainability",
          label: "Code Maintainability & DX",
          hint: "Modular boundaries, type safety & automated regression suites",
        },
      ],
    },
  },
  {
    id: "WordPress & WooCommerce",
    label: "WordPress & WooCommerce",
    description: "Block themes, enterprise security, WooCommerce speed & headless builds.",
    devToTag: "wordpress",
    searchQueries: [
      "WordPress WooCommerce performance block theme security",
      "headless WordPress Next.js scalability enterprise",
    ],
    suggestedTopics: [
      "Eliminating Plugin Bloat: Engineering Fast Custom WordPress Block Themes",
      "Scaling High-Traffic WooCommerce Checkout & Order Tables Safely",
      "Headless WordPress with Next.js: When It Makes Real Business Sense",
      "Enterprise WordPress Hardening, Object Caching & Zero-Downtime Backups",
      "Fixing Database Autoload & Query Bottlenecks on Growing WooCommerce Sites",
    ],
    defaultTags: ["WordPress", "WooCommerce", "CMS Performance", "Web Engineering"],
    domainQuestion: {
      key: "domainAnswer",
      label: "WordPress / WooCommerce Objective?",
      options: [
        {
          value: "Speed Optimization & Plugin Consolidation",
          label: "Speed & Plugin Consolidation",
          hint: "Object caching, clean Gutenberg blocks & fast TTFB",
        },
        {
          value: "High-Order-Volume WooCommerce Scaling",
          label: "High-Volume WooCommerce",
          hint: "HPOS tables, checkout responsiveness & payment uptime",
        },
        {
          value: "Security Hardening & Maintenance Governance",
          label: "Security & Uptime Governance",
          hint: "Role isolation, staged updates & automated integrity checks",
        },
        {
          value: "Headless CMS + Modern Frontend Delivery",
          label: "Headless WordPress + Next.js",
          hint: "Editorial ease paired with static/edge delivery performance",
        },
      ],
    },
  },
  {
    id: "Performance SEO",
    label: "Performance SEO",
    description: "Technical SEO, Core Web Vitals (INP/LCP), structured schema & AI search.",
    devToTag: "seo",
    searchQueries: [
      "technical SEO Core Web Vitals INP LCP structured data",
      "AI search generative engine optimization llms.txt indexing",
    ],
    suggestedTopics: [
      "Technical SEO Blueprint: Solving Crawl Budget, Canonicals & Index Bloat",
      "Improving Interaction to Next Paint (INP) on JavaScript-Heavy Websites",
      "AI Search & Answer Engine Visibility: Structuring Content for Citations",
      "Image Optimization, Metadata Hygiene & Zero-CLS Layout Patterns",
      "Dynamic Sitemaps, Robots Governance & Enterprise Migration Checklists",
    ],
    defaultTags: ["Technical SEO", "Core Web Vitals", "Search Growth", "Structured Data"],
    domainQuestion: {
      key: "domainAnswer",
      label: "Primary Growth & Search Objective?",
      options: [
        {
          value: "Core Web Vitals (LCP, INP & Zero CLS)",
          label: "Core Web Vitals & Speed",
          hint: "Sub-second rendering, asset budgets & zero layout shifts",
        },
        {
          value: "Technical Crawlability, Canonicals & Sitemaps",
          label: "Crawlability & Indexation",
          hint: "Clean canonical chains, robots directives & XML sitemaps",
        },
        {
          value: "AI Search & Entity Schema Authority",
          label: "AI Search & Structured Schema",
          hint: "JSON-LD entity clarity & citation-ready editorial formatting",
        },
        {
          value: "Site Redesign Migration Without Traffic Loss",
          label: "Traffic-Safe Site Migrations",
          hint: "301 parity, URL mapping & post-launch audit automation",
        },
      ],
    },
  },
  {
    id: "E-Commerce",
    label: "E-Commerce",
    description: "Omnichannel retail, conversion engineering, payments & retention architecture.",
    devToTag: "ecommerce",
    searchQueries: [
      "ecommerce conversion optimization checkout mobile retention",
      "omnichannel commerce personalization logistics technology",
    ],
    suggestedTopics: [
      "Reducing Mobile Checkout Friction Without Adding Risk or Maintenance Debt",
      "Designing High-Trust Product Pages for Health, Supplement & B2C Brands",
      "Real-Time Inventory Sync Across Storefront, Warehouse & Marketplace Channels",
      "Composable vs Unified Commerce: Making a Pragmatic Platform Call",
      "Subscription Retention Architecture and Smart Replenishment Workflows",
    ],
    defaultTags: ["E-Commerce", "Conversion UX", "Retail Tech", "Digital Commerce"],
    domainQuestion: {
      key: "domainAnswer",
      label: "Key Commerce Growth Lever?",
      options: [
        {
          value: "PDP & Mobile Checkout Conversion Rate",
          label: "PDP & Checkout Conversion",
          hint: "Trust signals, fast cart drawers & frictionless payment flows",
        },
        {
          value: "Omnichannel Inventory & Fulfillment Sync",
          label: "Inventory & Fulfillment Sync",
          hint: "Accurate stock across warehouses, retail & online channels",
        },
        {
          value: "Customer Retention & Subscription Revenue",
          label: "Retention & Subscriptions",
          hint: "Repeat buyer portals, loyalty workflows & email lifecycle",
        },
        {
          value: "Global Localization & Tax Compliance",
          label: "Global Multi-Market Expansion",
          hint: "Localized pricing, fast edge caching & regional payments",
        },
      ],
    },
  },
  {
    id: "Cloud & DevOps",
    label: "Cloud & DevOps",
    description: "CI/CD reliability, cloud cost efficiency, observability & resilient scaling.",
    devToTag: "devops",
    searchQueries: [
      "cloud architecture FinOps cost optimization Kubernetes serverless",
      "CI CD observability reliability zero downtime deployment",
    ],
    suggestedTopics: [
      "Cloud FinOps Playbook: Cutting Wasted Compute Without Risking Uptime",
      "Serverless vs Managed Containers for Predictable Web Application Latency",
      "Observability Basics That Actually Speed Up Production Incident Recovery",
      "Designing Bulletproof CI/CD Pipelines with Automated Smoke & Security Gates",
      "Database High Availability, Backup Verification & Disaster Recovery Drills",
    ],
    defaultTags: ["Cloud Infrastructure", "DevOps", "FinOps", "Reliability"],
    domainQuestion: {
      key: "domainAnswer",
      label: "Primary Infrastructure Goal?",
      options: [
        {
          value: "Cloud Cost Governance & FinOps Efficiency",
          label: "Cloud Cost Efficiency",
          hint: "Right-sizing compute, bandwidth hygiene & caching savings",
        },
        {
          value: "Zero-Downtime CI/CD & Release Safety",
          label: "CI/CD & Release Safety",
          hint: "Preview deploys, automated QA gates & instant rollbacks",
        },
        {
          value: "Observability, Tracing & Alert Hygiene",
          label: "Observability & Incident Speed",
          hint: "Actionable telemetry without noisy alert fatigue",
        },
        {
          value: "Security Compliance & Backup Resilience",
          label: "Security & Disaster Recovery",
          hint: "Secret rotation, WAF hardening & tested restore SLAs",
        },
      ],
    },
  },
  {
    id: "UI/UX & Product Design",
    label: "UI/UX & Product Design",
    description: "Design systems, accessible conversion UI, motion performance & UX audits.",
    devToTag: "design",
    searchQueries: [
      "UI UX design systems web accessibility conversion optimization",
      "interactive web motion performance layout shift user experience",
    ],
    suggestedTopics: [
      "Tokenized Design Systems That Speed Up Engineering and Marketing Teams",
      "Designing Motion-Rich Web Experiences Without Sacrificing 60fps Mobile Speed",
      "Fixing High-Dropoff Forms and Onboarding Flows with Behavioral UX Audits",
      "WCAG Accessibility Practices That Also Boost Search Rankings and Conversion",
      "Designing Mobile-First Navigation & Trust Flows for High-Ticket B2B",
    ],
    defaultTags: ["UI/UX Design", "Design Systems", "Conversion UX", "Accessibility"],
    domainQuestion: {
      key: "domainAnswer",
      label: "Primary Product Experience Target?",
      options: [
        {
          value: "Lead Generation & Landing Conversion Clarity",
          label: "Lead & Conversion Clarity",
          hint: "Scannable hierarchy, social proof & low-friction CTAs",
        },
        {
          value: "Scalable Tokenized Design Systems",
          label: "Scalable Design Systems",
          hint: "Consistent UI tokens across web app, admin & marketing sites",
        },
        {
          value: "Responsive Mobile & Touch Ergonomics",
          label: "Mobile-First Ergonomics",
          hint: "Thumb-zone navigation, readable scales & zero clipping",
        },
        {
          value: "Accessible High-Speed Interactive UI",
          label: "Accessible High-Speed Motion",
          hint: "Smooth transitions with zero CLS & full keyboard support",
        },
      ],
    },
  },
];

export const GENERATOR_AUDIENCES = [
  {
    value: "Founders, CEOs & Business Leaders",
    label: "Founders & Business Leaders",
    hint: "Focus on ROI, business risk, market shifts & strategic clarity",
  },
  {
    value: "CTOs, VPs & Engineering Leads",
    label: "CTOs & Engineering Leads",
    hint: "Focus on system architecture, trade-offs, TCO & reliability",
  },
  {
    value: "Full-Stack & Platform Developers",
    label: "Developers & Architects",
    hint: "Focus on implementation details, patterns & technical pitfalls",
  },
  {
    value: "E-Commerce & Digital Growth Managers",
    label: "E-Commerce & Growth Teams",
    hint: "Focus on conversion metrics, speed, SEO & buyer trust",
  },
] as const;

export const GENERATOR_FORMATS = [
  {
    value: "Executive Industry Briefing",
    label: "Industry News & Trend Briefing",
    hint: "Distills recent global shifts, what changed & strategic takeaways",
    readMinutesTarget: 5,
  },
  {
    value: "Technical Architecture Playbook",
    label: "Engineering Architecture Playbook",
    hint: "Deep dive on system design, benchmarks, comparisons & rollout",
    readMinutesTarget: 6,
  },
  {
    value: "Actionable Implementation Guide",
    label: "Step-by-Step Action Checklist",
    hint: "Practical phases, engineering checks, common traps & audit matrix",
    readMinutesTarget: 5,
  },
  {
    value: "Platform Decision & Buyer Guide",
    label: "Comparison & Decision Matrix",
    hint: "Side-by-side trade-offs, cost drivers & selection framework",
    readMinutesTarget: 6,
  },
] as const;

export const GENERATOR_TONES = [
  {
    value: "Pragmatic Practitioner",
    label: "Pragmatic Practitioner",
    hint: "Direct, candid engineering insights—zero marketing fluff",
  },
  {
    value: "Executive Analytical",
    label: "Executive & Analytical",
    hint: "Boardroom clarity backed by concrete technical reasoning",
  },
  {
    value: "Editorial Educational",
    label: "Clear Educational Journalism",
    hint: "Accessible structured explanations with real-world examples",
  },
] as const;

export function getCategoryConfig(categoryName: string): GeneratorCategoryConfig {
  const lower = categoryName.trim().toLowerCase();
  return (
    GENERATOR_CATEGORIES.find(
      (c) =>
        c.id.toLowerCase() === lower ||
        c.label.toLowerCase() === lower ||
        c.id.toLowerCase().includes(lower)
    ) ?? GENERATOR_CATEGORIES[0]
  );
}
