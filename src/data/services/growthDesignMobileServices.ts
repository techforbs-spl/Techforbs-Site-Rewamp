import type { ServicePortalConfig } from "../servicePortalTypes";

/* ============================================================================
   5. UI/UX DESIGN (/services/ui-ux-design — 6 PDF Sections)
   ============================================================================ */
export const UI_UX_DESIGN_PORTAL: ServicePortalConfig = {
  slug: "ui-ux-design",
  hero: {
    icon: "design",
    kickerTop: "UI/UX DESIGN",
    kickerBottom: "STUDIO",
    circledWord: "UI/UX",
    titleSuffix: "design built to guide attention & convert real users cleanly",
    description:
      "Strategic Website UI, native Mobile App UI/UX, intuitive user journeys, responsive design systems, simplified navigation, and conversion-focused interfaces.",
  },
  bottomCta: {
    prefix: "Ready to craft",
    accent: "high-converting",
    suffix: "user interfaces?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "WEB UI",
      title: { prefix: "Website", accent: "UI design" },
      subtitle:
        "Distinctive, modern web interfaces structured around clean typography hierarchies, modular grids, and production-ready Figma token systems.",
      cards: [
        {
          num: "01",
          title: "Bespoke Figma design systems",
          text: "Reusable component libraries with standardized spacing, contrast tokens, hover states, and grid specs.",
        },
        {
          num: "02",
          title: "Clarity-first visual hierarchy",
          text: "Intentional focal points that help visitors scan value propositions and product differentiators within seconds.",
        },
        {
          num: "03",
          title: "Developer-ready handoff specs",
          text: "Clean auto-layout frames, responsive constraints, SVG exports, and state annotations eliminating dev ambiguity.",
        },
        {
          num: "04",
          title: "Accessible contrast & states",
          text: "WCAG AA-conscious color pairings, keyboard focus rings, and readable body measures across dark and light surfaces.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "MOBILE UI",
      title: { prefix: "Mobile app", accent: "UI/UX design" },
      subtitle:
        "Thumb-friendly iOS and Android product experiences blending Human Interface and Material ergonomics with crisp brand polish.",
      rows: [
        {
          step: "01",
          title: "Frictionless onboarding & auth",
          text: "Fast biometric/social entry, progressive permissions, and clear empty-state guidance on first launch.",
        },
        {
          step: "02",
          title: "Ergonomic navigation & gestures",
          text: "Natural bottom tab ergonomics, intuitive swipe sheets, and spacious tap targets calibrated for real thumbs.",
        },
        {
          step: "03",
          title: "Focused micro-interactions",
          text: "Tactile transition cues, clear loading skeletons, and reassuring confirmation feedback across flows.",
        },
        {
          step: "04",
          title: "Interactive clickable prototypes",
          text: "Full-flow Figma prototypes ready for stakeholder walkthroughs and real-user testing prior to code.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "UX STRATEGY",
      title: { prefix: "User experience", accent: "design" },
      subtitle:
        "Research-grounded information architecture and simplified task flows that remove cognitive friction across dashboards, stores, and portals.",
      items: [
        {
          title: "Journey & task flow mapping",
          text: "Chart every screen transition, decision branch, and edge state before polishing pixels.",
          value: "Teams catch workflow bottlenecks early instead of mid-sprint.",
        },
        {
          title: "Wireframing & rapid validation",
          text: "Low- and mid-fidelity wireframes quickly prove layout clarity and information density.",
          value: "Faster stakeholder sign-off with zero visual rework waste.",
        },
        {
          title: "Complex form & SaaS simplification",
          text: "Progressive disclosure, clear field grouping, inline validation, and smart defaults for dense workflows.",
          value: "Higher task completion rates and fewer support tickets.",
        },
        {
          title: "WCAG usability discipline",
          text: "Meaningful error states, clear labeling, and logical keyboard reading order.",
          value: "Broader audience reach and stronger trust across enterprise buyers.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "RESPONSIVE",
      title: { prefix: "Responsive", accent: "web design" },
      subtitle:
        "Thoughtfully adapted breakpoints spanning 4K ultrawide monitors, laptops, tablets, and mobile devices without awkward wrapping or clipped UI.",
      cards: [
        {
          title: "Mobile-first priorities",
          text: "Primary actions, summaries, and readable controls adapt cleanly when desktop real estate narrows.",
        },
        {
          title: "Breakpoint component rules",
          text: "Defined grid transforms for comparison tables, mega-menus, cards, and multi-column splits.",
        },
        {
          title: "Touch & pointer parity",
          text: "Hover interactions have clear touch-tap equivalents with roomy spacing across small screens.",
        },
        {
          title: "Fluid typographic scales",
          text: "Balanced line lengths and clamp-friendly headline proportions keeping every viewport readable.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "NAVIGATION",
      title: { prefix: "Website navigation", accent: "optimization" },
      subtitle:
        "Clean mega-menus, logical grouping, and mobile drawers helping users and search bots reach key revenue pages in minimal clicks.",
      baselineHeader: "Cluttered Deep Menus",
      targetHeader: "TechForbs Structured IA",
      rows: [
        {
          dim: "Top-Level Taxonomy",
          baseline: "Overcrowded links with ambiguous labels",
          target: "Task-oriented categories matching buyer mental models",
        },
        {
          dim: "Dropdown & Mega-Menu UX",
          baseline: "Tall ungrouped lists without visual hierarchy",
          target: "Categorized multi-column panels with clear action CTAs",
        },
        {
          dim: "Mobile Drawer Flows",
          baseline: "Nested accordions hard to close on phones",
          target: "Clean progressive drill-down with persistent primary CTA",
        },
        {
          dim: "Discovery Depth",
          baseline: "Key service pages buried 4+ clicks deep",
          target: "Critical money pages reachable cleanly within 1–2 clicks",
        },
      ],
    },
    {
      id: "section-06",
      formation: "sticky-solutions",
      kicker: "CRO DESIGN",
      title: { prefix: "Conversion-focused", accent: "design" },
      subtitle:
        "Every headline angle, trust cue, CTA button, and form layout engineered deliberately around turning qualified traffic into booked calls and orders.",
      secondaryParagraph:
        "We pair sharp aesthetics with practical behavioral UX principles so design investments translate directly into measurable revenue lift.",
      items: [
        {
          title: "Above-the-fold value clarity",
          text: "Answer what you do, who it helps, and the exact next step inside the initial screen without clutter.",
        },
        {
          title: "Strategic social proof placement",
          text: "Anchor case studies, outcomes, ratings, and client logos directly adjacent to high-friction decision moments.",
        },
        {
          title: "Frictionless inquiry & checkout forms",
          text: "Trim unnecessary fields, sharpen button copy, and surface clear response SLAs alongside inputs.",
        },
        {
          title: "A/B testable modular page blocks",
          text: "Hero variations, comparison tables, and pricing layouts designed to test cleanly post-launch.",
        },
      ],
    },
  ],
};

/* ============================================================================
   6. DIGITAL MARKETING (/services/digital-marketing — 8 PDF Sections)
   ============================================================================ */
export const DIGITAL_MARKETING_PORTAL: ServicePortalConfig = {
  slug: "digital-marketing",
  hero: {
    icon: "megaphone",
    kickerTop: "FULL-FUNNEL",
    kickerBottom: "GROWTH",
    circledWord: "Digital Marketing",
    titleSuffix: "built on clean attribution, high-intent traffic & measurable ROI",
    description:
      "Data-backed Search Engine Optimization, Social Media Marketing, Google Ads, Facebook & Instagram Ads, LinkedIn growth, Content Marketing, and unified channel strategy.",
  },
  bottomCta: {
    prefix: "Ready to turn",
    accent: "digital marketing",
    suffix: "into pipeline?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "SEO GROWTH",
      title: { prefix: "Search engine", accent: "optimization (SEO)" },
      subtitle:
        "Compound high-intent organic traffic by pairing clean site architecture and entity-rich content with authoritative search authority.",
      cards: [
        {
          num: "01",
          title: "Commercial keyword & intent mapping",
          text: "Align service, comparison, and category pages to buyer-stage search demand rather than empty vanity volume.",
        },
        {
          num: "02",
          title: "On-page & topical clusters",
          text: "Internal linking architectures, clean header hierarchies, and semantic entities winning competitive SERPs.",
        },
        {
          num: "03",
          title: "Local & international SEO",
          text: "Google Business optimization, hreflang signals, and regional landing pages tailored cleanly.",
        },
        {
          num: "04",
          title: "Search Console telemetry tracking",
          text: "Monthly impression, CTR, cannibalization, and non-branded revenue tracking.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "SOCIAL MEDIA",
      title: { prefix: "Social media", accent: "marketing (SMM)" },
      subtitle:
        "Consistent brand voice, scroll-stopping creative calendars, and active community engagement building demand before buyers search.",
      rows: [
        {
          step: "01",
          title: "Channel positioning & content pillars",
          text: "Define recurring themes across proof, product education, behind-the-scenes, and cultural leadership.",
        },
        {
          step: "02",
          title: "Platform-native creative production",
          text: "Tailored carousels, short vertical video hooks, and crisp brand templates.",
        },
        {
          step: "03",
          title: "Publishing cadence & engagement",
          text: "Consistent scheduling alongside responsive community comments and DM routing.",
        },
        {
          step: "04",
          title: "Organic-to-paid signal sharing",
          text: "Feed top-performing organic hooks straight into paid amplification campaigns.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "GOOGLE ADS",
      title: { prefix: "Google", accent: "Ads" },
      subtitle:
        "Capture ready-to-buy search and shopping demand through disciplined campaign segmentation, negative keyword hygiene, and server-side conversion tracking.",
      items: [
        {
          title: "Search & Performance Max structure",
          text: "Granular ad groups matching high-margin services and curated Shopping feeds without wasted broad spend.",
          value: "Lower Cost-Per-Lead paired with cleaner lead quality.",
        },
        {
          title: "Negative keyword & placement pruning",
          text: "Weekly search-term audits strip irrelevant queries and low-quality display placements immediately.",
          value: "Budget focuses strictly on qualified buyer intent.",
        },
        {
          title: "Ad-to-landing-page message match",
          text: "Align headline promises, extensions, and dedicated landing views to raise Quality Scores.",
          value: "Lower CPC clicks and noticeably higher form/cart conversion rates.",
        },
        {
          title: "Enhanced conversion tracking",
          text: "Wire GA4, offline CRM qualified-lead imports, and revenue values cleanly.",
          value: "Smart bidding optimizes for real profit rather than empty clicks.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "FACEBOOK ADS",
      title: { prefix: "Facebook", accent: "advertising" },
      subtitle:
        "Full-funnel Meta acquisition, retargeting sequences, and Conversions API attribution scaling customer acquisition predictably.",
      cards: [
        {
          title: "Creative testing sprints",
          text: "Structured hook, angle, and static vs. video variations isolating winning ROAS creatives fast.",
        },
        {
          title: "Meta Conversions API (CAPI)",
          text: "Server-side event deduplication overcoming browser pixel blockers and iOS attribution gaps.",
        },
        {
          title: "Smart audience layering",
          text: "Balance broad Advantage+ discovery with crisp lookalikes and segmented cart/lead retargeting.",
        },
        {
          title: "MER & marginal CPA control",
          text: "Scale budgets cleanly only against verified store margin and qualified pipeline thresholds.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "editorial-tracks",
      kicker: "INSTAGRAM",
      title: { prefix: "Instagram", accent: "advertising" },
      subtitle:
        "Reels-first storytelling, Stories direct-response frames, and shoppable catalog ads built specifically for mobile visual feeds.",
      tracks: [
        {
          title: "Reels & UGC direct response",
          text: "Sub-3-second visual hooks and authentic creator narratives captioned crisply for muted mobile scrollers.",
        },
        {
          title: "Carousel & product showcase",
          text: "Swipeable comparison breakdowns and dynamic shoppable catalog cards engineered cleanly around product differentiators.",
        },
        {
          title: "Stories & DM capture funnels",
          text: "Tap-forward Stories creative paired with Click-to-DM and warm retargeting sequences protecting brand perception.",
        },
      ],
    },
    {
      id: "section-06",
      formation: "sticky-solutions",
      kicker: "LINKEDIN",
      title: { prefix: "LinkedIn", accent: "marketing" },
      subtitle:
        "Reach exact decision-makers by job title, industry, and company headcount using executive thought leadership and targeted Account-Based Ads.",
      secondaryParagraph:
        "We align executive organic posts with Sponsored Content, Lead Gen Forms, and retargeting sequences tailored to longer B2B buying cycles.",
      items: [
        {
          title: "Precision firmographic targeting",
          text: "Target C-suite, VPs, and technical directors inside verified target account lists cleanly.",
        },
        {
          title: "Executive & thought-leader ads",
          text: "Boost real founder and engineering insights for stronger feed authenticity than generic corporate banners.",
        },
        {
          title: "Lead Gen Form & CRM routing",
          text: "Pre-filled mobile forms synced straight into HubSpot/Salesforce with automated follow-ups.",
        },
        {
          title: "Cross-channel B2B retargeting",
          text: "Re-engage high-intent site visitors cleanly across LinkedIn Document Ads and case study proof.",
        },
      ],
    },
    {
      id: "section-07",
      formation: "check-split",
      kicker: "CONTENT LAB",
      title: { prefix: "Content", accent: "marketing" },
      subtitle:
        "Deep technical guides, comparison pages, and proof-driven case studies engineered to educate buyers and fuel search, email, and social.",
      items: [
        {
          title: "Bottom-of-funnel comparison assets",
          text: "Authoritative alternative pages, ROI calculators, and buyer guides converting high-intent evaluators.",
        },
        {
          title: "Proof-driven case studies",
          text: "Concrete before-and-after architecture breakdowns proving real execution credibility to technical stakeholders.",
        },
        {
          title: "Practitioner-depth SEO pillars",
          text: "Original, human-reviewed guides written with domain depth rather than generic surface-level filler.",
        },
        {
          title: "Multi-channel content atomization",
          text: "Break flagship pieces cleanly into LinkedIn carousels, newsletter digests, and ad-ready creative hooks.",
        },
      ],
    },
    {
      id: "section-08",
      formation: "ledger-rows",
      kicker: "GROWTH PLAN",
      title: { prefix: "Digital marketing", accent: "strategy" },
      subtitle:
        "Connect paid acquisition, organic growth, conversion UX, and retention into one accountable monthly growth operating system.",
      rows: [
        {
          idx: "01",
          title: "Channel-mix & CAC/LTV modeling",
          text: "Allocate budget dynamically between demand capture (Search) and demand creation (Meta/LinkedIn/Content).",
          spec: "UNIT ECONOMICS",
        },
        {
          idx: "02",
          title: "Clean server-side analytics & dashboards",
          text: "Unified Looker Studio reporting pulling real revenue, qualified SQLs, and blended MER into one view.",
          spec: "GA4 · LOOKER",
        },
        {
          idx: "03",
          title: "Bi-weekly experiment sprints",
          text: "Hypothesize, test creatives/landings, prune losers quickly, and document clear learnings every two weeks.",
          spec: "AGILE GROWTH",
        },
        {
          idx: "04",
          title: "Sales & retention feedback loops",
          text: "Sync lead quality notes from sales directly back into ad targeting, messaging, and SEO priorities.",
          spec: "REVENUE ALIGNMENT",
        },
      ],
    },
  ],
};

/* ============================================================================
   7. WEBSITE OPTIMIZATION (/services/website-optimization — 7 PDF Sections)
   ============================================================================ */
export const WEBSITE_OPTIMIZATION_PORTAL: ServicePortalConfig = {
  slug: "website-optimization",
  hero: {
    icon: "speed",
    kickerTop: "SPEED & SEO",
    kickerBottom: "LAB",
    circledWord: "Website Optimization",
    titleSuffix: "turning sluggish sites into sub-second growth engines",
    description:
      "Core Web Vitals speed engineering, technical SEO hygiene, deep audits, mobile responsiveness, broken-link cleanup, JSON-LD schema, and conversion optimization.",
  },
  bottomCta: {
    prefix: "Ready for faster",
    accent: "Core Web Vitals",
    suffix: "& rankings?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "PAGE SPEED",
      title: { prefix: "Website speed &", accent: "performance optimization" },
      subtitle:
        "Eliminate render bottlenecks across CSS, JavaScript, imagery, fonts, and caching so every landing page hits 90+ mobile speed targets.",
      cards: [
        {
          num: "01",
          title: "LCP & Critical CSS tuning",
          text: "Preload hero media, inline above-the-fold styles, and strip blocking stylesheets delaying initial paint.",
        },
        {
          num: "02",
          title: "INP & JS execution cleanup",
          text: "Defer third-party tags, split oversized bundles, and eliminate main-thread long tasks slowing taps.",
        },
        {
          num: "03",
          title: "CLS layout-shift eradication",
          text: "Reserve explicit aspect ratios on images, embeds, and webfont fallbacks for rock-solid visual stability.",
        },
        {
          num: "04",
          title: "Object cache, CDN & WebP/AVIF",
          text: "Configure Redis, full-page edge caching, Brotli compression, and responsive `srcset` image delivery.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "TECH SEO",
      title: { prefix: "SEO &", accent: "technical SEO" },
      subtitle:
        "Ensure Google and AI search crawlers discover, interpret, and rank your highest-value pages cleanly without canonical or crawl-budget leaks.",
      rows: [
        {
          step: "01",
          title: "Clean canonicals & duplicate pruning",
          text: "Resolve parameterized filter traps, trailing-slash splits, and competing archive pages.",
        },
        {
          step: "02",
          title: "XML sitemaps & robots.txt hygiene",
          text: "Auto-updated clean sitemaps exposing only canonical 200-status URLs cleanly.",
        },
        {
          step: "03",
          title: "Heading hierarchy & internal link equity",
          text: "Logical H1–H3 semantic nesting and contextual anchor links reinforcing commercial topic hubs.",
        },
        {
          step: "04",
          title: "Hreflang & international parity",
          text: "Verified bidirectional language/region signals preventing cross-market cannibalization.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "SITE AUDITS",
      title: { prefix: "Website", accent: "audits" },
      subtitle:
        "Line-by-line engineering, UX, security, and tracking audits prioritized squarely by revenue impact rather than automated checklist fluff.",
      items: [
        {
          title: "Code & asset waterfall profiling",
          text: "Trace slow SQL queries, oversized DOM trees, and redundant fonts across real device throttles.",
          value: "Know the exact 20% fixes delivering 80% of speed gains.",
        },
        {
          title: "Tracking & event integrity audit",
          text: "Uncover broken pixels, double-counted conversions, and missing GA4 funnel steps.",
          value: "Clean attribution decisions across ad and organic channels.",
        },
        {
          title: "UX & accessibility friction sweep",
          text: "Review mobile menus, contrast, form error clarity, and keyboard accessibility end-to-end.",
          value: "Broader accessibility compliance and lower bounce rates.",
        },
        {
          title: "Prioritized sprint action roadmap",
          text: "Ranked engineering tickets with effort vs. impact scores ready for immediate execution.",
          value: "Teams ship measurable fixes fast without guesswork.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "MOBILE UX",
      title: { prefix: "Mobile", accent: "optimization" },
      subtitle:
        "Over 70% of traffic arrives on smartphones — we tune touch responsiveness, sticky CTAs, font legibility, and 4G load payloads cleanly.",
      cards: [
        {
          title: "Thumb-zone CTA ergonomics",
          text: "Primary action buttons, cart drawers, and sticky nav controls sized cleanly for mobile reach.",
        },
        {
          title: "Mobile DOM & media sizing",
          text: "Serve phone-appropriate image breakpoints instead of shipping 2400px desktop assets over cellular networks.",
        },
        {
          title: "Fluid horizontal table & grid views",
          text: "Clean mobile card stacks and smooth horizontal overflow preventing page-wide pinch zoom.",
        },
        {
          title: "Form autofill & keyboard types",
          text: "Proper numeric, email, and tel input attributes speeding up mobile inquiry and checkout entry.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "LINK FIXES",
      title: { prefix: "Broken-link", accent: "fixing" },
      subtitle:
        "Eliminate silent 404 dead ends, redirect loops, and broken internal/asset references harming UX and bleeding link equity.",
      baselineHeader: "Unclean Site Link Graph",
      targetHeader: "TechForbs Clean Link Graph",
      rows: [
        {
          dim: "404 Dead Ends",
          baseline: "Orphaned campaign URLs dropping visitors onto errors",
          target: "Mapped 301 redirects restoring relevant destinations cleanly",
        },
        {
          dim: "Redirect Chains",
          baseline: "Multi-hop 301 → 302 → 301 chains slowing Googlebot",
          target: "Direct single-hop permanent 301 resolution",
        },
        {
          dim: "Mixed Content & Assets",
          baseline: "Broken SVGs, missing docs, or HTTP console warnings",
          target: "100% HTTPS verified internal links & media integrity",
        },
        {
          dim: "Continuous Guardrails",
          baseline: "Broken links discovered months later",
          target: "Scheduled crawl sweeps catching post-edit breaks fast",
        },
      ],
    },
    {
      id: "section-06",
      formation: "sticky-solutions",
      kicker: "SCHEMA LAB",
      title: { prefix: "Schema", accent: "implementation" },
      subtitle:
        "Rich JSON-LD structured data helping search engines extract pricing, reviews, FAQs, services, and organization authority cleanly.",
      secondaryParagraph:
        "Every JSON-LD graph is hand-validated against Google Rich Results Test and connected cleanly with `@id` entity references.",
      items: [
        {
          title: "Organization & LocalBusiness graph",
          text: "Unambiguous brand identity, HQ address, social profiles, and verified contact metadata.",
        },
        {
          title: "Service, Product & Offer markup",
          text: "Clear pricing ranges, availability status, and SKU attributes qualifying for enhanced SERP cards.",
        },
        {
          title: "FAQPage, Review & BreadcrumbList",
          text: "Structured breadcrumbs and verified Q&A entities increasing visual SERP footprint.",
        },
        {
          title: "Zero syntax errors in Search Console",
          text: "Clean CI/staging verification preventing malformed schema warnings on template updates.",
        },
      ],
    },
    {
      id: "section-07",
      formation: "check-split",
      kicker: "CRO TESTING",
      title: { prefix: "Conversion rate", accent: "optimization (CRO)" },
      subtitle:
        "Turn existing traffic into significantly more leads and orders using heatmaps, funnel drop-off forensics, and crisp page upgrades.",
      items: [
        {
          title: "Funnel & heatmap forensics",
          text: "Pinpoint exact fields, scroll drop-offs, and mobile layout friction costing qualified conversions via GA4 and session telemetry.",
        },
        {
          title: "Above-the-fold offer clarity",
          text: "Restructure headlines, primary CTAs, and proof positioning so buyers grasp value and next steps immediately.",
        },
        {
          title: "Checkout & inquiry streamlining",
          text: "Trim redundant inputs, sharpen inline guidance, and polish mobile form flows to maximize completions.",
        },
        {
          title: "Controlled iterative experiments",
          text: "Run disciplined hero, pricing, and landing layout tests validated cleanly against actual revenue conversions.",
        },
      ],
    },
  ],
};

/* ============================================================================
   8. EMAIL MARKETING (/services/email-marketing — 6 PDF Sections)
   ============================================================================ */
export const EMAIL_MARKETING_PORTAL: ServicePortalConfig = {
  slug: "email-marketing",
  hero: {
    icon: "mail",
    kickerTop: "EMAIL",
    kickerBottom: "AUTOMATION",
    circledWord: "Email Marketing",
    titleSuffix: "built for high deliverability, lifecycle automation & retention",
    description:
      "End-to-end campaign management, automated Klaviyo & HubSpot flows, modular newsletter design, segmented strategy, retention engines, and A/B optimization.",
  },
  bottomCta: {
    prefix: "Want predictable",
    accent: "email revenue",
    suffix: "every month?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "CAMPAIGNS",
      title: { prefix: "Email", accent: "campaign management" },
      subtitle:
        "Consistent, on-brand promotional and educational sends managed end-to-end from campaign calendar planning through clean QA.",
      cards: [
        {
          num: "01",
          title: "Monthly campaign roadmaps",
          text: "Coordinated send calendars aligned around product launches, seasonal promotions, and educational peaks.",
        },
        {
          num: "02",
          title: "Persuasive direct-response copy",
          text: "Punchy subject lines, preview hooks, and clear action-oriented messaging without clickbait fatigue.",
        },
        {
          num: "03",
          title: "Smart audience exclusions",
          text: "Target engaged cohorts cleanly while suppressing unengaged profiles and recent purchasers automatically.",
        },
        {
          num: "04",
          title: "Pre-send link, UTMs & render QA",
          text: "Verify dynamic personalization tags, UTM parameters, dark mode rendering, and inbox placement.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "AUTOMATION",
      title: { prefix: "Automated", accent: "email marketing" },
      subtitle:
        "Always-on behavioral sequences running inside Klaviyo, HubSpot, ActiveCampaign, or Mailchimp triggered dynamically by live user events.",
      rows: [
        {
          step: "01",
          title: "Welcome & lead-nurture series",
          text: "Educate new subscribers immediately, share core proof, and guide first conversions.",
        },
        {
          step: "02",
          title: "Browse, cart & checkout recovery",
          text: "Timed multi-step reminders surfaced dynamically based on viewed items and cart value tiers.",
        },
        {
          step: "03",
          title: "Post-purchase onboarding & upsells",
          text: "Order care guidance, review requests, replenishment reminders, and complementary cross-sells.",
        },
        {
          step: "04",
          title: "CRM pipeline & sunset automations",
          text: "B2B demo-followup sequences alongside automated list hygiene preserving sender domain reputation.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "NEWSLETTERS",
      title: { prefix: "Email", accent: "newsletter design" },
      subtitle:
        "Modular HTML/MJML templates crafted to render crisply across Apple Mail, Gmail, Outlook, and mobile dark modes.",
      items: [
        {
          title: "Reusable drag-and-drop modules",
          text: "Pre-built header, hero, product grid, testimonial, and CTA blocks speeding up future sends.",
          value: "Cohesive visual identity across every campaign without redesign overhead.",
        },
        {
          title: "Dark-mode & client-safe coding",
          text: "Tested typography weights, retina PNG/SVG fallbacks, and accessible button styling across clients.",
          value: "No clipped backgrounds or unreadable black-on-black dark-mode text.",
        },
        {
          title: "Fast-loading hybrid layouts",
          text: "Live crisp HTML text paired with compressed imagery so messages display clearly even with images off.",
          value: "Better spam scoring and instant readability on mobile connections.",
        },
        {
          title: "Clear visual hierarchy",
          text: "One unambiguous primary call-to-action supported by scannable copy blocks.",
          value: "Noticeably higher click-through rates from busy inboxes.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "STRATEGY",
      title: { prefix: "Email marketing", accent: "strategy" },
      subtitle:
        "Protect sender domain authority while building clean zero-party segments tailored to buyer lifecycle and frequency preferences.",
      cards: [
        {
          title: "SPF, DKIM & DMARC hardening",
          text: "Full domain authentication setup and dedicated sending subdomain warming for maximum inbox reach.",
        },
        {
          title: "RFM & intent segmentation",
          text: "Segment VIP repeat buyers, price-sensitive leads, and category browsers cleanly.",
        },
        {
          title: "High-converting capture popups",
          text: "Timed two-step forms collecting email, SMS, and preference tags seamlessly.",
        },
        {
          title: "Frequency & fatigue balancing",
          text: "Dialed cadence rules ensuring high revenue per send without driving spikes in unsubscribes.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "RETENTION",
      title: { prefix: "Customer retention", accent: "campaigns" },
      subtitle:
        "Turn one-time buyers and dormant B2B accounts into loyal repeat customers through timely VIP perks and win-back flows.",
      baselineHeader: "Single-Blast One-Off Promotions",
      targetHeader: "TechForbs Retention Engine",
      rows: [
        {
          dim: "Repeat Purchase Timing",
          baseline: "Random generic sale blasts regardless of buy date",
          target: "Predicted replenishment & usage-window nudges",
        },
        {
          dim: "VIP Recognition",
          baseline: "Top spenders treated identically to cold leads",
          target: "Exclusive early access & milestone appreciation tiers",
        },
        {
          dim: "Churn Prevention",
          baseline: "Silence until accounts vanish permanently",
          target: "90/120-day win-back sequences with tailored incentives",
        },
        {
          dim: "Margin Protection",
          baseline: "Blanket storewide coupons eroding profitability",
          target: "Targeted offers reserved strictly for slipping segments",
        },
      ],
    },
    {
      id: "section-06",
      formation: "sticky-solutions",
      kicker: "A/B TESTING",
      title: { prefix: "Email campaign", accent: "optimization" },
      subtitle:
        "Structured A/B testing across send times, offers, layouts, and flow branches driving steady gains in Revenue Per Recipient.",
      secondaryParagraph:
        "Beyond vanity open rates skewed by privacy pre-fetching, we optimize clicks, placed order rate, deliverability health, and list growth velocity.",
      items: [
        {
          title: "Flow split & time-delay tests",
          text: "Test discount vs. social-proof messaging and optimal delay intervals across cart and welcome flows.",
        },
        {
          title: "Placement & bounce diagnostics",
          text: "Monitor Google Postmaster domain health, spam complaints, and soft-bounce thresholds weekly.",
        },
        {
          title: "Click-map & CTA heat analysis",
          text: "Refine hero button placement, offer framing, and mobile fold visibility using real click distribution.",
        },
        {
          title: "Attributed revenue reporting",
          text: "Clean monthly breakdown comparing campaign vs. automated flow contribution cleanly.",
        },
      ],
    },
  ],
};

/* ============================================================================
   9. MOBILE APP DEVELOPMENT (/services/mobile-development — 3 PDF Sections)
   ============================================================================ */
export const MOBILE_DEVELOPMENT_PORTAL: ServicePortalConfig = {
  slug: "mobile-development",
  hero: {
    icon: "mobile",
    kickerTop: "MOBILE APP",
    kickerBottom: "STUDIO",
    circledWord: "Mobile App",
    titleSuffix: "development crafted for native fluidity & app-store growth",
    description:
      "Focused mobile engineering across custom iOS/Android & React Native apps, thumb-friendly Mobile UI/UX, and deep speed, battery, and store optimization.",
  },
  bottomCta: {
    prefix: "Building a",
    accent: "native mobile",
    suffix: "app built to scale?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "MOBILE APPS",
      title: { prefix: "Custom mobile", accent: "app development" },
      subtitle:
        "Production iOS, Android, React Native, and Flutter applications engineered for offline resilience, secure APIs, and smooth store releases.",
      cards: [
        {
          num: "01",
          title: "Cross-platform & native builds",
          text: "Shared TypeScript/React Native or Flutter velocity paired cleanly with native Swift/Kotlin modules where hardware demands it.",
        },
        {
          num: "02",
          title: "Secure API & offline state sync",
          text: "Encrypted local persistence, biometric sign-in, and conflict-safe background sync when connectivity drops.",
        },
        {
          num: "03",
          title: "Push, payments & deep links",
          text: "FCM/APNs notifications, Apple/Google Pay, In-App Purchases, and universal deep links opening exact screens.",
        },
        {
          num: "04",
          title: "App Store & Play Console shipping",
          text: "CI/CD Fastlane/EAS builds, TestFlight beta pipelines, and smooth Apple/Google review compliance.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "split-mini-grid",
      kicker: "MOBILE UI/UX",
      title: { prefix: "Mobile application", accent: "UI/UX" },
      subtitle:
        "Intuitive gesture-driven mobile interfaces tailored specifically for small screens, effortless onboarding, and crisp 60fps transitions.",
      cards: [
        {
          title: "iOS HIG & Material fidelity",
          text: "Familiar platform navigation conventions paired with bespoke visual polish so users need zero learning curve.",
        },
        {
          title: "Ergonomic thumb-zone controls",
          text: "Primary actions, bottom drawers, and swipe controls placed naturally within single-handed reach.",
        },
        {
          title: "Responsive tablet & notch layouts",
          text: "Safe-area insets, dynamic type sizing, and adaptive iPad/foldable screen grids.",
        },
        {
          title: "Micro-feedback & skeleton states",
          text: "Tactile haptic triggers, crisp shimmer loaders, and clean offline/empty screens maintaining momentum.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "sticky-solutions",
      kicker: "APP SPEED",
      title: { prefix: "Mobile app", accent: "optimization" },
      subtitle:
        "Eliminate frame drops, bloated binary sizes, slow cold starts, and silent crashes dragging down App Store ratings and retention.",
      secondaryParagraph:
        "We profile CPU/memory timelines on real mid-tier hardware cleanly so your app stays smooth across every supported OS generation.",
      items: [
        {
          title: "Cold-start & 60fps scroll profiling",
          text: "Optimize bundle initialization, image caching, and virtualized lists for instant launch feel.",
        },
        {
          title: "Binary size & battery footprint reduction",
          text: "Strip unused native assets, optimize media payloads, and eliminate wasteful background polling loops.",
        },
        {
          title: "Crash-free analytics & Sentry ops",
          text: "Full source-mapped stack traces, ANR tracking, and proactive alerts keeping crash-free rates above 99.8%.",
        },
        {
          title: "App Store Conversion (ASO) readiness",
          text: "Sharpen keyword metadata, crisp preview screenshots, and non-intrusive review prompts.",
        },
      ],
    },
  ],
};

/* ============================================================================
   13. AI & AUTOMATION (/services/ai-automation — 5 Sections matching Navbar)
   ============================================================================ */
export const AI_AUTOMATION_PORTAL: ServicePortalConfig = {
  slug: "ai-automation",
  hero: {
    icon: "bolt",
    kickerTop: "AI WORKFLOW",
    kickerBottom: "SYSTEMS",
    circledWord: "AI Automation",
    titleSuffix: "& agent workflows that eliminate repetitive manual ops",
    description:
      "Production n8n and Make workflows, custom AI agents, RAG knowledge systems, CRM/ERP synchronization, and observable guardrails engineered for reliability.",
  },
  bottomCta: {
    prefix: "Ready to ship reliable",
    accent: "AI workflows",
    suffix: "today?",
  },
  sections: [
    {
      id: "section-01",
      formation: "benefits-2x2",
      kicker: "WORKFLOWS",
      title: { prefix: "n8n & Make", accent: "workflow pipelines" },
      subtitle:
        "Event-driven automation connecting webhooks, CRMs, spreadsheets, Slack, and billing platforms with clean error recovery.",
      cards: [
        {
          num: "01",
          title: "End-to-end lead routing",
          text: "Capture, enrich, score, and route inbound inquiries in seconds with instant rep alerts.",
        },
        {
          num: "02",
          title: "Invoice & fulfillment triggers",
          text: "Automate quote approvals, contract generation, and onboarding portals straight from closed deals.",
        },
        {
          num: "03",
          title: "Self-hosted n8n privacy",
          text: "Deploy containerized n8n infrastructure inside your cloud VPC keeping sensitive payloads private.",
        },
        {
          num: "04",
          title: "Dead-letter retry alerts",
          text: "Structured logging and Slack/email escalation whenever external APIs fail or time out.",
        },
      ],
    },
    {
      id: "section-02",
      formation: "step-table",
      kicker: "AI AGENTS",
      title: { prefix: "Custom AI agents &", accent: "tool execution" },
      subtitle:
        "Purpose-built LLM workflows executing structured classification, drafting, data extraction, and multi-step tool calls cleanly.",
      rows: [
        {
          step: "01",
          title: "Structured JSON extraction",
          text: "Parse PDFs, invoices, RFPs, and support emails reliably into clean validated database schemas.",
        },
        {
          step: "02",
          title: "Human-in-the-loop approvals",
          text: "Stage sensitive customer replies, refunds, and records for 1-click team sign-off when confidence warrants.",
        },
        {
          step: "03",
          title: "Multi-tool API orchestration",
          text: "Query live order statuses, inventory, and calendars safely using scoped function tools.",
        },
        {
          step: "04",
          title: "Prompt evaluation & regression suites",
          text: "Automated golden datasets verify accuracy across prompt or model updates before deployment.",
        },
      ],
    },
    {
      id: "section-03",
      formation: "modular-geo",
      kicker: "RAG COPILOTS",
      title: { prefix: "RAG search &", accent: "knowledge copilots" },
      subtitle:
        "Ground AI responses strictly in your approved SOPs, product manuals, and live catalogs with source citations.",
      items: [
        {
          title: "Clean document ingestion pipelines",
          text: "Chunk, tag, and index Notion, Drive, PDFs, and help docs with automatic sync on edit.",
          value: "Answers stay current without manual re-uploads.",
        },
        {
          title: "Hybrid vector & keyword retrieval",
          text: "Combine pgvector semantic matching with exact SKU/code filters for precision recall.",
          value: "Accurate lookups even on part numbers and policy clauses.",
        },
        {
          title: "Strict source citations",
          text: "Every generated answer links directly to verified source sections minimizing hallucination risk.",
          value: "Teams trust AI outputs during customer support and onboarding.",
        },
        {
          title: "Role-scoped document permissions",
          text: "Respect user access roles so internal finance or HR docs never leak to unauthorized users.",
          value: "Enterprise governance aligned with compliance standards.",
        },
      ],
    },
    {
      id: "section-04",
      formation: "split-mini-grid",
      kicker: "CRM SYNC",
      title: { prefix: "CRM & back-office", accent: "synchronization" },
      subtitle:
        "Bridge disconnected marketing, sales, support, and operations tools automatically so data stays consistent everywhere.",
      cards: [
        {
          title: "Support triage & enrichment",
          text: "Summarize incoming tickets cleanly with customer LTV and order context attached automatically.",
        },
        {
          title: "Automated digest reporting",
          text: "Compile daily KPI, pipeline, and anomaly briefings into Slack and executive inboxes.",
        },
        {
          title: "Catalog & SEO content ops",
          text: "Generate structured product spec drafts from supplier sheets queued for human approval.",
        },
        {
          title: "Zero manual CSV bridges",
          text: "Retire error-prone copy-paste routines across finance, fulfillment, and CRM tools.",
        },
      ],
    },
    {
      id: "section-05",
      formation: "comparison-table",
      kicker: "GUARDRAILS",
      title: { prefix: "Production", accent: "AI guardrails" },
      subtitle:
        "Engineered with deterministic fallbacks, token cost caps, PII redaction, and clear observability instead of fragile prototypes.",
      baselineHeader: "Ad-Hoc Prompt Prototypes",
      targetHeader: "TechForbs Production AI",
      rows: [
        {
          dim: "Output Determinism",
          baseline: "Unparsed free text breaking downstream scripts",
          target: "Strict schema validation with deterministic fallback logic",
        },
        {
          dim: "Data Privacy",
          baseline: "Raw PII pasted across unmanaged accounts",
          target: "Zero-retention enterprise APIs & PII redaction layers",
        },
        {
          dim: "Cost Control",
          baseline: "Runaway retry loops & oversized context prompts",
          target: "Tiered model routing, caching & hard rate guardrails",
        },
        {
          dim: "Auditability",
          baseline: "Zero trace of why workflows misfired",
          target: "Full run traces, latency metrics & replay dashboards",
        },
      ],
    },
  ],
};
