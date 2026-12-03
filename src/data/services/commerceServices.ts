import type { ServicePortalConfig } from "../servicePortalTypes";

/* ============================================================================
   2. E-COMMERCE DEVELOPMENT (/services/ecommerce-development — 9 PDF Sections)
   ============================================================================ */
export const ECOMMERCE_DEVELOPMENT_PORTAL: ServicePortalConfig = {
  slug: "ecommerce-development",
  hero: {
    icon: "cart",
    kickerTop: "COMMERCE",
    kickerBottom: "SYSTEMS",
    circledWord: "E-commerce",
    titleSuffix: "development engineered for speed, high AOV & seamless checkout",
    description:
      "From WooCommerce, Shopify, and Shopify Plus to custom headless stores, risk-free migrations, high-converting carts, payment gateways, and ongoing store care.",
  },
  bottomCta: {
    prefix: "Ready to scale your",
    accent: "e-commerce",
    suffix: "conversion rate?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "WOOCOMMERCE",
      title: { prefix: "WooCommerce", accent: "development" },
      subtitle:
        "High-performance WooCommerce stores engineered cleanly on WordPress with lean templates, custom product logic, and fast checkout flows.",
      cards: [
        {
          num: "01",
          title: "Lightweight custom storefronts",
          text: "Speed-tuned WooCommerce product, archive, and cart templates built without bulky multipage plugins.",
        },
        {
          num: "02",
          title: "Subscriptions & B2B pricing rules",
          text: "Role-gated wholesale catalogs, dynamic bundle pricing, and recurring order schedules.",
        },
        {
          num: "03",
          title: "Custom plugins & HPOS readiness",
          text: "Built on High-Performance Order Storage so large SKU catalogs and order queries stay fast.",
        },
        {
          num: "04",
          title: "Global tax, shipping & multi-currency",
          text: "Clean regional tax rules, carrier rate tables, and localized currency switching.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "SHOPIFY",
      title: { prefix: "Shopify", accent: "development" },
      subtitle:
        "Conversion-focused Shopify storefronts built cleanly with Online Store 2.0 sections, Metaobjects, and native app restraint.",
      rows: [
        {
          step: "01",
          title: "Online Store 2.0 Liquid builds",
          text: "Flexible drag-and-drop sections across every template so merchandising teams launch campaigns fast.",
        },
        {
          step: "02",
          title: "Metaobject & filter architecture",
          text: "Structured collections, search facets, swatch logic, and rich product specification tabs.",
        },
        {
          step: "03",
          title: "Mobile-first PDP conversion layout",
          text: "Sticky buy bars, express wallets, social proof blocks, and clear shipping/return micro-copy.",
        },
        {
          step: "04",
          title: "Lean script & third-party app budget",
          text: "Replace heavy storefront apps with native Liquid/JS features to protect mobile conversion speed.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "SHOPIFY PLUS",
      title: { prefix: "Shopify Plus", accent: "development" },
      subtitle:
        "Scale high-GMV brands cleanly using Shopify Plus Checkout Extensibility, multi-market expansion stores, Flow automation, and B2B portals.",
      items: [
        {
          title: "Checkout UI Extensions & Functions",
          text: "Custom upsell widgets, bespoke shipping/discount rules, and branded validation directly inside Shopify Checkout.",
          value: "Higher AOV and custom promo rules with upgrade-safe Shopify stability.",
        },
        {
          title: "B2B on Shopify & wholesale gates",
          text: "Company profiles, Net payment terms, catalog price lists, and quantity increments managed in one backend.",
          value: "Unified D2C + B2B revenue operations without running parallel ERPs.",
        },
        {
          title: "Shopify Markets & multi-store expansion",
          text: "Localized storefronts, regional domains, duties estimation, and currency rounding per market.",
          value: "Confident international scaling without fragmented catalog management.",
        },
        {
          title: "Launchpad & Shopify Flow automation",
          text: "Automated flash-sale theming, fraud review holds, and high-value VIP customer tagging.",
          value: "Fewer peak-drop operational errors during BFCM and major releases.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "CUSTOM STORE",
      title: { prefix: "Custom e-commerce", accent: "development" },
      subtitle:
        "Headless Next.js storefronts, custom PHP/Node commerce platforms, and interactive 3D/BOM configurators built when standard templates fall short.",
      cards: [
        {
          title: "Headless storefronts",
          text: "Edge-cached React/Next.js frontends coupled cleanly over Storefront GraphQL or WooCommerce APIs.",
        },
        {
          title: "Custom configurators & bundles",
          text: "Dynamic build-your-own kits, dimensional calculators, and live pricing previews.",
        },
        {
          title: "Multi-vendor marketplaces",
          text: "Vendor onboarding, split payouts, commission ledgers, and seller fulfillment portals.",
        },
        {
          title: "Proprietary ERP workflows",
          text: "Deep API synchronization directly with manufacturing schedules, serial tracking, and warehouses.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "STORE LAUNCH",
      title: { prefix: "Online store", accent: "development" },
      subtitle:
        "Complete store launches covering catalog taxonomy, merchandising UX, legal readiness, transactional emails, and analytics tracking.",
      baselineHeader: "Out-of-Box Store Template",
      targetHeader: "TechForbs Store Engineering",
      rows: [
        {
          dim: "Navigation & Discovery",
          baseline: "Shallow menus; cluttered unindexed filter URLs",
          target: "Intent-mapped mega-menus & SEO-safe faceted search",
        },
        {
          dim: "Product Detail Pages",
          baseline: "Generic blocks burying shipping, trust & variants",
          target: "Conversion hierarchy with crisp media, badges & sticky CTA",
        },
        {
          dim: "Analytics & Attribution",
          baseline: "Missing checkout events & broken pixel params",
          target: "Server-side GA4, Meta CAPI & enhanced purchase events",
        },
        {
          dim: "Performance on 4G Mobile",
          baseline: "3–5s hero stall under app scripts",
          target: "Sub-2s LCP, WebP sizing & zero layout shifts",
        },
        {
          dim: "Go-Live QA",
          baseline: "Untested coupon & shipping edge cases",
          target: "Full test-order matrix across devices & tax regions",
        },
      ],
    },
    {
      id: "section-06",
      formation: "sticky-solutions",
      kicker: "MIGRATIONS",
      title: { prefix: "E-commerce store", accent: "migration" },
      subtitle:
        "Re-platform cleanly between WooCommerce, Shopify, Magento, BigCommerce, and custom builds without losing orders, customer history, or search rankings.",
      secondaryParagraph:
        "Every product ID, meta attribute, customer record, and legacy URL slug is mapped and delta-synced cleanly right before DNS cutover.",
      items: [
        {
          title: "Full catalog, variant & customer transfer",
          text: "Automated ETL pipelines migrating SKUs, rich descriptions, order histories, and customer accounts cleanly.",
        },
        {
          title: "Exhaustive 301 redirect mapping",
          text: "Preserve years of organic backlink authority and paid landing URLs across old and new URL patterns.",
        },
        {
          title: "Delta sync prior to cutover",
          text: "Freeze window kept to minutes by running incremental order and inventory syncs right before launch.",
        },
        {
          title: "Post-migration crawl verification",
          text: "Immediate Search Console sitemap submission, structured-data validation, and 404 log monitoring.",
        },
      ],
    },
    {
      id: "section-07",
      formation: "editorial-tracks",
      kicker: "CART UX",
      title: { prefix: "Shopping cart", accent: "development" },
      subtitle:
        "Frictionless slide-out drawers, free-shipping progress bars, smart cross-sells, and persistent cart recovery designed to lift completed checkouts.",
      tracks: [
        {
          title: "Slide-out & full cart UX",
          text: "AJAX quantity edits without page reloads, paired with dynamic tier pricing, free-shipping progress bars, gift notes, and frictionless coupon UX.",
        },
        {
          title: "In-cart AOV boosters",
          text: "Tailored complimentary add-ons by SKU alongside optional shipping protection and transparent volume-savings prompts directly inside the cart drawer.",
        },
        {
          title: "Persistence & recovery",
          text: "Cross-device signed-in cart syncing, real-time pre-checkout inventory locks, and abandoned-cart webhooks routed cleanly to Klaviyo or HubSpot.",
        },
      ],
    },
    {
      id: "section-08",
      formation: "check-split",
      kicker: "PAYMENTS",
      title: { prefix: "Payment gateway", accent: "integration" },
      subtitle:
        "Global multi-currency payment acceptance, express wallets, BNPL, and webhook reconciliation built to minimize failed transactions.",
      items: [
        {
          title: "Cards, express wallets & BNPL",
          text: "Stripe, PayPal, Razorpay, Klarna, Afterpay, Apple Pay, and Google Pay seamlessly embedded inside mobile-first checkouts.",
        },
        {
          title: "Idempotent webhook reconciliation",
          text: "Cryptographically verified payment callbacks prevent dropped orders, stalled fulfillments, or duplicate charges.",
        },
        {
          title: "SCA, 3DS2 & fraud defense",
          text: "Clean AVS/CVV rules, automated 3D Secure verification, and high-risk order flags protecting revenue margin.",
        },
        {
          title: "Multi-currency & tax ledger sync",
          text: "Automated settlement mapping across regional currencies, partial refunds, and accounting software.",
        },
      ],
    },
    {
      id: "section-09",
      formation: "ledger-rows",
      kicker: "STORE CARE",
      title: { prefix: "E-commerce", accent: "maintenance" },
      subtitle:
        "Continuous peak-season store monitoring, app/plugin updates, checkout smoke tests, and rapid bug fixes keeping sales uninterrupted.",
      rows: [
        {
          idx: "01",
          title: "Daily checkout & webhook health verification",
          text: "Proactive alerts on gateway failures, email delivery hiccups, and stalled fulfillment webhooks.",
          spec: "REVENUE PROTECTION",
        },
        {
          idx: "02",
          title: "Safe extension & theme release cycles",
          text: "Staging-first testing across cart drawers, promo rules, and mobile checkouts before deploying updates.",
          spec: "STAGING QA",
        },
        {
          idx: "03",
          title: "Seasonal campaign & BFCM scaling",
          text: "Pre-sale load checks, promo banner scheduling, flash-sale inventory locks, and war-room support.",
          spec: "PEAK READINESS",
        },
        {
          idx: "04",
          title: "Continuous Core Web Vitals tuning",
          text: "Audit newly added marketing pixels and apps monthly so store speed never regresses silently.",
          spec: "SPEED SLA",
        },
      ],
    },
  ],
};

/* ============================================================================
   4. SHOPIFY SERVICES (/services/shopify-services — 8 PDF Sections)
   ============================================================================ */
export const SHOPIFY_SERVICES_PORTAL: ServicePortalConfig = {
  slug: "shopify-services",
  hero: {
    icon: "shopify",
    kickerTop: "SHOPIFY",
    kickerBottom: "SPECIALISTS",
    circledWord: "Shopify",
    titleSuffix: "engineering that launches crisp stores & lifts conversion rate",
    description:
      "End-to-end Shopify Store Development, OS 2.0 theme customization, custom Shopify apps, migrations, API integrations, Shopify Plus, speed tuning, and ongoing care.",
  },
  bottomCta: {
    prefix: "Planning a",
    accent: "Shopify Plus",
    suffix: "build or speedup?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "STORE SETUP",
      title: { prefix: "Shopify", accent: "store development" },
      subtitle:
        "Full Shopify builds structured from catalog taxonomy through OS 2.0 templating, shipping profiles, taxes, and conversion tracking.",
      cards: [
        {
          num: "01",
          title: "Online Store 2.0 foundation",
          text: "Modular Liquid sections across home, collection, product, and landing pages empowering fast campaigns.",
        },
        {
          num: "02",
          title: "Catalog, variant & metafield modeling",
          text: "Clean variant structures, size guides, spec tabs, and search-and-discovery facets.",
        },
        {
          num: "03",
          title: "Shipping, duties & payment readiness",
          text: "Configured zone rates, express wallets, Shopify Payments, and transactional notification templates.",
        },
        {
          num: "04",
          title: "CAPI, GA4 & pixel attribution",
          text: "Accurate Web Pixels API tracking across Meta, Google Ads, TikTok, and Klaviyo without duplicate firing.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "THEME DESIGN",
      title: { prefix: "Shopify", accent: "theme customization" },
      subtitle:
        "Transform Dawn or premium themes into bespoke brand storefronts without compromising Shopify update safety or Core Web Vitals.",
      rows: [
        {
          step: "01",
          title: "Figma-to-Liquid section engineering",
          text: "Pixel-accurate brand layouts built using clean CSS tokens and schema settings editable in Theme Editor.",
        },
        {
          step: "02",
          title: "Conversion-tuned PDP & collection blocks",
          text: "Color swatches, bundle selectors, sticky add-to-cart bars, and quick-view modals.",
        },
        {
          step: "03",
          title: "Slide-out cart drawer logic",
          text: "Live free-shipping progress bars, in-cart upsells, gift options, and instant quantity edits.",
        },
        {
          step: "04",
          title: "App-replacing native custom code",
          text: "Swap bloated monthly storefront apps for lean, built-in Liquid/Vanilla JS features.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "CUSTOM APPS",
      title: { prefix: "Custom Shopify", accent: "app development" },
      subtitle:
        "Private and public Shopify apps powered by Node.js/Remix, Polaris admin UIs, Shopify Functions, and App Bridge.",
      items: [
        {
          title: "Embedded Polaris Admin apps",
          text: "Manage complex bulk pricing, custom product feeds, or warehouse rules directly inside Shopify Admin.",
          value: "Teams operate entirely inside one familiar Shopify workspace.",
        },
        {
          title: "Shopify Functions & Checkout Extensions",
          text: "WASM-fast custom discount tiers, shipping method hiding, and in-checkout upsell components.",
          value: "Native checkout speed with tailored promotional logic.",
        },
        {
          title: "Custom fulfillment & label workflows",
          text: "Automate split-warehouse routing, custom packing slips, and courier webhook listeners.",
          value: "Lower fulfillment errors as daily order volume scales.",
        },
        {
          title: "Secure HMAC webhooks & Admin GraphQL",
          text: "Rate-limited GraphQL bulk operations paired with reliable background workers.",
          value: "High-volume catalog syncs that never drop updates.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "MIGRATIONS",
      title: { prefix: "Shopify", accent: "store migration" },
      subtitle:
        "Smooth migrations from WooCommerce, Magento, BigCommerce, Wix, or custom carts preserving SKU history, customers, and SEO equity.",
      cards: [
        {
          title: "Clean data mapping & ETL",
          text: "Migrate products, collections, images, customer profiles, reviews, and historical orders reliably.",
        },
        {
          title: "301 URL redirect preservation",
          text: "Protect high-ranking collection and product URLs with complete bulk redirect tables.",
        },
        {
          title: "Customer account reactivation UX",
          text: "Branded invite flows and clear onboarding helping returning buyers sign in cleanly on Shopify.",
        },
        {
          title: "Controlled cutover rehearsals",
          text: "Dry-run staging migrations ensuring zero surprises during DNS launch.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "API SYNC",
      title: { prefix: "Shopify API", accent: "integration" },
      subtitle:
        "Connect Shopify Admin and Storefront APIs cleanly with ERPs, 3PL warehouses, Klaviyo, HubSpot, and NetSuite/Xero accounting.",
      baselineHeader: "Manual CSV Exports & Silos",
      targetHeader: "TechForbs Shopify API Bridge",
      rows: [
        {
          dim: "Inventory Accuracy",
          baseline: "Delayed overnight spreadsheets causing oversells",
          target: "Event-driven multi-location GraphQL stock updates",
        },
        {
          dim: "ERP & Finance Sync",
          baseline: "Manual order & tax journal re-entry",
          target: "Automated ledger push to QuickBooks, Xero, or NetSuite",
        },
        {
          dim: "Customer & Loyalty Data",
          baseline: "Fragmented profiles across email, support & store",
          target: "Unified CRM, Klaviyo & Gorgias event sync",
        },
        {
          dim: "Rate Limit Resilience",
          baseline: "Dropped requests during flash sales",
          target: "Queued throttling obeying Shopify GraphQL cost buckets",
        },
      ],
    },
    {
      id: "section-06",
      formation: "sticky-solutions",
      kicker: "SHOPIFY PLUS",
      title: { prefix: "Shopify Plus", accent: "development" },
      subtitle:
        "Enterprise-grade capabilities for fast-scaling brands unlocking B2B wholesale, international Markets, Checkout Extensibility, and automation.",
      secondaryParagraph:
        "We structure multi-region governance cleanly so your team operates global D2C and B2B storefronts from one cohesive Plus organization.",
      items: [
        {
          title: "Custom Checkout Extensibility upgrades",
          text: "Migrate legacy checkout.liquid scripts to safe, high-converting Checkout UI Extensions cleanly.",
        },
        {
          title: "Dedicated B2B & wholesale catalogs",
          text: "Company-level payment terms, volume pricing tables, and quick reorder matrices natively inside Plus.",
        },
        {
          title: "Multi-region Markets & expansion stores",
          text: "Localized domains, currency rules, and translated storefronts synced from master catalog templates.",
        },
        {
          title: "Shopify Flow & Launchpad workflows",
          text: "Automate campaign theme switches, VIP gifting, fraud reviews, and low-stock ops.",
        },
      ],
    },
    {
      id: "section-07",
      formation: "editorial-tracks",
      kicker: "SPEED & CRO",
      title: { prefix: "Shopify", accent: "store optimization" },
      subtitle:
        "Eliminate render-blocking third-party app bloat, speed up mobile hero LCP, and refine UX chokepoints costing add-to-carts.",
      tracks: [
        {
          title: "Liquid & payload pruning",
          text: "Strip unused leftover app snippets inside theme.liquid, preload critical hero visuals, and audit blocking third-party scripts dragging mobile scores.",
        },
        {
          title: "PDP & cart CRO",
          text: "Clarify above-the-fold variant controls, delivery expectations, and trust badges while keeping slide-out cart upsells clean and uncluttered.",
        },
        {
          title: "SEO & collection hygiene",
          text: "Normalize filter canonicals, add clean Product and Breadcrumb JSON-LD schema, and strengthen internal links across revenue-driving collections.",
        },
      ],
    },
    {
      id: "section-08",
      formation: "ledger-rows",
      kicker: "STORE CARE",
      title: { prefix: "Shopify", accent: "maintenance" },
      subtitle:
        "Dedicated Shopify engineering support covering campaign releases, app updates, GitHub theme versioning, and monthly UX improvements.",
      rows: [
        {
          idx: "01",
          title: "GitHub-backed theme versioning",
          text: "Structured branch workflows across staging and preview themes so seasonal launches never overwrite live fixes.",
          spec: "VERSION CONTROL",
        },
        {
          idx: "02",
          title: "Campaign sections & promotional launches",
          text: "Rapid rollout of seasonal lookbooks, drop pages, countdown bars, and gift-with-purchase mechanics.",
          spec: "FAST TURNAROUND",
        },
        {
          idx: "03",
          title: "App conflict & deprecation upkeep",
          text: "Proactive migration ahead of Shopify API/Checkout deprecations and clean app audits.",
          spec: "API COMPLIANCE",
        },
        {
          idx: "04",
          title: "Continuous QA & conversion checks",
          text: "Regular mobile device sweeps, cart flow checks, and Lighthouse regression verification.",
          spec: "ALWAYS-ON SLA",
        },
      ],
    },
  ],
};
