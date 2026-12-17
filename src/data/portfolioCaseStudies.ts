import {
  PORTFOLIO_SHOWCASE_DATA,
  type PortfolioShowcaseItem,
} from "@/data/siteData";

export interface PortfolioCaseMetric {
  value: string;
  label: string;
}

export interface PortfolioCaseStudy {
  id: string;
  brand: string;
  headline: string;
  heroImage: string;
  aboutHeading: string;
  websiteUrl?: string;
  challengeHeading: string;
  challengeParagraphs: [string, string];
  country: string;
  industry: string;
  services: string[];
  challengeImage: string;
  quoteText: string;
  quoteAuthorName: string;
  quoteAuthorRole: string;
  quoteAuthorAvatar: string;
  insightsHeading: string;
  insightsParagraphs: string[];
  solutions: string[];
  techStack: string[];
  implementationHeading: string;
  implementationParagraphs: string[];
  implementationImage: string;
  outcomeHeading: string;
  outcomeParagraphs: string[];
  metrics: PortfolioCaseMetric[];
  lastWordsHeading: string;
  lastWordsIntro: string;
  lastWordsChecklist: string[];
  lastWordsClosing: string[];
  galleryImages: [string, string];
  bgColor: string;
  tags: string[];
}

const SUNIL_AVATAR = "/images/technologies/sunil-panchani-director.webp";

export const PORTFOLIO_CASE_STUDIES: Record<string, PortfolioCaseStudy> = {
  "allmax-nutrition": {
    id: "allmax-nutrition",
    brand: "ALLMAX Nutrition",
    headline: "Shopify Plus commerce & Maxopolis fitness ecosystem for ALLMAX Nutrition",
    heroImage: "/images/portfolio/details/01-allmax/shot-1-hero.jpg",
    aboutHeading:
      "Founded in 1998, ALLMAX Nutrition manufactures over 70 cGMP and WADA-compliant sports supplements. Partnering with TechForbs, ALLMAX scaled its flagship Shopify Plus storefront alongside Maxopolis—a Next.js gamified athlete community.",
    websiteUrl: "https://www.allmaxnutrition.com",
    challengeHeading: "Scaling 70+ supplement SKUs and flash drops without checkout friction",
    challengeParagraphs: [
      "Global athletes rely on flagship formulas like ISOFLEX 100% Whey Protein Isolate, ACUTS Amino-Charged Energy, Aminocore BCAA, CytoGreens, and Creatine Monohydrate. Managing complex flavor-and-size matrices across US and Canadian campaigns demanded ultra-fast Shopify Plus templates.",
      "Shoppers needed instant filtering by dietary and certification criteria—Gluten-Free, Vegan, Kosher, Informed-Choice / Verified for Sport—alongside athlete stack bundles and community engagement challenges without slowing down mobile load performance.",
    ],
    country: "Canada & United States",
    industry: "Sports Nutrition",
    services: [
      "Shopify Plus Architecture",
      "Next.js Platform Engineering",
      "Custom Variant & Dietary UX",
      "Core Web Vitals Optimization",
    ],
    challengeImage: "/images/portfolio/details/01-allmax/shot-2-bestsellers.jpg",
    quoteText:
      "“From Shopify Plus high-traffic campaign drops to Maxopolis’s Next.js athlete leaderboards, we engineered a digital ecosystem built for serious sports performance.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Streamlining goal-based discovery and athlete rewards",
    insightsParagraphs: [
      "Evaluating funnel telemetry showed supplement buyers filter immediately by fitness goal—Strength & Muscle, Energy & Focus, Sleep & Recovery, Weight Management—and compare macro counts before choosing a tub size.",
      "Across both the ALLMAX D2C store and the Maxopolis platform, TechForbs structured instant stack builders, athlete vote leaderboards, and points-for-gear reward redemptions that drive repeat orders.",
    ],
    solutions: [
      "High-Throughput Shopify Plus Storefront",
      "Dietary & Sport Certification Matrix",
      "Maxopolis Next.js Community & Leaderboards",
      "Cross-Region US & Canada Store Routing",
    ],
    techStack: ["Shopify Plus", "Next.js", "React", "Liquid", "REST APIs", "GA4"],
    implementationHeading: "Built to convert peak supplement launches and engage athletes daily",
    implementationParagraphs: [
      "TechForbs engineered lightweight Shopify Liquid sections supporting multi-flavor selectors, ingredient guides, free-shipping progress drawers ($50+ threshold), and stack discount bundles without blocking main-thread rendering.",
      "In parallel, our Next.js Maxopolis implementation powers athlete profiles, category filters, progress voting mechanics, and loyalty redemption workflows seamlessly.",
    ],
    implementationImage: "/images/portfolio/details/01-allmax/tf-maxopolis.png",
    outcomeHeading: "Global D2C commerce velocity paired with measurable community retention",
    outcomeParagraphs: [
      "The unified commerce and community architecture empowers ALLMAX to run high-concurrency product promotions, drive stack bundle AOV, and scale international distribution reliably.",
    ],
    metrics: [
      { value: "70+", label: "cGMP & third-party tested SKUs merchandised with instant variant switching" },
      { value: "42%", label: "Faster mobile product discovery across Best Sellers and Protein collections" },
    ],
    lastWordsHeading: "Performance nutrition engineered for enterprise e-commerce scale",
    lastWordsIntro:
      "TechForbs equipped ALLMAX Nutrition with a resilient storefront and athlete community built for growth:",
    lastWordsChecklist: [
      "Verified for Sport & dietary filter UX",
      "Stack & bundle average order uplift",
      "Maxopolis Next.js athlete leaderboards",
      "Multi-currency US & CA routing",
      "Peak-promo Shopify Plus throughput",
      "Clean Core Web Vitals optimization",
    ],
    lastWordsClosing: [
      "TechForbs continues partnering with North American sports and nutrition innovators to scale high-velocity commerce systems.",
    ],
    galleryImages: [
      "/images/portfolio/details/01-allmax/shot-3-protein.jpg",
      "/images/portfolio/details/01-allmax/shot-4-stacks.jpg",
    ],
    bgColor: "#9e9e9e",
    tags: ["Shopify Plus", "Next.js", "E-commerce", "D2C", "Performance"],
  },

  "adeeva-nutritionals": {
    id: "adeeva-nutritionals",
    brand: "Adeeva",
    headline: "Clinical nutraceutical commerce & B2B practitioner portal for Adeeva Nutritionals",
    heroImage: "/images/portfolio/details/02-adeeva/tf-adeeva.webp",
    aboutHeading:
      "Founded in Canada by Dr. James Meschino (DC, MS, ROHP), Adëeva Nutritionals partnered with TechForbs to build both its secure North American D2C store and a practitioner-gated wholesale platform for healthcare clinics.",
    websiteUrl: "https://bodhihealth.com",
    challengeHeading: "Uniting evidence-based clinical science with strict B2B/D2C pricing rules",
    challengeParagraphs: [
      "Unlike generic supplement brands, every Adëeva formulation—from All-in-One Multi-Vitamin & Mineral to Adrnl Support Complex, Bone-Support Formula, Cardio Essentials, and Chole Forte—reflects exact dosages validated in human clinical studies.",
      "Adëeva needed to display rich clinical research citations and product brochures to consumers at Retail Price (SRP) while restricting wholesale pricing strictly to verified chiropractors, naturopaths, and medical doctors under strong firewall protection.",
    ],
    country: "Canada & North America",
    industry: "Clinical Nutraceuticals",
    services: [
      "WooCommerce & WordPress Engineering",
      "B2B Practitioner Role Gating",
      "Application Firewall Hardening",
      "Clinical Resource UX",
    ],
    challengeImage: "/images/portfolio/details/02-adeeva/shot-1-hero.jpg",
    quoteText:
      "“We translated Dr. James Meschino’s clinical formulations into a secure digital platform where patients order confidently and healthcare clinics manage wholesale replenishment effortlessly.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Designing trust architecture for healthcare practitioners and patients",
    insightsParagraphs: [
      "Clinic practitioners and wellness buyers both verify ingredient purity, dosage science, and supporting peer-reviewed monographs before committing to daily protocols.",
      "We built dedicated pathways linking every supplement SKU directly to downloadable Product Information Sheets, Supporting Research libraries, and healthy-aging assessment flows.",
    ],
    solutions: [
      "Verified Practitioner Wholesale Access Control",
      "Application Firewall & Privacy Hardening",
      "Clinical Reference & Brochure Library",
      "Healthy Aging Supplement Merchandising",
    ],
    techStack: ["WordPress", "WooCommerce", "WooCommerce Wholesale", "PHP", "MySQL"],
    implementationHeading: "Role-aware pricing, clinical documentation, and firewall security",
    implementationParagraphs: [
      "Utilizing custom WooCommerce Wholesale role rules, TechForbs configured catalog pricing visibility so public visitors view SRP while approved North American healthcare professionals unlock clinic wholesale rates automatically on sign-in.",
      "Hardened perimeter firewall controls safeguard sensitive patient and practitioner order workflows without adding friction at checkout.",
    ],
    implementationImage: "/images/portfolio/details/02-adeeva/shot-2-catalog.jpg",
    outcomeHeading: "Trusted clinical storefront supporting thousands of wellness practices",
    outcomeParagraphs: [
      "Adëeva Nutritionals seamlessly bridges Dr. Meschino’s practitioner network and direct wellness buyers with strict access privacy and instant clinical education lookup.",
    ],
    metrics: [
      { value: "2,000+", label: "Healthcare practitioners across North America supported by the catalog" },
      { value: "100%", label: "Separation between public SRP and verified B2B clinic pricing tiers" },
    ],
    lastWordsHeading: "Precision nutraceutical e-commerce engineered for clinical trust",
    lastWordsIntro:
      "Every layer combines healthcare compliance discipline with straightforward ordering:",
    lastWordsChecklist: [
      "Role-gated B2B practitioner pricing",
      "Peer-reviewed clinical dosage sheets",
      "Hardened firewall & data privacy",
      "Clean allergen & additive transparency",
      "Searchable Supporting Research hub",
      "Streamlined practitioner clinic reorders",
    ],
    lastWordsClosing: [
      "Adëeva continues delivering preventive healthy-aging science online across Canada and the United States.",
    ],
    galleryImages: [
      "/images/portfolio/details/02-adeeva/shot-3-research.jpg",
      "/images/portfolio/details/02-adeeva/shot-4-brochures.jpg",
    ],
    bgColor: "#f2f6f0",
    tags: ["WooCommerce", "Nutraceuticals", "B2B Wholesale", "HealthTech"],
  },

  "kilongwan": {
    id: "kilongwan",
    brand: "Kilon'Gwan",
    headline: "Multi-currency Shopify D2C apparel flagship for Kilon'Gwan",
    heroImage: "/images/portfolio/details/03-kilongwan/tf-kilongwan-hero.webp",
    aboutHeading:
      "Specializing in ultra-comfortable breathable modal essentials, unisex sleepwear, and 2-pack base layers, Kilon'Gwan teamed up with TechForbs to launch a fast international Shopify storefront engineered for mobile shoppers.",
    websiteUrl: "https://www.kilongwan.com",
    challengeHeading: "Delivering editorial lookbook polish with instant international checkout",
    challengeParagraphs: [
      "Marketing signatures like Cozy Flex Long Pyjama Sets, Timeless Plaid Pyjamas, and Deep V-Neck Undershirt 2-Packs across Europe and North America meant handling multi-currency formatting (€70 free-shipping rules, USD/EUR/GBP) without sluggish page loads.",
      "Shoppers evaluating intimate comfort-wear on smartphones abandon stores when variant swatches lag or sizing clarity is buried under oversized media files.",
    ],
    country: "Global D2C (EU & North America)",
    industry: "Fashion & Comfort Apparel",
    services: ["Shopify Development", "Custom Theme & UX/UI", "Multi-Currency Setup", "Mobile Optimization"],
    challengeImage: "/images/portfolio/details/03-kilongwan/ui-lookbook.jpg",
    quoteText:
      "“We turned Kilon’Gwan’s comfort-first identity into a clean, tactile Shopify storefront where shoppers move from lookbook discovery to multi-currency checkout in seconds.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Designing fast variant discovery for everyday essentials",
    insightsParagraphs: [
      "Comfort-wear buyers prioritize fabric feel, unisex fit options, and quick-add 2-pack value bundles.",
      "We engineered responsive quick-view triggers, clean Recommended For You grids, and dynamic free-shipping thresholds directly in the slide-out cart drawer.",
    ],
    solutions: [
      "Bespoke Minimalist Shopify Theme",
      "EU / US Multi-Currency & Geolocation",
      "Instant Size & Color Swatch Matrix",
      "Dynamic Free-Shipping Cart Drawer",
    ],
    techStack: ["Shopify", "Liquid", "JavaScript", "HTML5/CSS3", "Responsive Media"],
    implementationHeading: "Minimal editorial aesthetic built for effortless mobile conversion",
    implementationParagraphs: [
      "TechForbs structured lightweight Liquid templates organized around Featured, Men, Women, and Base Layers navigation, pairing crisp product photography with sticky add-to-bag controls.",
      "Automated multi-currency rounding and localized VAT/shipping messaging keep international conversion transparent from arrival through payment.",
    ],
    implementationImage: "/images/portfolio/details/03-kilongwan/ui-product-matrix.jpg",
    outcomeHeading: "Crisp cross-device comfort apparel commerce ready for global drops",
    outcomeParagraphs: [
      "Kilon'Gwan gained a clean, fast-loading international storefront uniting lookbook storytelling with streamlined multipack checkout.",
    ],
    metrics: [
      { value: "3+", label: "Active regional currencies (EUR, USD, GBP) with geo-routing" },
      { value: "1-Tap", label: "Quick-add cart flow across lookbook and Recommended grids" },
    ],
    lastWordsHeading: "Minimalist apparel UX engineered for international retail speed",
    lastWordsIntro:
      "Crafted to showcase premium comfort apparel with zero visual clutter or frontend drag:",
    lastWordsChecklist: [
      "Unisex & base-layer collection architecture",
      "Multi-currency EU / US / UK support",
      "Live cart free-shipping progress indicator",
      "Fast responsive image optimization",
      "Clean zero-reload size selector",
      "Scalable seasonal drop templates",
    ],
    lastWordsClosing: [
      "Kilon’Gwan’s Shopify architecture gives emerging D2C fashion brands an effortless runway to scale internationally.",
    ],
    galleryImages: [
      "/images/portfolio/03-kilongwan.webp",
      "/images/portfolio/details/03-kilongwan/ui-checkout-drawer.jpg",
    ],
    bgColor: "#dbb8a7",
    tags: ["Shopify", "Fashion & Retail", "UX/UI", "Mobile Commerce"],
  },

  "gima-academy": {
    id: "gima-academy",
    brand: "GLOBAL Integrative Medicine Academy (GIMA)",
    headline: "Accredited medical nutrition LMS & certification portal for GIMA",
    heroImage: "/images/portfolio/details/04-gima/shot-1-hero.jpg",
    aboutHeading:
      "Global Integrative Medicine Academy delivers fast-track online Nutritional Medicine & Sports Nutrition certification exclusively for regulated healthcare professionals. TechForbs engineered its WordPress + WooCommerce LMS portal.",
    websiteUrl: "https://gim-academy.com",
    challengeHeading: "Scaling ROHP & RNCP clinical certification for busy healthcare practitioners",
    challengeParagraphs: [
      "Chiropractors, physicians, naturopaths, nurses, and dietitians pursuing ROHP (Registered Orthomolecular Health Practitioner) or RNCP credentials require self-paced online study across desktop and mobile between patient hours.",
      "GIMA needed a single platform combining public program conversion, a structured 6-course curriculum plus capstone case studies, free lead-magnet courses, and an interactive Assessment Toolkit.",
    ],
    country: "Canada & International",
    industry: "Medical Education",
    services: ["WordPress & WooCommerce LMS", "Practitioner Portal", "Enrollment Automation", "Custom UX"],
    challengeImage: "/images/portfolio/details/04-gima/shot-2-program.jpg",
    quoteText:
      "“We built an accredited digital academy where healthcare professionals master clinical nutrition across six structured modules and capstone assessments at their own pace.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Structuring multi-module clinical curricula and practitioner tools",
    insightsParagraphs: [
      "Auditing clinician onboarding highlighted the need for clear module progression, transparent ROHP/RNCP qualification paths, and practical clinical consulting templates.",
      "We paired clean public enrollment landing pages with gated LMS course delivery, downloadable practice toolkits, and free introductory courses to nurture enrollments.",
    ],
    solutions: [
      "WordPress + WooCommerce Certification LMS",
      "6-Course + 7th Capstone Progress Flow",
      "Clinical Assessment Toolkit Integration",
      "Free Courses & Consulting Resource Funnel",
    ],
    techStack: ["WordPress", "WooCommerce", "PHP", "Custom LMS", "MySQL"],
    implementationHeading: "Self-paced practitioner learning portal with clean enrollment pipelines",
    implementationParagraphs: [
      "TechForbs integrated WooCommerce course purchasing directly into authenticated learner accounts, unlocking immediate access to the 6 core Nutritional Medicine & Sports Nutrition courses and final capstone assignment.",
      "Practitioners seamlessly launch free micro-courses, review student outcomes, and download revenue-generating clinical consultation toolkits from any device.",
    ],
    implementationImage: "/images/portfolio/details/04-gima/shot-3-cert.jpg",
    outcomeHeading: "Global online certification academy empowering regulated clinicians",
    outcomeParagraphs: [
      "GIMA now enrolls healthcare professionals internationally with zero manual provisioning bottlenecks and full self-paced curriculum continuity.",
    ],
    metrics: [
      { value: "6 + 1", label: "Structured clinical nutrition modules plus capstone case-study certification" },
      { value: "24/7", label: "Self-paced mobile & desktop portal access for regulated clinicians" },
    ],
    lastWordsHeading: "Medical education infrastructure built for clinical authority",
    lastWordsIntro:
      "Designed cleanly around practitioner schedules and continuing-education standards:",
    lastWordsChecklist: [
      "ROHP / RNCP qualification track UX",
      "WooCommerce auto-enrollment pipeline",
      "Clinical Assessment Toolkit library",
      "Free course practitioner onboarding funnel",
      "Student review & clinical outcome showcase",
      "Scalable multi-cohort course publishing",
    ],
    lastWordsClosing: [
      "GIMA continues certifying integrative health professionals globally on the custom LMS engineered by TechForbs.",
    ],
    galleryImages: [
      "/images/portfolio/details/04-gima/shot-4-toolkit.jpg",
      "/images/portfolio/04-gima.webp",
    ],
    bgColor: "#b5d5e8",
    tags: ["Education Tech", "WordPress", "WooCommerce", "LMS Portal"],
  },

  "bodhi-health": {
    id: "bodhi-health",
    brand: "BODHI Health Inc.",
    headline: "Sublingual bioavailability commerce & clinical education platform for Bodhi Health",
    heroImage: "/images/portfolio/details/05-bodhi-health/shot-1-hero.jpg",
    aboutHeading:
      "Headquartered in Schomberg, Ontario under the scientific direction of Dr. James Meschino, Bodhi Health Inc. unites fast-absorbing Sublingual Curcumin oral-strip technology with trusted Adëeva formulations in a science-led e-commerce flagship.",
    websiteUrl: "https://bodhihealth.com",
    challengeHeading: "Communicating breakthrough sublingual oral-strip absorption in seconds",
    challengeParagraphs: [
      "Unlike traditional capsules degraded by digestive acids and rapid liver detoxification, Bodhi Health’s proprietary oral strip absorbs sublingually under the tongue straight into the bloodstream.",
      "The storefront needed to educate both everyday consumers and healthcare practitioners on why Bodhi Sublingual Curcumin achieves rapid bioavailability alongside a full clinical supplement catalog.",
    ],
    country: "Canada & North America",
    industry: "HealthTech & Bioavailability",
    services: ["Shopify E-Commerce", "Scientific Storytelling UI", "Practitioner Resource Hub"],
    challengeImage: "/images/portfolio/details/05-bodhi-health/shot-2-mid.jpg",
    quoteText:
      "“We turned complex sublingual curcumin bioavailability science and clinical webinars into an intuitive commerce platform patients and doctors trust.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Translating bioavailability research into clear shopper confidence",
    insightsParagraphs: [
      "Customers managing joint comfort or preventive aging compare absorption efficacy closely before adding a new curcumin format to cart.",
      "We built crisp visual explainers comparing sublingual uptake against oral pills, flanked by Dr. Meschino’s clinical credentials, webinars, and Supporting Research libraries.",
    ],
    solutions: [
      "Sublingual Technology Explainer Layouts",
      "Unified Bodhi & Adeeva Product Catalog",
      "Practitioner Login & Webinar Center",
      "Multi-Pack Oral Strip Merchandising",
    ],
    techStack: ["Shopify", "Liquid", "JavaScript", "Clinical Resource CMS"],
    implementationHeading: "Fast storefront connecting clinical authority with modern wellness conversion",
    implementationParagraphs: [
      "TechForbs delivered dedicated product views highlighting pack options (10-pack, 20-pack Sublingual Curcumin strips, B12 sublingual pipeline), product brochures, and practitioner sign-in access.",
      "Clean slide-out cart mechanics and responsive wellness storytelling keep mobile shoppers engaged from education through repeat checkout.",
    ],
    implementationImage: "/images/portfolio/details/05-bodhi-health/shot-3-sublingual.jpg",
    outcomeHeading: "Distinctive HealthTech market positioning for next-gen oral strip wellness",
    outcomeParagraphs: [
      "Bodhi Health showcases patented sublingual delivery and legacy Adëeva formulations inside one authoritative, conversion-focused storefront.",
    ],
    metrics: [
      { value: "20+", label: "Science-backed sublingual and healthy-aging formulas showcased cleanly" },
      { value: "1 hr", label: "Clinical absorption advantage highlighted clearly above the fold" },
    ],
    lastWordsHeading: "Bioavailability science meets frictionless direct commerce",
    lastWordsIntro:
      "Built to bridge evidence-based clinical education with everyday consumer purchasing:",
    lastWordsChecklist: [
      "Sublingual strip absorption storytelling",
      "Integrated Adeeva clinical product line",
      "Practitioner portal & lifestyle medicine hub",
      "Downloadable product info brochures",
      "Mobile-first Shopify pack checkout",
      "Clean scientific citation hierarchy",
    ],
    lastWordsClosing: [
      "Bodhi Health continues expanding sublingual wellness adoption across North America with a credible digital flagship.",
    ],
    galleryImages: [
      "/images/portfolio/bodhi.png",
      "/images/portfolio/details/05-bodhi-health/shot-4-collection.jpg",
    ],
    bgColor: "#e8f4d1",
    tags: ["Shopify", "HealthTech", "Wellness UX", "Clinical Commerce"],
  },

  "finarkein": {
    id: "finarkein",
    brand: "Finarkein",
    headline: "Open-finance Account Aggregator TSP & BFSI intelligence portal for Finarkein",
    heroImage: "/images/portfolio/details/06-finarkein/shot-1-hero.jpg",
    aboutHeading:
      "As India’s market-leading Account Aggregator (AA) Technology Service Provider, Finarkein builds autonomous learning systems for BFSI institutions including SBI Cards, Hero FinCorp, Aditya Birla Capital Digital, and UTI.",
    websiteUrl: "https://finarkein.com",
    challengeHeading: "Making multi-AA orchestration and BFSI AI suites immediately clear to CTOs",
    challengeParagraphs: [
      "Banks, NBFCs, insurers, and wealth platforms evaluate infrastructure partners across consent-driven Data Collection, InsightIQ analytics, Doc Parser (bank & GST statements), and SLM-powered Decision Intelligence.",
      "Finarkein required a razor-sharp enterprise web architecture communicating technical depth, regulatory precision, and real institutional deployment proof.",
    ],
    country: "India & Global Fintech",
    industry: "Fintech & BFSI Infrastructure",
    services: [
      "Enterprise Web Engineering",
      "Product Architecture UX",
      "Case Study Showcase",
      "Performance Optimization",
    ],
    challengeImage: "/images/portfolio/details/06-finarkein/shot-2-cases.jpg",
    quoteText:
      "“We crafted Finarkein’s enterprise digital presence to express the engineering rigor, open-finance consent security, and AI intelligence trusted by India’s top lenders.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Designing modular enterprise storytelling around real BFSI outcomes",
    insightsParagraphs: [
      "Institutional buyers scan directly for concrete product pillars—Data Collection, Data Intelligence (InsightIQ), Decision Intelligence—and verified case outcomes with banks and NBFCs.",
      "Structured visual grids, crisp schematic illustrations, and work-email lead capture turn technical evaluation visits directly into enterprise integration conversations.",
    ],
    solutions: [
      "Consent-Driven Data Collection Showcase",
      "InsightIQ & Doc Parser Capability Architecture",
      "BFSI Enterprise Case Outcome Tracks",
      "High-Speed Modular WordPress Engineering",
    ],
    techStack: ["WordPress", "JavaScript", "PHP", "Enterprise UI System", "SEO"],
    implementationHeading: "Sharp typographic hierarchy built for fintech engineering leaders",
    implementationParagraphs: [
      "Dedicated product routes walk compliance, product, and lending heads through multi-AA consent flows, NTB/NTC customer expansion cases, and real-time underwriting analytics.",
      "Clean schematic visuals and zero-bloat frontend performance keep enterprise demos and whitepaper discovery instantaneous.",
    ],
    implementationImage: "/images/portfolio/details/06-finarkein/shot-3-collect.jpg",
    outcomeHeading: "Authoritative institutional positioning across India’s open-finance ecosystem",
    outcomeParagraphs: [
      "Finarkein’s platform cleanly positions its AA TSP stack and BFSI decision intelligence in front of banking executives and developer teams nationwide.",
    ],
    metrics: [
      { value: "4+", label: "Major BFSI deployments highlighted (SBI Cards, Hero FinCorp, ABCL, UTI)" },
      { value: "360°", label: "Unified suite framing Collection, InsightIQ Analytics & SLM Decisions" },
    ],
    lastWordsHeading: "Built with the precision matching India’s Account Aggregator backbone",
    lastWordsIntro:
      "An enterprise portal designed for technical clarity, compliance credibility, and BFSI growth:",
    lastWordsChecklist: [
      "Structured Data -> Insight -> Decision flow",
      "SBI Cards & Hero FinCorp outcome cards",
      "Developer & compliance navigation UX",
      "Clean geometric technical aesthetic",
      "Fast page transitions across product lines",
      "Targeted enterprise " + "Build With Us" + " capture",
    ],
    lastWordsClosing: [
      "Finarkein continues scaling consent-driven financial data intelligence across India’s leading banks and lenders.",
    ],
    galleryImages: [
      "/images/portfolio/details/06-finarkein/shot-4-decision.jpg",
      "/images/portfolio/06-finarkein.webp",
    ],
    bgColor: "#dedede",
    tags: ["Fintech", "Enterprise Portal", "BFSI Intelligence", "Open Finance"],
  },

  "structural-acrylic-systems": {
    id: "structural-acrylic-systems",
    brand: "Structural Acrylic Systems",
    headline:
      "Digital engineering showcase & custom specification portal for Structural Acrylic Systems",
    heroImage: "/images/portfolio/sas-carousal.jpg",
    aboutHeading:
      "Headquartered in Houston, Texas and led by founder Bart Baker with over 30 years of specialized engineering experience, Structural Acrylic Systems designs, fabricates, and installs monolithic cast acrylic panels for luxury swimming pools, public aquariums, zoos, and commercial architecture.",
    websiteUrl: "https://structuralacrylicsystems.com/",
    challengeHeading:
      "Communicating high-precision structural engineering alongside luxury visual clarity",
    challengeParagraphs: [
      "Architects, structural engineers, and commercial developers evaluating monolithic acrylic viewing panels require proof of finite element analysis (FEA) load modeling, seismic certification, and optical bonding precision before committing to multi-ton underwater installations.",
      "Existing generic contractor layouts obscured key technical differentiators—from crane rigging and site safety compliance to fiberglass-reinforced plastic (FRP) tank fabrication and multi-year post-installation panel restoration services.",
    ],
    country: "United States (Houston, TX)",
    industry: "Structural Acrylic & Aquatic Architecture",
    services: [
      "WordPress Architectural Platform",
      "Technical Project Showcase UX",
      "Engineering RFQ & Lead Flows",
      "Core Web Vitals Optimization",
    ],
    challengeImage: "/images/customers/sas-our-customer.jpeg",
    quoteText:
      "“We crafted a digital flagship that matches Structural Acrylic Systems’ field reputation—highlighting founder-led FEA rigor alongside crystal-clear underwater craftsmanship.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Streamlining specification discovery for architects and aquatic builders",
    insightsParagraphs: [
      "Architects and luxury pool contractors evaluate capability across three stages: concept engineering and FEA validation, optical lamination and custom machining, and turnkey on-site crane rigging and waterproofing.",
      "We structured clean capability breakdowns—covering custom viewing windows, acrylic restoration & scratch polishing, FRP containment tanks, and multi-panel structural bonding—so project leads convert straight into qualified engineering briefs.",
    ],
    solutions: [
      "Founder-Led Architectural Storyline",
      "Capability Matrix Across Design & Rigging",
      "High-Resolution Aquatic Installation Galleries",
      "Qualified Project RFQ Intake Funnel",
    ],
    techStack: ["WordPress", "PHP 8+", "Custom Theme Architecture", "Technical SEO", "Lead Automation"],
    implementationHeading:
      "Crisp visual presentation backed by sub-second mobile performance",
    implementationParagraphs: [
      "TechForbs delivered a tailored responsive architecture engineered to showcase ultra-clear edge-pool installations, heavy crane lifts, and commercial aquarium structures without heavy image blocking.",
      "Semantic headings, clean engineering specifications, and direct project inquiry touchpoints connect domestic and international developers directly with Structural Acrylic Systems’ Houston engineering team.",
    ],
    implementationImage: "/images/portfolio/sas-carousal.jpg",
    outcomeHeading: "Elevated digital credibility winning commercial & luxury aquatic specifications",
    outcomeParagraphs: [
      "Structural Acrylic Systems now presents a cohesive digital portfolio trusted by luxury residential builders, zoo authorities, and commercial hospitality architects across North America and beyond.",
    ],
    metrics: [
      { value: "30+ Yrs", label: "Founder-led structural acrylic engineering expertise showcased end to end" },
      { value: "Turnkey", label: "Unified FEA design, precision fabrication, crane rigging & aftercare flow" },
    ],
    lastWordsHeading: "Precision-built web architecture for complex industrial & aquatic engineering",
    lastWordsIntro:
      "An executive digital presence turning specialized technical authority into commercial inquiries:",
    lastWordsChecklist: [
      "Monolithic acrylic pool & aquarium showcase",
      "FEA modeling & seismic code authority presentation",
      "Dedicated FRP tanks & panel restoration flows",
      "Clean tablet-first & mobile specification UX",
      "Fast LCP with responsive image optimization",
      "Direct Houston HQ engineering RFQ intake",
    ],
    lastWordsClosing: [
      "Structural Acrylic Systems continues winning premier aquatic and architectural commissions worldwide with its TechForbs-engineered platform.",
    ],
    galleryImages: [
      "/images/portfolio/sas-carousal.jpg",
      "/images/customers/sas-our-customer.jpeg",
    ],
    bgColor: "#0c3556",
    tags: ["WordPress", "Architectural Web", "Custom Engineering", "Lead Capture"],
  },

  "digicio": {
    id: "digicio",
    brand: "digicio (Digital Innovation)",
    headline: "Strategic digital innovation & multi-cloud hub for Digicio (Mississauga, ON)",
    heroImage: "/images/portfolio/08-digicio.webp",
    aboutHeading:
      "Headquartered in Mississauga, Ontario, Digicio—a strategic Canadian technology partner collaborating closely with TechForbs—delivers Cloud Computing (AWS, Azure, GCP), Cybersecurity, Data & AI BI, and enterprise WordPress & Shopify transformations.",
    websiteUrl: "https://digicio.ca",
    challengeHeading: "Framing six specialized enterprise practices cleanly under one roof",
    challengeParagraphs: [
      "With 200+ delivered projects spanning 5+ regulated industries, Digicio needed a cohesive digital headquarters connecting C-suite transformation buyers cleanly to Digital Transformation, Cloud Computing, Cybersecurity, Data & Analytics, WordPress, and Shopify teams.",
      "Service pathways needed clear capability breakdowns, compliance trust markers, and direct expert consultation conversion without generic agency fluff.",
    ],
    country: "Canada (Mississauga, ON)",
    industry: "Technology & Digital Innovation",
    services: [
      "Enterprise Web Engineering",
      "WordPress & Shopify Co-Delivery",
      "Service Architecture UX",
      "Performance Optimization",
    ],
    challengeImage: "/images/portfolio/details/08-digicio/ui-services-matrix.jpg",
    quoteText:
      "“Together with Digicio, we engineered a digital innovation flagship uniting executive cloud & AI strategy with high-converting WordPress and Shopify execution.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Translating multi-cloud & eCommerce expertise into buyer clarity",
    insightsParagraphs: [
      "Enterprise technology leaders evaluate partners on cross-practice depth—from AWS/Azure/GCP cloud migrations and SOC2/PIPEDA compliance to Shopify Plus storefront velocity.",
      "We organized Digicio’s six practices into dedicated interactive capability tracks highlighting joint TechForbs engineering proofs like ALLMAX Nutrition.",
    ],
    solutions: [
      "6-Practice Interactive Capability Architecture",
      "Joint TechForbs WordPress & Shopify Showcase",
      "Sector-Calibrated Industry Solution Pages",
      "High-Intent Expert Consultation Funnels",
    ],
    techStack: ["WordPress", "PHP", "JavaScript", "AWS / Cloud Architecture", "Shopify Plus"],
    implementationHeading: "Clean executive UI backed by Canadian-Indian joint delivery",
    implementationParagraphs: [
      "TechForbs engineered responsive WordPress templates featuring interactive service matrices, verified project telemetry (200+ projects, 5+ sectors, 6 practices), and streamlined inquiry capture.",
      "Clean typography and lightweight section rendering preserve near-instant load times across all service and industry vertical pages.",
    ],
    implementationImage: "/images/portfolio/details/08-digicio/ui-cloud-analytics.jpg",
    outcomeHeading: "Stronger North American positioning across cloud & commerce verticals",
    outcomeParagraphs: [
      "Digicio gained an authoritative enterprise showcase that accelerates advisory discussions across healthcare, retail D2C, financial services, and cloud infrastructure.",
    ],
    metrics: [
      { value: "200+", label: "Joint enterprise transformation & eCommerce engagements represented" },
      { value: "6", label: "Integrated practices spanning Cloud, Cyber, AI BI, WP & Shopify" },
    ],
    lastWordsHeading: "Co-engineered for North American enterprise growth",
    lastWordsIntro:
      "A clear, confident partner hub bridging Mississauga consulting with full-stack execution:",
    lastWordsChecklist: [
      "6 structured enterprise practice tracks",
      "AWS, Azure & GCP cloud positioning",
      "Cybersecurity & compliance clarity",
      "Data & AI BI capability highlights",
      "Joint WordPress & Shopify proof points",
      "Fast accessible enterprise web templates",
    ],
    lastWordsClosing: [
      "Digicio and TechForbs continue partnering seamlessly to modernize organizations across Canada and worldwide.",
    ],
    galleryImages: [
      "/images/portfolio/details/08-digicio/ui-wordpress-shopify.jpg",
      "/images/portfolio/details/08-digicio/ui-industries-security.jpg",
    ],
    bgColor: "#d6fff3",
    tags: ["Enterprise Platform", "Agency Partner", "Cloud Systems", "WordPress & Shopify"],
  },

  "bridge-studio": {
    id: "bridge-studio",
    brand: "BRIDGE STUDIO",
    headline: "Architectural portfolio & spatial showcase for Bridge Studio (Ahmedabad)",
    heroImage: "/images/portfolio/details/09-bridge-studio/shot-1-hero.jpg",
    aboutHeading:
      "Founded by Ar. Brij Padalia in Ahmedabad, Gujarat under the ethos “Form Function Feasibility — Building Experience, Not Just Spaces,” Bridge Studio partnered with TechForbs to design and develop its digital architecture portfolio.",
    websiteUrl: "https://bridgestudio.in",
    challengeHeading: "Presenting landmark spatial builds with gallery restraint and web speed",
    challengeParagraphs: [
      "Bridge Studio’s multidisciplinary work spans high-rise residential towers, commercial plazas, hospitality retreats, and institutional campuses—including ARISE-42, Vision Vanessa, Yashobhoomi-39 & 56, Sivesta Retreat, Verdana, and Divine International School.",
      "The website had to let monumental architectural renders and site photography command attention immediately without sluggish high-resolution media stalling mobile inspection.",
    ],
    country: "India (Ahmedabad, Gujarat)",
    industry: "Architecture & Interior Design",
    services: [
      "Bespoke WordPress Portfolio",
      "Interactive Visual UI/UX",
      "High-Res Render Pipeline",
      "Responsive Spatial Grid",
    ],
    challengeImage: "/images/portfolio/details/09-bridge-studio/shot-2-work.jpg",
    quoteText:
      "“We crafted a restrained architectural canvas for Bridge Studio where Form, Function, and Feasibility shine across every built residence and landmark tower.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Designing digital space with architectural discipline",
    insightsParagraphs: [
      "Minimalist monochrome typography creates gallery stillness so warm facade textures, dusk lighting renders, and structural perspectives stand out sharply.",
      "We organized Work by typology—Residential, Commercial, Hospitality, Institutional—making it effortless for real-estate developers and private clients to inspect past builds.",
    ],
    solutions: [
      "Minimalist Typographic Studio Identity",
      "Custom WordPress Project CPT System",
      "CDN-Accelerated Hi-Res Architectural Renders",
      "Typology-Filtered Work Showcase",
    ],
    techStack: ["WordPress", "PHP", "Custom Theme UI", "JavaScript", "Responsive Image CDN"],
    implementationHeading: "Effortless gallery curation built on custom WordPress templates",
    implementationParagraphs: [
      "TechForbs developed tailored WordPress project case views spotlighting ARISE-42, Vision Vanessa, Sivesta Retreat, and Yashobhoomi developments with responsive srcset delivery.",
      "Clean navigation across Home, Work, Profile, and Contact keeps focus squarely on architectural vision—acknowledged directly in the site footer: “Developed by TechForbs.”",
    ],
    implementationImage: "/images/portfolio/details/09-bridge-studio/project-arise.jpg",
    outcomeHeading: "Gallery-grade digital presence elevating developer and institutional pitches",
    outcomeParagraphs: [
      "Bridge Studio gained a poised architectural showcase that turns complex structural renders into smooth cross-device portfolio stories.",
    ],
    metrics: [
      { value: "4K", label: "Crisp architectural renders served smoothly across mobile and desktop" },
      { value: "4", label: "Core design sectors showcased (Residential, Commercial, Hospitality, Institutional)" },
    ],
    lastWordsHeading: "Minimalist craft translated from architecture to the web",
    lastWordsIntro:
      "Built for visual longevity and effortless addition of newly completed architectural landmarks:",
    lastWordsChecklist: [
      "“Form Function Feasibility” hero framing",
      "Showcases ARISE-42, Sivesta & Yashobhoomi",
      "CDN-cached high-resolution photography",
      "Clean monochrome studio typography",
      "Easy WordPress project publishing",
      "Responsive desktop-to-mobile transitions",
    ],
    lastWordsClosing: [
      "Bridge Studio continues presenting landmark Gujarat architecture across a fast, refined platform built by TechForbs.",
    ],
    galleryImages: [
      "/images/portfolio/details/09-bridge-studio/project-sivesta.jpg",
      "/images/portfolio/details/09-bridge-studio/project-lake.jpg",
    ],
    bgColor: "#dedede",
    tags: ["Architecture", "Visual Portfolio", "WordPress", "Interactive UX"],
  },

  "peddlers-30a": {
    id: "peddlers-30a",
    brand: "Peddlers 30A",
    headline: "Coastal bike rental fleet & Peddlers Pavilion hub for Peddlers 30A (Florida)",
    heroImage: "/images/portfolio/details/10-peddlers-30a/shot-1-hero.jpg",
    aboutHeading:
      "Operating for over 15 years at Seacrest Beach along Scenic Highway 30A in Florida, Peddlers 30A runs the corridor’s largest bike rental fleet alongside the lively Peddlers Pavilion (live music, coastal food & drinks, direct trail access).",
    websiteUrl: "https://peddlers30a.com",
    challengeHeading: "Uniting peak-season coastal fleet rentals with Peddlers Pavilion discovery",
    challengeParagraphs: [
      "Families vacationing along Seacrest Beach, Alys Beach, and Rosemary Beach needed to inspect rider-sized cruisers (Adult Female Cruiser, 20\" Kids Cruiser-Coral, Bike & Burley Trailer Combos, Bike Baskets) and reserve online fast right from their phones.",
      "With groups of 10+ riders arriving daily and live evening music at Peddlers Pavilion, the WordPress + WooCommerce system had to clarify fleet availability, group walk-in readiness, and Pavilion dining/music hours in seconds.",
    ],
    country: "United States (Scenic Hwy 30A, FL)",
    industry: "Tourism & Coastal Rentals",
    services: [
      "Custom WordPress Theme",
      "WooCommerce Rental Booking",
      "Mobile Vacation UX/UI",
      "Local 30A SEO Architecture",
    ],
    challengeImage: "/images/portfolio/details/10-peddlers-30a/shot-2-fleet.jpg",
    quoteText:
      "“We turned 15+ years of Seacrest Beach coastal hospitality and the largest bike fleet on Scenic 30A into an effortless mobile reservation and Pavilion guide.”",
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Designing fast rider matching for beach-bound families",
    insightsParagraphs: [
      "Tourists along Scenic 30A predominantly browse rentals on mobile while walking toward the beach path or coordinating family trips ahead of check-in.",
      "We prioritized bold “Reserve Now” & click-to-call (850) 213-0040 header actions, clear bike-size cards (adult cruisers to Burley trailers), and hyper-local SEO pages targeting Alys Beach & Seacrest riders.",
    ],
    solutions: [
      "Custom WordPress Coastal Theme (`peddlers`)",
      "WooCommerce Bike Rental Catalog & Booking",
      "Group Fleet & Burley Trailer Pairing UX",
      "Peddlers Pavilion Music, Bites & Trail Guide",
    ],
    techStack: ["WordPress", "WooCommerce", "PHP", "JavaScript", "Local Coastal SEO"],
    implementationHeading: "Turnkey fleet showcase connecting riders cleanly to the 30A trail",
    implementationParagraphs: [
      "TechForbs crafted a bespoke WordPress + WooCommerce implementation blending aerial Seacrest Pavilion photography with structured rental category pages (`/shop/product-category/bike-rentals/`), FAQs, and rider-matching guides.",
      "Group-friendly booking pathways ensure vacationers lock down inspected cruisers and accessories quickly before riding out directly onto Scenic Highway 30A.",
    ],
    implementationImage: "/images/portfolio/details/10-peddlers-30a/shot-3-about.jpg",
    outcomeHeading: "Peak-season booking clarity across Seacrest Beach’s favorite gathering spot",
    outcomeParagraphs: [
      "Peddlers 30A captures high-intent tourist bookings effortlessly while celebrating the music, food, and laid-back coastal spirit of Peddlers Pavilion.",
    ],
    metrics: [
      { value: "15+ yrs", label: "Coastal 30A hospitality legacy digitized into streamlined online rentals" },
      { value: "10+", label: "Group rider capacity highlighted with zero-wait pre-inspected fleet UX" },
    ],
    lastWordsHeading: "Sun-soaked coastal UX backed by dependable WooCommerce reservations",
    lastWordsIntro:
      "Built for fast mobile reservations right alongside the 30A coastal bike path:",
    lastWordsChecklist: [
      "Bespoke Seacrest aerial hero storytelling",
      "Rider-matched Cruiser, Kids & Burley catalog",
      "1-tap phone & “Reserve Now” navigation",
      "Peddlers Pavilion food & live music hub",
      "Local SEO landing tracks along 30A",
      "Pre-inspected fleet & group readiness UX",
    ],
    lastWordsClosing: [
      "Peddlers 30A continues rolling families smoothly down Scenic Highway 30A every vacation season.",
    ],
    galleryImages: [
      "/images/portfolio/details/10-peddlers-30a/pavilion-aerial.jpg",
      "/images/portfolio/details/10-peddlers-30a/cruiser-lifestyle.jpg",
    ],
    bgColor: "#e2f7fc",
    tags: ["WordPress", "WooCommerce", "Booking Systems", "Tourism UX"],
  },
};

/**
 * Resolves full Case Study data for a given slug/id, dynamically synthesizing
 * structured sections for any newly added CMS items stored in `/admin`.
 */
export const DEFAULT_DIRECTOR_AVATAR = SUNIL_AVATAR;

export function buildDefaultCaseStudyForCard(
  item: PortfolioShowcaseItem
): PortfolioCaseStudy {
  const preset = PORTFOLIO_CASE_STUDIES[item.id];
  if (preset) {
    return {
      ...preset,
      brand: item.brand,
      industry: item.industry,
      bgColor: item.bgColor,
      tags: [...item.tags],
    };
  }

  return {
    id: item.id,
    brand: item.brand,
    headline: item.title,
    heroImage: item.image,
    aboutHeading: item.description,
    websiteUrl: "",
    challengeHeading: `Engineering a scalable platform for ${item.brand}`,
    challengeParagraphs: [
      `${item.brand} partnered with TechForbs to modernize its ${item.industry.toLowerCase()} digital presence with a fast, maintainable ${item.deliverable.toLowerCase()} architecture.`,
      `Key priorities included cross-device responsiveness, streamlined navigation across core customer journeys, and scalable infrastructure built for ongoing product growth.`,
    ],
    country: "Global",
    industry: item.industry,
    services: item.tags.slice(0, 4),
    challengeImage: item.image,
    quoteText: `“We engineered ${item.brand}’s platform around clarity, speed, and long-term technical scalability so every customer touchpoint performs seamlessly.”`,
    quoteAuthorName: "Sunil Panchani",
    quoteAuthorRole: "Founder & Director",
    quoteAuthorAvatar: SUNIL_AVATAR,
    insightsHeading: "Shaping a digital experience built to convert",
    insightsParagraphs: [
      `To elevate ${item.brand}’s user journey, our engineering and UX leads mapped primary customer touchpoints and eliminated performance bottlenecks across mobile and desktop viewports.`,
      `The resulting architecture pairs structured visual clarity with dependable backend workflows.`,
    ],
    solutions: [item.deliverable, ...item.tags.slice(0, 3)],
    techStack: [...item.tags],
    implementationHeading: `Built cleanly for ${item.brand}`,
    implementationParagraphs: [
      item.description,
      `Modular components, clean semantic markup, and performance-tuned assets ensure effortless updates and consistent multi-device reliability.`,
    ],
    implementationImage: item.image,
    outcomeHeading: `Delivering measurable performance for ${item.brand}`,
    outcomeParagraphs: [
      `The launched solution establishes a resilient, conversion-ready digital flagship tailored to ${item.industry.toLowerCase()} growth.`,
    ],
    metrics: [
      { value: "99.9%", label: "Production platform stability across global markets" },
      { value: "100%", label: `Aligned with ${item.deliverable}` },
    ],
    lastWordsHeading: `Built to scale alongside ${item.brand}`,
    lastWordsIntro: `Designed with clean code and long-term maintainability at the core:`,
    lastWordsChecklist: [
      "Responsive cross-device UX",
      "Clean modular component structure",
      "Fast asset and page delivery",
      "Scalable integration architecture",
      "SEO & accessibility ready",
      "Ongoing engineering support",
    ],
    lastWordsClosing: [
      `TechForbs continues supporting ${item.brand} as its digital roadmap evolves.`,
    ],
    galleryImages: [item.image, item.image],
    bgColor: item.bgColor,
    tags: [...item.tags],
  };
}

export function getPortfolioCaseStudy(
  slug: string,
  allItems: PortfolioShowcaseItem[] = PORTFOLIO_SHOWCASE_DATA,
  storedStudy?: PortfolioCaseStudy | null
): { study: PortfolioCaseStudy; moreCases: PortfolioShowcaseItem[] } | null {
  const matchedItem = allItems.find((item) => item.id === slug);
  const preset = PORTFOLIO_CASE_STUDIES[slug];
  const defaultCard = PORTFOLIO_SHOWCASE_DATA.find((i) => i.id === slug);

  if (!matchedItem && !preset && !storedStudy) {
    return null;
  }

  const base = matchedItem ?? defaultCard;

  let study: PortfolioCaseStudy;
  if (storedStudy) {
    study = {
      ...storedStudy,
      id: slug,
      ...(matchedItem
        ? {
            brand: matchedItem.brand,
            industry: matchedItem.industry,
            bgColor: matchedItem.bgColor,
            tags: matchedItem.tags,
          }
        : {}),
    };
  } else if (preset) {
    const isCustomCardImage = Boolean(
      matchedItem && defaultCard && matchedItem.image !== defaultCard.image
    );
    study = {
      ...preset,
      ...(matchedItem
        ? {
            brand: matchedItem.brand,
            industry: matchedItem.industry,
            bgColor: matchedItem.bgColor,
            tags: matchedItem.tags,
            ...(isCustomCardImage ? { heroImage: matchedItem.image } : {}),
          }
        : {}),
    };
  } else {
    study = buildDefaultCaseStudyForCard(base!);
  }

  const moreCases = allItems.filter((item) => item.id !== study.id).slice(0, 3);
  return { study, moreCases };
}
