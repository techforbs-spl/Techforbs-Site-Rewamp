import type { ServicePortalConfig } from "../servicePortalTypes";

/* ============================================================================
   1. WEBSITE DEVELOPMENT (/services/web-development — 9 PDF Sections)
   ============================================================================ */
export const WEBSITE_DEVELOPMENT_PORTAL: ServicePortalConfig = {
  slug: "web-development",
  hero: {
    icon: "code",
    kickerTop: "FULL-STACK",
    kickerBottom: "WEB DEV",
    circledWord: "Website",
    titleSuffix: "development built to launch fast & scale cleanly",
    description:
      "From WordPress and custom PHP platforms to CakePHP, React.js, Angular, and Node.js applications — engineered with clean code, strong security, and proactive care.",
  },
  bottomCta: {
    prefix: "Planning a",
    accent: "high-performing",
    suffix: "website build?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "WORDPRESS",
      title: { prefix: "WordPress", accent: "development" },
      subtitle:
        "Bespoke editorial websites, Gutenberg block themes, and custom WooCommerce builds designed for fast publishing and clean Core Web Vitals.",
      cards: [
        {
          num: "01",
          title: "Custom block & ACF Pro builds",
          text: "Maintainable WordPress architectures structured cleanly without fragile visual-builder markup bloat.",
        },
        {
          num: "02",
          title: "Role-gated editorial publishing",
          text: "Structured content models and flexible pattern libraries so marketing teams ship pages independently.",
        },
        {
          num: "03",
          title: "Clean API & CRM connectivity",
          text: "Reliable REST/webhook wiring for lead capture, CRM routing, multi-language content, and search indexing.",
        },
        {
          num: "04",
          title: "Hardened & update-ready core",
          text: "Version-controlled templates, staged plugin updates, and minimal frontend payload delivery.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "CUSTOM SITES",
      title: { prefix: "Custom", accent: "website development" },
      subtitle:
        "Tailor-made brand sites, SaaS marketing engines, and web portals architected around your conversion funnel and operational workflows.",
      rows: [
        {
          step: "01",
          title: "Wireframe & technical specification",
          text: "Audit user journeys, URL taxonomy, and integration contracts before writing a line of production code.",
        },
        {
          step: "02",
          title: "Pixel-accurate responsive UI",
          text: "Fluid layouts engineered across desktop, tablet, and mobile viewports with crisp typography and accessible contrast.",
        },
        {
          step: "03",
          title: "Modular component codebases",
          text: "Reusable sections, design tokens, and schema markup structured for multi-year scalability.",
        },
        {
          step: "04",
          title: "Technical SEO & analytics readiness",
          text: "Clean semantic HTML, OpenGraph metadata, GA4 event hooks, and zero broken routes at launch.",
        },
        {
          step: "05",
          title: "Staging verification & zero-downtime go-live",
          text: "DNS cutover planning, SSL checks, 301 redirect verification, and post-launch monitoring.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "PHP BACKENDS",
      title: { prefix: "PHP", accent: "development" },
      subtitle:
        "Modern OOP PHP 8+ backends powering high-throughput portals, multi-tenant dashboards, and legacy PHP modernization.",
      items: [
        {
          title: "Clean OOP PHP 8.2+ services",
          text: "Strict typing, Composer dependency management, PSR-12 standards, and predictable service layers.",
          value: "Readable, testable backend logic that internal teams can extend cleanly.",
        },
        {
          title: "Legacy PHP upgrades & refactoring",
          text: "Safely migrate aging PHP 5/7 codebases to supported PHP 8+ runtimes without halting live operations.",
          value: "Immediate security compliance and sharper server response times.",
        },
        {
          title: "Custom database & query tuning",
          text: "Normalized MySQL/PostgreSQL schemas, prepared statements, indexed lookups, and query profiling.",
          value: "Sub-50ms server responses even as customer tables scale past millions of rows.",
        },
        {
          title: "Enterprise security hardening",
          text: "CSRF protection, role-based access control, parameterized SQL, and encrypted token storage.",
          value: "Lower operational risk across regulated client portals and transactional apps.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "CAKEPHP MVC",
      title: { prefix: "CakePHP", accent: "development" },
      subtitle:
        "Rapid convention-driven application engineering, ORM modeling, and long-term upgrades on the CakePHP framework.",
      cards: [
        {
          title: "Custom CakePHP web apps",
          text: "Rapid feature delivery using CakePHP MVC conventions, clean ORM associations, and modular plugins.",
        },
        {
          title: "Version 3.x / 4.x to 5.x upgrades",
          text: "Structured version migrations eliminating deprecated APIs while keeping business rules intact.",
        },
        {
          title: "RESTful API & auth endpoints",
          text: "JWT/token authentication, granular permission policies, and documented endpoints for web and mobile clients.",
        },
        {
          title: "Automated PHPUnit test suites",
          text: "Regression protection over core billing, reporting, and workflow controllers before every release.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "REACT UI",
      title: { prefix: "React.js", accent: "development" },
      subtitle:
        "Interactive interfaces, Next.js hybrid SSR/SSG builds, and reactive state systems that deliver near-instant perceived speed.",
      baselineHeader: "Monolithic Page Reloads",
      targetHeader: "TechForbs React.js / Next.js",
      rows: [
        {
          dim: "Navigation & Rendering",
          baseline: "Full document reloads between every user step",
          target: "Hybrid SSR/ISR streaming & instant client transitions",
        },
        {
          dim: "Component Reusability",
          baseline: "Copy-pasted templates drifting across routes",
          target: "Typed TypeScript UI system with single-source props",
        },
        {
          dim: "State & Data Sync",
          baseline: "Fragile jQuery DOM selectors & race conditions",
          target: "Predictable async queries, optimistic UI & caching",
        },
        {
          dim: "SEO & Social Sharing",
          baseline: "Empty client shells harming crawlability",
          target: "Server-rendered semantic HTML & dynamic metadata",
        },
        {
          dim: "Core Web Vitals",
          baseline: "High INP lag and heavy script waterfalls",
          target: "Route-level code splitting & sub-second LCP",
        },
      ],
    },
    {
      id: "section-06",
      formation: "sticky-solutions",
      kicker: "ANGULAR APPS",
      title: { prefix: "Angular", accent: "development" },
      subtitle:
        "TypeScript-strict enterprise portals, complex form workflows, and real-time analytics dashboards engineered on modern Angular.",
      secondaryParagraph:
        "Structured module boundaries, RxJS reactive streams, and predictable dependency injection keep large multi-team web platforms maintainable for years.",
      items: [
        {
          title: "Modular standalone architecture",
          text: "Lazy-loaded feature domains, clean shared UI libraries, and disciplined strict TypeScript contracts.",
        },
        {
          title: "Reactive RxJS state & live tables",
          text: "Debounced search, server-side pagination, live WebSocket streams, and complex multi-tab forms.",
        },
        {
          title: "Enterprise auth & route guards",
          text: "SSO/OAuth2 integration, role-based navigation guards, and silent refresh token interception.",
        },
        {
          title: "Legacy AngularJS modernization",
          text: "Incremental upgrade paths moving aging portals onto modern Angular with zero business disruption.",
        },
      ],
    },
    {
      id: "section-07",
      formation: "editorial-tracks",
      kicker: "NODE.JS APIS",
      title: { prefix: "Node.js", accent: "development" },
      subtitle:
        "Event-driven APIs, real-time microservices, and high-concurrency backend engines built with Node.js, Express, and NestJS.",
      tracks: [
        {
          title: "High-throughput APIs",
          text: "Typed REST and GraphQL services in NestJS or Express backed by strict schema validation, rate limiting, and OpenAPI docs so frontend and mobile apps stay cleanly decoupled.",
        },
        {
          title: "Real-time & worker queues",
          text: "Event-driven Redis and BullMQ job pipelines paired with resilient WebSocket streams and idempotent webhook listeners handling high-concurrency traffic without drops.",
        },
        {
          title: "Cloud & database ops",
          text: "Docker-ready Node runtimes connected to PostgreSQL and MongoDB with Prisma/TypeORM migrations, structured logging, health probes, and clean APM telemetry.",
        },
      ],
    },
    {
      id: "section-08",
      formation: "check-split",
      kicker: "SITE CARE",
      title: { prefix: "Website", accent: "maintenance" },
      subtitle:
        "Proactive monitoring, staging-verified dependency updates, and security hardening that keep your production site fast and resilient.",
      items: [
        {
          title: "Staging-first patch cycles",
          text: "Security patches, framework upgrades, and composer/npm dependencies tested in isolated staging before production rollout.",
        },
        {
          title: "24/7 uptime & error telemetry",
          text: "Continuous synthetic endpoint checks, SSL certificate tracking, and sub-15-minute server error triage.",
        },
        {
          title: "Encrypted daily off-site backups",
          text: "Automated rolling off-server snapshots with verified instant recovery protection so nothing is ever at risk.",
        },
        {
          title: "Speed & hygiene audits",
          text: "Routine database cleanup, asset compression checks, and Core Web Vitals verification after every deployment.",
        },
      ],
    },
    {
      id: "section-09",
      formation: "ledger-rows",
      kicker: "REFINEMENTS",
      title: { prefix: "Website", accent: "customization" },
      subtitle:
        "Targeted upgrades to existing sites — new landing sections, third-party embeds, checkout flows, and layout modernization without a full rebuild.",
      rows: [
        {
          idx: "01",
          title: "UI/UX & layout refinements",
          text: "Refresh key landing templates, mega-menus, mobile drawers, and typography consistency inside your active stack.",
          spec: "CSS · REACT · BLADE",
        },
        {
          idx: "02",
          title: "Custom interactive calculators & forms",
          text: "Multi-step quote builders, dynamic pricing sliders, conditional validations, and CRM submission wiring.",
          spec: "CONVERSION TOOLS",
        },
        {
          idx: "03",
          title: "Third-party embeds & tracking hygiene",
          text: "Cleanly integrate CRM forms, booking widgets, analytics consent banners, and chat widgets without slowing LCP.",
          spec: "ZERO-BLOAT INTEGRATIONS",
        },
        {
          idx: "04",
          title: "Feature extension on live codebases",
          text: "Add dashboards, gated resource libraries, or localization layers onto existing PHP, Node, or CMS builds.",
          spec: "GIT WORKFLOW",
        },
      ],
    },
  ],
};

/* ============================================================================
   10. IT CONSULTATION (/services/it-consultation — 5 PDF Sections)
   ============================================================================ */
export const IT_CONSULTATION_PORTAL: ServicePortalConfig = {
  slug: "it-consultation",
  hero: {
    icon: "compass",
    kickerTop: "STRATEGIC",
    kickerBottom: "IT ADVISORY",
    circledWord: "IT Consultation",
    titleSuffix: "that turns complex technology choices into clear execution",
    description:
      "Architecture reviews, pragmatic technology roadmaps, vendor evaluation, and resilient cloud infrastructure planning aligned directly with business growth.",
  },
  bottomCta: {
    prefix: "Need a clear",
    accent: "technology roadmap",
    suffix: "for growth?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "IT ADVISORY",
      title: { prefix: "IT", accent: "consulting" },
      subtitle:
        "Objective engineering guidance that removes guesswork from platform selection, legacy risk, and delivery timelines.",
      cards: [
        {
          num: "01",
          title: "Current-state system diagnostics",
          text: "Audit repositories, hosting bottlenecks, third-party licenses, and maintainability debt across your stack.",
        },
        {
          num: "02",
          title: "Build vs. buy clarity",
          text: "Pragmatic comparison of SaaS tools, open-source platforms, and custom software so budget goes only where it creates edge.",
        },
        {
          num: "03",
          title: "Security & compliance readiness",
          text: "Identify exposed endpoints, credential hygiene gaps, and backup failure points early.",
        },
        {
          num: "04",
          title: "Executive & engineering alignment",
          text: "Translate technical trade-offs into clear budgets, milestones, and ROI projections stakeholders trust.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "TECH ROADMAP",
      title: { prefix: "Technology", accent: "strategy" },
      subtitle:
        "Phased digital roadmaps designed to take products cleanly from current bottlenecks to scalable multi-year architecture.",
      rows: [
        {
          step: "01",
          title: "Business goals & workload discovery",
          text: "Map revenue priorities, peak traffic events, team size, and operational constraints.",
        },
        {
          step: "02",
          title: "Stack & platform selection",
          text: "Evaluate React/Next.js, PHP/Laravel, Node.js, Shopify, or WordPress fit objectively.",
        },
        {
          step: "03",
          title: "Phased delivery milestones",
          text: "Sequence quick-win fixes first, followed by modular migrations with zero operational downtime.",
        },
        {
          step: "04",
          title: "Team capacity & governance planning",
          text: "Define coding standards, CI/CD gates, documentation habits, and ownership boundaries.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "BUSINESS OPS",
      title: { prefix: "Business", accent: "technology solutions" },
      subtitle:
        "Practical digital systems that eliminate manual spreadsheets, unify scattered tools, and accelerate daily workflows.",
      items: [
        {
          title: "Operations & ERP workflow mapping",
          text: "Bridge quoting, inventory, invoicing, and fulfillment workflows into cohesive digital pipelines.",
          value: "Hours saved weekly across sales, finance, and operations teams.",
        },
        {
          title: "Customer portal & self-service blueprint",
          text: "Design role-gated client dashboards for orders, support tickets, and documents.",
          value: "Reduced manual support load and sharper client retention.",
        },
        {
          title: "CRM & marketing stack consolidation",
          text: "Prune redundant overlapping SaaS subscriptions while ensuring clean data sync.",
          value: "Lower monthly software overhead with unified reporting.",
        },
        {
          title: "Automation & AI feasibility review",
          text: "Pinpoint high-ROI automation candidates before committing to custom engineering sprints.",
          value: "Measurable productivity lifts without speculative R&D spend.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "CODE AUDIT",
      title: { prefix: "Technical", accent: "consultation" },
      subtitle:
        "Hands-on architectural second opinions for active engineering teams facing scaling limits, slow queries, or tricky integrations.",
      cards: [
        {
          title: "Codebase & API design review",
          text: "Spot tight coupling, N+1 query loops, and brittle auth flows before production traffic surges.",
        },
        {
          title: "Database schema advisory",
          text: "Partitioning strategies, indexing plans, read replicas, and caching layers for heavy workloads.",
        },
        {
          title: "Migration risk mitigation",
          text: "Zero-data-loss cutover checklists for domain shifts, store migrations, and core upgrades.",
        },
        {
          title: "Launch & QA sign-off criteria",
          text: "Clear performance, accessibility, and rollback verification benchmarks prior to go-live.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "CLOUD OPS",
      title: { prefix: "IT infrastructure", accent: "recommendations" },
      subtitle:
        "Right-sized hosting, CDN edge routing, automated backups, and CI/CD pipelines tuned for speed and predictable cloud spend.",
      baselineHeader: "Ad-Hoc Single Server Setup",
      targetHeader: "TechForbs Cloud Blueprint",
      rows: [
        {
          dim: "Availability & Redundancy",
          baseline: "Single point of failure during traffic spikes",
          target: "Load-balanced runtime with health probes & failover",
        },
        {
          dim: "Deployment Workflow",
          baseline: "Manual FTP uploads with live outage risk",
          target: "Automated Git CI/CD with instant rollback",
        },
        {
          dim: "Edge Caching & WAF",
          baseline: "Unprotected origin serving static media slowly",
          target: "Global CDN edge caching, DDoS filtering & SSL",
        },
        {
          dim: "Backup & Recovery",
          baseline: "Manual local zips with slow restore times",
          target: "Automated encrypted off-site backups & tested RTO",
        },
        {
          dim: "Cloud Cost Hygiene",
          baseline: "Over-provisioned instances & idle resources",
          target: "Right-sized compute, storage tiers & budget alerts",
        },
      ],
    },
  ],
};

/* ============================================================================
   11. API & THIRD-PARTY INTEGRATIONS (/services/api-integrations — 5 PDF Sections)
   ============================================================================ */
export const API_INTEGRATIONS_PORTAL: ServicePortalConfig = {
  slug: "api-integrations",
  hero: {
    icon: "plug",
    kickerTop: "CONNECTED",
    kickerBottom: "API SYSTEMS",
    circledWord: "API",
    titleSuffix: "& third-party integrations engineered for reliable data sync",
    description:
      "Connect payment gateways, CRMs, ERPs, shipping carriers, and custom microservices cleanly — complete with idempotency, retries, and signature verification.",
  },
  bottomCta: {
    prefix: "Need reliable",
    accent: "API integrations",
    suffix: "across tools?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "PAYMENTS",
      title: { prefix: "Payment gateway", accent: "integration" },
      subtitle:
        "PCI-conscious Stripe, Razorpay, PayPal, Authorize.net, and subscription billing pipelines built with rock-solid webhook reconciliation.",
      cards: [
        {
          num: "01",
          title: "Tokenized multi-currency checkouts",
          text: "Cards, Apple Pay, Google Pay, UPI, and ACH integrated cleanly without sensitive card data touching your servers.",
        },
        {
          num: "02",
          title: "Verified async webhook listeners",
          text: "Cryptographic signature checks and idempotent state updates prevent duplicate charges or missed order statuses.",
        },
        {
          num: "03",
          title: "Recurring billing & proration",
          text: "Automated trials, plan upgrades, metered usage invoices, and dunning retry notifications.",
        },
        {
          num: "04",
          title: "Split payouts & refunds",
          text: "Marketplace Stripe Connect flows, partial refunds, tax hooks, and downloadable PDF receipts.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "SAAS APIS",
      title: { prefix: "Third-party", accent: "API integration" },
      subtitle:
        "Bi-directional sync with external SaaS platforms built to tolerate rate limits, network hiccups, and schema changes gracefully.",
      rows: [
        {
          step: "01",
          title: "CRM & lead pipelines",
          text: "Real-time field mapping for HubSpot, Salesforce, Zoho, and Pipedrive with deduplication.",
        },
        {
          step: "02",
          title: "Shipping, tax & logistics carriers",
          text: "Live rate calculation, address validation, and automated label generation with FedEx, UPS, DHL, and ShipStation.",
        },
        {
          step: "03",
          title: "OAuth2 & token lifecycle management",
          text: "Encrypted secret vaults, automatic token refresh, and scoped permission boundaries.",
        },
        {
          step: "04",
          title: "Rate-limit & exponential backoff queues",
          text: "Background worker retries with dead-letter alerts so bursts never drop customer payloads.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "CUSTOM APIS",
      title: { prefix: "Custom API", accent: "development" },
      subtitle:
        "Well-documented REST and GraphQL APIs linking your web apps, mobile apps, and external partner ecosystems cleanly.",
      items: [
        {
          title: "Versioned REST & GraphQL design",
          text: "Clean `/v1` resource contracts, strict request validation, and backward-compatible evolutions.",
          value: "Frontend and mobile teams ship faster against predictable schemas.",
        },
        {
          title: "Scoped API keys, JWT & HMAC auth",
          text: "Fine-grained scopes, tenant isolation, and signed webhooks for B2B partner integrations.",
          value: "Controlled partner access with auditable request logs.",
        },
        {
          title: "OpenAPI / Swagger documentation",
          text: "Interactive developer specifications and Postman collections exported alongside production code.",
          value: "Smooth internal onboarding and third-party partner activation.",
        },
        {
          title: "Sub-100ms caching & pagination",
          text: "Cursor pagination, Redis response caching, and field filtering under heavy dataset queries.",
          value: "Responsive apps paired with lower database compute costs.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "STORE SYNC",
      title: { prefix: "E-commerce", accent: "integrations" },
      subtitle:
        "Eliminate overselling and manual order entry across Shopify, WooCommerce, warehouses, accounting, and 3PL tools.",
      cards: [
        {
          title: "Real-time inventory sync",
          text: "Sync stock counts cleanly across storefronts, warehouses, and retail POS locations.",
        },
        {
          title: "3PL & WMS order routing",
          text: "Push paid orders automatically to fulfillment centers and sync tracking back to customers.",
        },
        {
          title: "Accounting & tax ledger sync",
          text: "Automated reconciliation into QuickBooks, Xero, NetSuite, and Avalara tax compliance.",
        },
        {
          title: "Marketplace & feed adapters",
          text: "Structured product catalog feeds for Google Merchant, Meta Commerce, and EDI partners.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "sticky-solutions",
      kicker: "ERP BRIDGES",
      title: { prefix: "Business application", accent: "integration" },
      subtitle:
        "Unify fragmented HR, finance, billing, and operational platforms into a dependable single source of truth.",
      secondaryParagraph:
        "We replace fragile copy-paste CSV exports with logged, alert-backed API bridges across your entire back-office software stack.",
      items: [
        {
          title: "ERP & NetSuite / SAP middleware",
          text: "Custom adapter layers syncing SKUs, B2B pricing tiers, purchase orders, and ledger records safely.",
        },
        {
          title: "Single sign-on & directory sync",
          text: "Unified identity management connecting Microsoft Entra ID, Google Workspace, and Okta.",
        },
        {
          title: "Legacy CSV / XML / SOAP bridges",
          text: "Wrap older supplier feeds and SFTP drops in clean modern JSON APIs for downstream apps.",
        },
        {
          title: "Observable sync dashboards",
          text: "Clear admin audit screens showing payload status, retry history, and one-click replay controls.",
        },
      ],
    },
  ],
};

/* ============================================================================
   12. CUSTOM SOFTWARE & WEB APPLICATIONS (/services/custom-software — 5 PDF Sections)
   ============================================================================ */
export const CUSTOM_SOFTWARE_PORTAL: ServicePortalConfig = {
  slug: "custom-software",
  hero: {
    icon: "layers",
    kickerTop: "TAILORED",
    kickerBottom: "WEB APPS",
    circledWord: "Custom Software",
    titleSuffix: "& web applications engineered around your exact workflows",
    description:
      "When off-the-shelf SaaS hits hard limits, we build modular React, PHP, and full-stack web applications tailored directly to your operations, users, and scale.",
  },
  bottomCta: {
    prefix: "Ready to build",
    accent: "custom software",
    suffix: "that scales?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "CUSTOM APPS",
      title: { prefix: "Custom web", accent: "application development" },
      subtitle:
        "Multi-role dashboards, client portals, booking platforms, and SaaS MVPs built cleanly around your proprietary rules.",
      cards: [
        {
          num: "01",
          title: "Domain-first product modeling",
          text: "Schemas, workflows, and permissions designed around your real business rules — never forced into generic templates.",
        },
        {
          num: "02",
          title: "Multi-tenant & role-based UI",
          text: "Distinct experiences for admins, operators, vendors, and customers behind strict permission gates.",
        },
        {
          num: "03",
          title: "Modular full-stack ownership",
          text: "Clean source repositories, environment configs, and documentation fully owned by your company.",
        },
        {
          num: "04",
          title: "Built for iterative releases",
          text: "Automated migrations, typed contracts, and staged rollout pipelines support rapid weekly product iterations.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "REACT APPS",
      title: { prefix: "React-based", accent: "applications" },
      subtitle:
        "Fast, state-resilient React and Next.js applications built for complex data grids, interactive workspaces, and SaaS dashboards.",
      rows: [
        {
          step: "01",
          title: "Typed TypeScript UI architecture",
          text: "Reusable design-system primitives guaranteeing visual and behavioral consistency across screens.",
        },
        {
          step: "02",
          title: "Optimistic data tables & filters",
          text: "Instant sorting, saved views, bulk actions, and server-backed search across large operational datasets.",
        },
        {
          step: "03",
          title: "Next.js SSR & API route orchestration",
          text: "Edge-cached public views paired with authenticated server-rendered application workspaces.",
        },
        {
          step: "04",
          title: "Automated E2E & component QA",
          text: "Regression-protected workflows keeping critical forms, exports, and permission flows dependable.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "PHP SYSTEMS",
      title: { prefix: "PHP-based", accent: "applications" },
      subtitle:
        "Dependable Laravel, CakePHP, and pure OOP PHP 8+ web software handling complex reporting, billing, and multi-user operations.",
      items: [
        {
          title: "Laravel & CakePHP architectures",
          text: "Structured MVC backends with queued jobs, scheduled cron tasks, PDF generation, and clean ORM layers.",
          value: "Rapid time-to-market supported by proven PHP ecosystems.",
        },
        {
          title: "High-integrity transactional SQL",
          text: "ACID-safe invoicing, ledger tracking, and multi-table joins tuned cleanly for MySQL and PostgreSQL.",
          value: "Zero drift across financial balances, inventory, and audit trails.",
        },
        {
          title: "Admin & operator control centers",
          text: "Custom back-office consoles for approvals, CSV/XLSX imports, notifications, and audit logs.",
          value: "Operations teams execute multi-step tasks in seconds instead of hours.",
        },
        {
          title: "Legacy PHP modernization",
          text: "Refactor monolithic procedural PHP apps cleanly into modern OOP modules with zero downtime.",
          value: "Longer software lifespan without disruptive rewrites.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "INTERNAL OPS",
      title: { prefix: "Business application", accent: "development" },
      subtitle:
        "Purpose-built internal tools, partner portals, CRM extensions, and dispatch systems engineered to match how your team actually works.",
      cards: [
        {
          title: "Custom CRM & pipeline tools",
          text: "Deal stages, SLA timers, quote generation, and territory assignments without per-seat SaaS bloat.",
        },
        {
          title: "Vendor & dealer portals",
          text: "Self-service ordering, tiered contract pricing, document exchange, and claim tracking.",
        },
        {
          title: "Field operations & scheduling",
          text: "Mobile-friendly dispatch boards, job checklists, photo capture, and digital customer sign-offs.",
        },
        {
          title: "Executive BI & automated reports",
          text: "Live margin dashboards, cohort summaries, and scheduled PDF/CSV report delivery.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "CUSTOM CART",
      title: { prefix: "Custom e-commerce", accent: "applications" },
      subtitle:
        "Complex B2B ordering engines, configurators, and headless storefronts when standard plug-and-play carts cannot model your logic.",
      baselineHeader: "Rigid Off-the-Shelf Carts",
      targetHeader: "TechForbs Custom E-commerce App",
      rows: [
        {
          dim: "Pricing & Quoting Logic",
          baseline: "Fixed retail prices; clumsy plugin hacks for B2B",
          target: "Account-specific contract tiers, volume breaks & RFQ flows",
        },
        {
          dim: "Product Configuration",
          baseline: "Capped variant combinations & static dropdowns",
          target: "Interactive multi-rule BOM/kit builders & live price rules",
        },
        {
          dim: "Checkout & Payment Terms",
          baseline: "Standard card checkout only",
          target: "PO numbers, Net-30 invoicing, partial deposits & multi-split",
        },
        {
          dim: "Back-Office Sync",
          baseline: "Fragile third-party CSV sync scripts",
          target: "Native ERP/WMS API events with real-time stock lock",
        },
        {
          dim: "Platform Ownership",
          baseline: "Stacked app fees & vendor lock-in",
          target: "Full IP control tailored to your growth trajectory",
        },
      ],
    },
  ],
};
