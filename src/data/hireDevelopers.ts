import type { HeroIconKind } from "./servicePortalTypes";

export interface HireStat {
  value: string;
  label: string;
}

export interface HireModelCard {
  name: string;
  description: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface HireFaqItem {
  question: string;
  answer: string;
}

export interface HireDeveloperConfig {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  hero: {
    icon: HeroIconKind;
    kicker: string;
    titlePrefix: string;
    circledWord: string;
    titleSuffix: string;
    description: string;
    ctaLabel: string;
    roleTitle: string;
    experienceTag: string;
    stackTags: string[];
    focusLabel: string;
  };
  clientsHeading: string;
  overview: {
    kicker: string;
    heading: string;
    subheading: string;
    introParagraphs: string[];
    benefitsLead: string;
    benefitsList: string[];
    expertiseParagraphs: string[];
    capabilitiesList: string[];
    closingParagraphs: string[];
  };
  numbers: {
    heading: string;
    stats: HireStat[];
  };
  whyChoose: {
    advantageKicker: string;
    heading: string;
    paragraphs: string[];
    ctaLabel: string;
  };
  hiringModels: {
    heading: string;
    subtitle: string;
    models: HireModelCard[];
  };
  midCta: {
    heading: string;
    description: string;
    ctaLabel: string;
  };
  bottomCta: {
    prefix: string;
    accent: string;
    suffix: string;
  };
  faqs: HireFaqItem[];
  contact: {
    heading: string;
    subtitle: string;
    badge: string;
  };
}

export const HIRE_DEVELOPER_PAGES: Record<string, HireDeveloperConfig> = {
  "hire-shopify-developers": {
    slug: "hire-shopify-developers",
    metaTitle: "Hire Shopify Developers | Certified Experts | TechForbs",
    metaDescription:
      "Hire Shopify developers to build high-performing, scalable, and conversion-focused eCommerce stores. Certified Shopify experts at TechForbs.",
    keywords: [
      "Hire Shopify Developers",
      "Shopify Expert",
      "Shopify Theme Development",
      "Shopify Store Optimization",
      "TechForbs",
    ],
    hero: {
      icon: "shopify",
      kicker: "24–48 HR ONBOARDING · CERTIFIED SHOPIFY TALENT",
      titlePrefix: "Hire",
      circledWord: "Shopify",
      titleSuffix: "Developers",
      description:
        "Hire Shopify developers to build high-performing, scalable, and conversion-focused eCommerce stores. At TechForbs, our experts combine deep Shopify expertise with advanced customization crafting pixel-perfect themes, seamless app integrations, and enterprise-grade solutions trusted by global brands.",
      ctaLabel: "Hire Shopify Developer",
      roleTitle: "Senior Shopify & Plus Engineer",
      experienceTag: "5–10+ Yrs Storefront & Liquid Exp.",
      stackTags: ["Liquid & OS 2.0", "Shopify Plus", "Custom Apps", "Core Web Vitals"],
      focusLabel: "Checkout & Storefront Architecture",
    },
    clientsHeading: "Our Clients",
    overview: {
      kicker: "SHOPIFY DEVELOPMENT",
      heading: "Hire Shopify Developers:",
      subheading: "Unlock Your Business Potential",
      introParagraphs: [
        "When you hire certified Shopify developers, you’re setting your business up for success. Our team of skilled designers, consultants, and Shopify experts bring years of experience and in-depth knowledge to the table, ensuring your eCommerce venture achieves remarkable results.",
        "In today’s competitive marketplace, having a reliable expert to manage and optimize your Shopify store is crucial. A professional Shopify developer can help elevate your business with precision and deliver a seamless experience on this premium platform.",
      ],
      benefitsLead:
        "Shopify is a trusted eCommerce platform known for its efficiency, reliability, and robust features that ensure your business operates smoothly. By working with our expert Shopify developers, you can take advantage of services like:",
      benefitsList: [
        "Multi-channel sales integration",
        "Comprehensive financial reporting",
        "Fraud analysis tools",
        "Unlimited product listings",
      ],
      expertiseParagraphs: [
        "With over a decade of experience, our team thoroughly understands your business needs, challenges, and goals. We deliver tailor-made solutions that align with your market requirements and help you achieve measurable success.",
        "At Techforbs, we constantly evolve by leveraging cutting-edge tools, technologies, and resources to provide exceptional Shopify development services. Our certified Shopify developers specialize in creating personalized and scalable solutions tailored to your unique customer base.",
      ],
      capabilitiesList: [
        "Custom Shopify Theme Development",
        "Plugin and Extension Integration",
        "Shopify Store Support and Maintenance",
        "Troubleshooting and Query Handling",
        "Shopify Customization and Personalization",
      ],
      closingParagraphs: [
        "Shopify has emerged as one of the fastest-growing eCommerce platforms, thanks to its flexibility and scalability. By hiring Shopify developers from Techforbs, you’ll gain access to a team of certified experts dedicated to achieving your business objectives.",
        "Let us help you unlock the full potential of Shopify and drive your business forward.",
        "Are you ready to hire Shopify developers who are experienced, certified, and committed to delivering exceptional results? Contact Techforbs now, and let’s turn your vision into reality.",
      ],
    },
    numbers: {
      heading: "Techforbs In Numbers",
      stats: [
        { value: "14+", label: "Years of Experience" },
        { value: "24+", label: "Satisfied Clients" },
        { value: "50+", label: "Projects Completed" },
        { value: "98%", label: "Retention Rate" },
      ],
    },
    whyChoose: {
      advantageKicker:
        "The TechForbs Advantage: Your Trusted Partner for Scalable Shopify Solutions",
      heading: "Why Choose TechForbs to Optimize Your Shopify Website?",
      paragraphs: [
        "At TechForbs, we specialize in optimizing Shopify websites and apps to deliver exceptional speed, clean code structure, and maximum SEO impact. Our team fine-tunes every layer of your storefront from theme performance and liquid files to app efficiency to ensure faster load times and stronger technical foundations. These optimizations not only enhance your Google rankings, but also create smoother, frictionless shopping experiences that convert better. Whether you’re launching a brand-new store or scaling an existing one, we build Shopify setups that are technically sound, lightning-fast, and growth ready.",
        "We focus on performance-driven strategies that improve both user experience and search engine visibility. Our Shopify experts optimize Core Web Vitals, mobile responsiveness, page structure, metadata, and on-page content all crucial factors for boosting your organic visibility. Every adjustment we make supports better crawlability for Google and a seamless experience for your customers. By partnering with TechForbs, you’re investing in a future-proof Shopify store that ranks higher, loads faster, and delivers a consistent, high-quality shopping experience across all devices.",
      ],
      ctaLabel: "Contact Us Today",
    },
    hiringModels: {
      heading: "Top-Tier Shopify Developers Hiring Model",
      subtitle:
        "Flexible engagement options built to match your roadmap, sprint cadence, and budget.",
      models: [
        {
          name: "Flexible Hours",
          description:
            "Hire a Shopify developer on an hourly basis and enjoy full flexibility. Ideal for short-term tasks, optimizations, or on-demand updates, this model lets you pay as you go. You get complete control over hours, weekly billing, and full code ownership without long-term commitment.",
          ctaLabel: "Plans & Pricing",
        },
        {
          name: "Dedicated Resource",
          description:
            "Engage a full-time Shopify expert dedicated entirely to your project. Perfect for businesses that need consistent development, store management, or SEO scaling. Your developer works as an extension of your team, aligned with your workflow and time zone.",
          ctaLabel: "Plans & Pricing",
          featured: true,
        },
        {
          name: "Hire Team",
          description:
            "Build and scale faster with a dedicated Shopify team tailored to your goals. This model includes developers, designers, and QA specialists for complete eCommerce solutions. Ideal for growing businesses or enterprise stores that require long-term support and strategic execution.",
          ctaLabel: "Plans & Pricing",
        },
      ],
    },
    midCta: {
      heading:
        "Transform your ideas into products with a team of committed professionals",
      description:
        "Build a custom, secure, and reliable product that will leave your competitors behind",
      ctaLabel: "Contact us",
    },
    bottomCta: {
      prefix: "Ready to scale with",
      accent: "Shopify",
      suffix: "experts?",
    },
    faqs: [
      {
        question: "Why should you hire a Shopify developer from TechForbs?",
        answer:
          "TechForbs provides certified Shopify developers who are experts in theme development, SEO, performance tuning, and app integrations. With flexible hiring models, transparent communication, and scalable solutions, we help you build and grow your eCommerce business with confidence.",
      },
      {
        question: "What services can you expect from TechForbs Shopify developers?",
        answer:
          "You get end-to-end Shopify services custom theme design, app development, plugin integration, SEO optimization, store migration, and ongoing support. Our team ensures your store performs better, looks great, and sells more.",
      },
      {
        question: "Which hiring model is right for you: hourly, dedicated, or team?",
        answer:
          "Choose hourly for short-term tasks, dedicated to ongoing support, or a full team for complex, large-scale projects. Each model is tailored to match your goals, budget, and timeline. We help you pick the best fit for your needs.",
      },
      {
        question: "Are TechForbs developers certified Shopify experts?",
        answer:
          "You work with certified Shopify developers who stay updated with the latest platform features and best practices. They’re skilled in Liquid, performance optimization, and scalable development.",
      },
      {
        question: "Can you migrate your existing store to Shopify?",
        answer:
          "Whether you’re on WooCommerce, Magento, BigCommerce, or another platform, we ensure a smooth, secure transition to Shopify retaining your data, products, SEO structure, and customer history.",
      },
      {
        question: "Do you get post-launch support and maintenance?",
        answer:
          "Yes. We provide ongoing Shopify store support including theme and app updates, troubleshooting, Core Web Vitals monitoring, security checks, and feature enhancements after launch.",
      },
      {
        question: "What does it cost to hire a Shopify developer?",
        answer:
          "Your cost depends on the scope and hiring model. We offer competitive hourly rates, monthly packages, and custom plans for team engagement. You can request a free consultation to get a tailored quote.",
      },
      {
        question: "How quickly can our developer start working?",
        answer:
          "We can usually assign a Shopify developer within 24–48 hours. Once you’re onboarded, we align scope, communication tools, and goals to begin without delay.",
      },
      {
        question: "Will you have direct control over your project and developer?",
        answer:
          "You manage the tasks and priorities while staying in direct touch with your developer via Slack, Zoom, Trello, or any tool you prefer. We follow your lead.",
      },
      {
        question: "Is your intellectual property protected?",
        answer:
          "We sign NDAs, and all code and assets developed are your intellectual property. Your data and ideas are safe with us.",
      },
      {
        question: "Can TechForbs optimize your current Shopify store?",
        answer:
          "We help improve speed, SEO, and UX. Our team handles Core Web Vitals (LCP, CLS, FID), structured data, meta tags, sitemaps, and more to enhance your visibility and conversion rates.",
      },
      {
        question: "Do you need technical knowledge to work with TechForbs developers?",
        answer:
          "Not at all. We guide you through every step with clear communication and support. Whether you’re a founder, marketer, or manager, we make the process seamless and stress-free.",
      },
    ],
    contact: {
      heading: "Connect with Certified Shopify Experts Today",
      subtitle:
        "Share your details below and we’ll get in touch to discuss a solution tailored to your goals.",
      badge: "Your Growth Is Our Priority",
    },
  },

  "hire-woocommerce-developers": {
    slug: "hire-woocommerce-developers",
    metaTitle: "Hire WooCommerce Developers | Custom Stores | TechForbs",
    metaDescription:
      "Hire WooCommerce developers to craft high-performing, WordPress-powered eCommerce solutions. Scalable, enterprise-grade online stores by TechForbs.",
    keywords: [
      "Hire WooCommerce Developers",
      "WooCommerce Development",
      "WordPress eCommerce",
      "Custom WooCommerce Plugins",
      "TechForbs",
    ],
    hero: {
      icon: "cart",
      kicker: "24–48 HR ONBOARDING · WOOCOMMERCE EXPERTS",
      titlePrefix: "Hire",
      circledWord: "WooCommerce",
      titleSuffix: "Developers",
      description:
        "Hire WooCommerce developers to craft high-performing, WordPress-powered eCommerce solutions. At TechForbs, our experts bring deep domain knowledge and advanced customization skills to deliver scalable, enterprise-grade online stores trusted by global brands.",
      ctaLabel: "Hire WooCommerce Developer",
      roleTitle: "Senior WooCommerce Architect",
      experienceTag: "5–10+ Yrs WordPress & PHP Exp.",
      stackTags: ["Custom Plugins", "Checkout Flows", "Payment APIs", "High-Scale DB"],
      focusLabel: "Scalable WordPress Commerce",
    },
    clientsHeading: "Our Clients",
    overview: {
      kicker: "WOOCOMMERCE ENGINEERING",
      heading: "Hire WooCommerce Developers:",
      subheading: "Maximize Your WordPress eCommerce Potential",
      introParagraphs: [
        "Hiring experienced WooCommerce developers from TechForbs ensures your online store is built to scale. Our developers are highly skilled in plugin development, theme customization, API integrations, and conversion-focused store optimization.",
        "With WooCommerce’s flexibility and WordPress’s content power, your eCommerce site will have the performance and features it needs to succeed. Whether launching a new store or upgrading an existing one, we help you stay ahead of the competition.",
      ],
      benefitsLead:
        "WooCommerce is an open-source, highly customizable platform that enables you to:",
      benefitsList: [
        "Add unlimited products and variations",
        "Integrate secure payment gateways",
        "Customize checkout flows",
        "Extend functionality via plugins",
      ],
      expertiseParagraphs: [
        "At TechForbs, we go beyond setup. Our developers align your WooCommerce build with your brand and marketing strategy to drive growth and ROI.",
        "We bring 14+ years of development experience and stay current with WooCommerce's evolving ecosystem. Our developers ensure compatibility, speed, and mobile responsiveness while following WordPress best practices and WooCommerce standards.",
      ],
      capabilitiesList: [
        "WooCommerce Theme Customization",
        "Custom Plugin Development",
        "Store Migration to WooCommerce",
        "Payment Gateway Integration",
        "Performance Optimization",
      ],
      closingParagraphs: [
        "Our developers don’t just build, they strategize, optimize, and scale. We combine powerful UX design with robust backend coding to deliver a seamless shopping experience.",
        "Need expert help to build or grow your WooCommerce store? Reach out to TechForbs and let us deliver a high-converting eCommerce solution tailored to your goals.",
      ],
    },
    numbers: {
      heading: "Techforbs In Numbers",
      stats: [
        { value: "14+", label: "Years of Experience" },
        { value: "24+", label: "Satisfied Clients" },
        { value: "98%", label: "Retention Rate" },
        { value: "50+", label: "Projects Completed" },
        { value: "10+", label: "Countries Served" },
      ],
    },
    whyChoose: {
      advantageKicker:
        "The TechForbs Advantage: Your Trusted Partner for Scalable WooCommerce Solutions",
      heading: "Why Choose TechForbs to Optimize Your WooCommerce Website?",
      paragraphs: [
        "At TechForbs, we specialize in optimizing WooCommerce stores to deliver blazing-fast performance, clean backend architecture, and maximum SEO impact. Our team meticulously refines every element of your online store—from theme performance and plugin efficiency to checkout flow and database optimization—to ensure seamless user experiences and faster load times. These enhancements not only boost your Google search rankings but also improve conversions and reduce cart abandonment. Whether you’re launching a new WooCommerce store or scaling your current one, we build secure, high-performance setups that are fully optimized for growth.",
        "We implement performance-first strategies that elevate user experience and search engine visibility. Our WooCommerce experts optimize Core Web Vitals, mobile responsiveness, metadata, schema integration, product page structure, and on-page content—ensuring better organic reach and discoverability. Every enhancement we make improves crawlability, site navigation, and customer engagement. Partnering with TechForbs means investing in a future-ready WooCommerce store that’s fast, scalable, and delivers consistent, high-quality shopping experiences across devices.",
      ],
      ctaLabel: "Contact Us Today",
    },
    hiringModels: {
      heading: "Top-Tier WooCommerce Developers Hiring Model",
      subtitle:
        "Choose flexible hours, a dedicated WooCommerce engineer, or an end-to-end eCommerce squad.",
      models: [
        {
          name: "Flexible Hours",
          description:
            "Hire WooCommerce developers on-demand for store updates, performance tuning, or plugin setup. Flexible billing and no long-term obligations.",
          ctaLabel: "Plans & Pricing",
        },
        {
          name: "Dedicated Resource",
          description:
            "Need full-time support? Get a dedicated WooCommerce expert aligned with your business hours and priorities.",
          ctaLabel: "Plans & Pricing",
          featured: true,
        },
        {
          name: "Hire Team",
          description:
            "Launch and scale fast with a team of developers, designers, and QA engineers. Ideal for large builds and feature-rich eCommerce solutions.",
          ctaLabel: "Plans & Pricing",
        },
      ],
    },
    midCta: {
      heading:
        "Transform your ideas into products with a team of committed professionals",
      description:
        "Build a custom, secure, and reliable product that will leave your competitors behind",
      ctaLabel: "Contact us",
    },
    bottomCta: {
      prefix: "Ready to scale with",
      accent: "WooCommerce",
      suffix: "experts?",
    },
    faqs: [
      {
        question: "Why should you hire a WooCommerce developer from TechForbs?",
        answer:
          "Our WooCommerce developers are WordPress veterans with eCommerce expertise. We focus on speed, UX, plugin efficiency, and conversion, ensuring your store succeeds.",
      },
      {
        question:
          "What services can you expect from TechForbs WooCommerce developers?",
        answer:
          "Custom theme development, API integration, checkout optimization, plugin fixes, SEO enhancements, and long-term support.",
      },
      {
        question: "Which hiring model is right for you: hourly, dedicated, or team?",
        answer:
          "Choose hourly for urgent tasks, dedicated for consistent scaling, or a full team for advanced store builds and integrations.",
      },
      {
        question: "Are TechForbs developers certified WooCommerce experts?",
        answer:
          "Yes. Our developers are WooCommerce-certified with proven experience in custom solutions and WordPress frameworks.",
      },
      {
        question: "Can you migrate your existing store to WooCommerce?",
        answer:
          "Absolutely. We provide seamless migration services from Shopify, Magento, Wix, and more with complete data integrity.",
      },
      {
        question: "Do you get post-launch support and maintenance?",
        answer:
          "Yes. We offer performance monitoring, plugin updates, bug fixes, and feature enhancements post-deployment.",
      },
      {
        question: "What does it cost to hire a WooCommerce developer?",
        answer:
          "Our pricing is flexible—hourly, monthly, or project-based. Contact us for a quote based on your goals.",
      },
      {
        question: "How quickly can our developer start working?",
        answer:
          "We onboard most clients within 24–48 hours. Our process ensures fast alignment and communication setup.",
      },
      {
        question: "Will you have direct control over your project and developer?",
        answer:
          "Yes. You manage the scope and set priorities while collaborating via your preferred tools like Slack, ClickUp, or Zoom.",
      },
      {
        question: "Is your intellectual property protected?",
        answer:
          "Yes. NDAs are standard, and all deliverables remain your property. Your security is our priority.",
      },
      {
        question: "Can TechForbs optimize your current WooCommerce store?",
        answer:
          "Yes. We improve speed, UX, SEO, mobile responsiveness, and fix performance bottlenecks.",
      },
      {
        question:
          "Do you need technical knowledge to work with TechForbs developers?",
        answer:
          "Not at all. We handle the tech, so you can focus on your business. We guide every step in plain language.",
      },
    ],
    contact: {
      heading: "Connect with Certified WooCommerce Experts Today",
      subtitle:
        "Share your details below and we’ll get in touch to discuss a solution tailored to your goals.",
      badge: "Your Growth Is Our Priority",
    },
  },

  "hire-wordpress-developers": {
    slug: "hire-wordpress-developers",
    metaTitle: "Hire WordPress Developers | Custom Themes | TechForbs",
    metaDescription:
      "Hire skilled WordPress developers to build fast, scalable websites tailored to your business. Custom themes, plugins, and optimization by TechForbs.",
    keywords: [
      "Hire WordPress Developers",
      "WordPress Theme Development",
      "Custom WordPress Plugins",
      "Core Web Vitals WordPress",
      "TechForbs",
    ],
    hero: {
      icon: "layers",
      kicker: "24–48 HR ONBOARDING · WORDPRESS SPECIALISTS",
      titlePrefix: "Hire",
      circledWord: "WordPress",
      titleSuffix: "Developers",
      description:
        "Hire skilled WordPress developers to build feature-rich, scalable websites tailored to your business needs. At TechForbs, our experts leverage the power of WordPress to create seamless integrations, custom functionalities, and high-performance digital experiences that drive growth for your brand.",
      ctaLabel: "Hire WordPress Developer",
      roleTitle: "Senior WordPress CMS Lead",
      experienceTag: "5–10+ Yrs Custom Themes & Plugins",
      stackTags: ["Gutenberg / ACF", "Custom Themes", "Multisite", "Technical SEO"],
      focusLabel: "Enterprise CMS & Speed Tuning",
    },
    clientsHeading: "Our Clients",
    overview: {
      kicker: "WORDPRESS DEVELOPMENT",
      heading: "Hire WordPress Developers:",
      subheading: "Build Secure, Scalable Websites",
      introParagraphs: [
        "When you hire certified WordPress developers from TechForbs, you're investing in unmatched versatility, security, and performance. Our skilled team of designers, plugin experts, and CMS specialists ensures your WordPress site meets modern standards and user expectations.",
        "Whether you need custom themes, plugin development, WooCommerce integration, or site migration, our WordPress developers can help you scale efficiently with precision and agility.",
      ],
      benefitsLead:
        "WordPress powers over 40% of the web and for good reason. It’s flexible, SEO-friendly, and endlessly customizable. With TechForbs developers, you get:",
      benefitsList: [
        "Fully responsive and mobile-first designs",
        "Fast loading speeds and Core Web Vitals compliance",
        "Custom post types and page builders",
        "SEO-optimized architecture",
        "Integration with CRMs, APIs, and payment gateways",
      ],
      expertiseParagraphs: [
        "With 14+ years of experience, we bring deep understanding of industry verticals, user behavior, and technical architecture to deliver high-performing WordPress websites tailored to your goals.",
        "From complex enterprise-grade websites to lightweight blogs and WooCommerce stores, our certified developers can manage the full development cycle design to deployment. We ensure quality, speed, and post-launch support.",
      ],
      capabilitiesList: [
        "Custom WordPress Theme Development",
        "Plugin Development & Integration",
        "WooCommerce Store Setup & Scaling",
        "CMS Customization & Multisite Setup",
        "WordPress Site Migration & Speed Optimization",
      ],
      closingParagraphs: [
        "Because you deserve a partner who can combine creativity with performance. Our WordPress developers work as your extended team, adapting to your workflow, timezone, and project goals.",
        "Looking for top-rated WordPress developers with proven results? Contact TechForbs now, and bring your website vision to life with confidence.",
      ],
    },
    numbers: {
      heading: "Techforbs In Numbers",
      stats: [
        { value: "14+", label: "Years of Experience" },
        { value: "24+", label: "Satisfied Clients" },
        { value: "98%", label: "Retention Rate" },
        { value: "50+", label: "Projects Completed" },
        { value: "10+", label: "Countries Served" },
      ],
    },
    whyChoose: {
      advantageKicker:
        "The TechForbs Advantage: Your Trusted Partner for Scalable WordPress Solutions",
      heading: "Why Choose TechForbs to Optimize Your WordPress Website?",
      paragraphs: [
        "At TechForbs, we specialize in optimizing WordPress websites and custom themes to deliver exceptional speed, clean code architecture, and maximum SEO impact. Our team fine-tunes every layer of your WordPress site—from theme performance and plugin efficiency to database optimization—to ensure faster load times and stronger technical foundations. These enhancements not only improve your Google rankings but also create smoother, frictionless user experiences that drive better conversions. Whether you’re launching a new WordPress site or scaling an existing one, we build solutions that are technically robust, lightning-fast, and ready for growth.",
        "We focus on performance-driven strategies that enhance both user experience and search engine visibility. Our skilled WordPress experts optimize Core Web Vitals, mobile responsiveness, page structure, metadata, schema markup, and on-page content—each a crucial factor in boosting your organic visibility. From fine-tuning plugins to refining theme architecture, every technical adjustment we implement supports better crawlability for Google and delivers a seamless, frustration-free browsing experience for your visitors. By partnering with TechForbs, you’re investing in a future-proof WordPress website that ranks higher, loads significantly faster, and delivers a consistent, high-quality digital experience across all devices.",
      ],
      ctaLabel: "Contact Us Today",
    },
    hiringModels: {
      heading: "Top-Tier WordPress Developers Hiring Model",
      subtitle:
        "Scale your content, CMS architecture, or WooCommerce roadmap with flexible hiring models.",
      models: [
        {
          name: "Flexible Hours",
          description:
            "Hire a WordPress developer on-demand. Ideal for short-term changes, plugin tweaks, or page design updates. You control the hours and pay-as-you-go.",
          ctaLabel: "Plans & Pricing",
        },
        {
          name: "Dedicated Resource",
          description:
            "Assign a full-time WordPress developer to your project. Perfect for businesses needing continuous development, blog/content updates, or eCommerce enhancements.",
          ctaLabel: "Plans & Pricing",
          featured: true,
        },
        {
          name: "Hire Team",
          description:
            "Need a complete WordPress team? Get access to designers, developers, SEO specialists, and QA for holistic development and post-launch scaling.",
          ctaLabel: "Plans & Pricing",
        },
      ],
    },
    midCta: {
      heading:
        "Transform your ideas into products with a team of committed professionals",
      description:
        "Build a custom, secure, and reliable product that will leave your competitors behind",
      ctaLabel: "Contact us",
    },
    bottomCta: {
      prefix: "Ready to scale with",
      accent: "WordPress",
      suffix: "experts?",
    },
    faqs: [
      {
        question: "Why should you hire a WordPress developer from TechForbs?",
        answer:
          "Because we bring certified WordPress experts, SEO strategists, and UX designers together to deliver business-focused websites. We align with your goals, timelines, and tools.",
      },
      {
        question:
          "What services can you expect from TechForbs WordPress developers?",
        answer:
          "From custom theme design, plugin integration, API work, WooCommerce stores, to performance optimization — we cover the full WordPress stack.",
      },
      {
        question: "Which hiring model is right for you: hourly, dedicated, or team?",
        answer:
          "Pick hourly for tasks, dedicated for consistent work, and team model for full-site builds and maintenance. We help match the right model to your scale.",
      },
      {
        question: "Are TechForbs developers experienced in WordPress?",
        answer:
          "Yes. Our team includes developers with 5–10+ years of hands-on WordPress experience, including Gutenberg, Elementor, ACF, and custom plugin development.",
      },
      {
        question: "Can you migrate your existing site to WordPress?",
        answer:
          "Absolutely. We offer safe, SEO-friendly migrations from Joomla, Wix, Squarespace, Magento, or custom platforms to WordPress with no content loss.",
      },
      {
        question: "Do you offer post-launch support and updates?",
        answer:
          "Yes. We provide maintenance, updates, backups, uptime monitoring, and SEO audits to keep your site fast, safe, and visible.",
      },
      {
        question: "How much does it cost to hire a WordPress developer?",
        answer:
          "It varies by scope. Hourly starts at competitive rates, and monthly packages are available. Schedule a free consultation for a detailed estimate.",
      },
      {
        question: "How fast can development begin?",
        answer:
          "Our WordPress experts are ready to start within 24–48 hours. After onboarding, we begin sprint planning and align on tools and milestones.",
      },
      {
        question: "Will I have control over my project?",
        answer:
          "Yes, you’ll get full visibility, manage tasks directly, and work with your assigned developer via Slack, Zoom, or your preferred tools.",
      },
      {
        question: "Is my IP safe with you?",
        answer:
          "Completely. We sign NDAs and ensure 100% IP ownership — code, content, and assets are yours.",
      },
      {
        question: "Can you optimize my current WordPress site?",
        answer:
          "Yes. We help with Core Web Vitals, caching, SEO, and UX improvements for better performance and search visibility.",
      },
      {
        question: "Do I need to be technical to work with you?",
        answer:
          "Nope. We simplify everything — from briefing to delivery. Our team speaks your language, not just code.",
      },
    ],
    contact: {
      heading: "Connect with Certified WordPress Experts Today",
      subtitle:
        "Share your details below and we’ll get in touch to discuss a solution tailored to your goals.",
      badge: "Your Growth Is Our Priority",
    },
  },

  "hire-php-developers": {
    slug: "hire-php-developers",
    metaTitle: "Hire PHP Developers | Laravel & Backend Devs | TechForbs",
    metaDescription:
      "Hire skilled PHP developers to build secure, scalable web apps, RESTful APIs, Laravel, and custom backend platforms tailored to your business needs.",
    keywords: [
      "Hire PHP Developers",
      "Laravel Developers",
      "Custom PHP Web Applications",
      "PHP Backend Engineering",
      "TechForbs",
    ],
    hero: {
      icon: "code",
      kicker: "24–48 HR ONBOARDING · SENIOR PHP ENGINEERS",
      titlePrefix: "Hire",
      circledWord: "PHP",
      titleSuffix: "Developers",
      description:
        "Hire skilled PHP developers to build robust, scalable web solutions tailored to your business needs. At TechForbs, our experts use the latest PHP technologies to deliver dynamic websites and applications that drive success and growth for your brand.",
      ctaLabel: "Hire PHP Developer",
      roleTitle: "Senior PHP & Laravel Engineer",
      experienceTag: "5–10+ Yrs Backend & API Architecture",
      stackTags: ["Laravel / Symfony", "REST & GraphQL", "MySQL / Postgres", "Cloud DevOps"],
      focusLabel: "SaaS Backends & API Systems",
    },
    clientsHeading: "Our Clients",
    overview: {
      kicker: "PHP & LARAVEL STACK",
      heading: "Hire PHP Developers:",
      subheading: "Empower Your Digital Foundation",
      introParagraphs: [
        "When you hire professional PHP developers from TechForbs, you get access to backend specialists who understand the architecture behind successful websites and web applications. Our team brings over a decade of experience, delivering scalable, and secure solutions for businesses across industries.",
        "PHP powers over 75% of websites worldwide including platforms like WordPress, Laravel, and Magento making it a cornerstone of modern web development. Our PHP programmers specialize in writing clean, reusable code that aligns with your business goals and drives functionality and performance.",
      ],
      benefitsLead:
        "PHP is a flexible, open-source language perfect for developing custom content management systems, CRM platforms, SaaS tools, and dynamic websites. With TechForbs PHP developers, you benefit from:",
      benefitsList: [
        "Cost-effective backend development",
        "Secure authentication systems",
        "API and third-party integration",
        "Rapid prototyping & MVPs",
        "High compatibility with MySQL, PostgreSQL, and NoSQL",
      ],
      expertiseParagraphs: [
        "With deep insight into modern development workflows, we help you unlock PHP’s full potential and tailor it to your application’s specific architecture.",
        "At TechForbs, we continuously refine our development practices using agile methodology, DevOps culture, and advanced testing to deliver PHP applications that are fast, stable, and scalable. We offer full-cycle PHP development, from ideation to post-launch maintenance.",
      ],
      capabilitiesList: [
        "Custom Web Application Development",
        "PHP-based CMS Solutions",
        "RESTful API & Backend Integration",
        "PHP Maintenance & Upgrade Services",
        "Laravel, CodeIgniter, Symfony Development",
      ],
      closingParagraphs: [
        "Our vetted PHP programmers have deep experience in developing tailored digital platforms using pure PHP as well as frameworks. Whether you need a CRM, enterprise system, SaaS product, or eCommerce backend, TechForbs ensures your product is future-ready, secure, and efficient.",
        "Ready to hire PHP developers who are reliable, skilled, and outcome-focused? Contact TechForbs today and let us build the solid backend foundation your digital product deserves.",
      ],
    },
    numbers: {
      heading: "Techforbs In Numbers",
      stats: [
        { value: "14+", label: "Years of Experience" },
        { value: "24+", label: "Satisfied Clients" },
        { value: "98%", label: "Retention Rate" },
        { value: "50+", label: "Projects Completed" },
        { value: "10+", label: "Countries Served" },
      ],
    },
    whyChoose: {
      advantageKicker:
        "The TechForbs Advantage: Your Trusted Partner for Scalable PHP Solutions",
      heading: "Why Choose TechForbs to Optimize Your PHP Website?",
      paragraphs: [
        "At TechForbs, we specialize in optimizing PHP websites and web applications to deliver exceptional speed, clean code structure, and maximum SEO impact. Our team fine-tunes every layer of your platform from server-side execution and database queries to caching efficiency to ensure faster load times and stronger technical foundations. These optimizations not only enhance your Google rankings, but also create smoother, frictionless user experiences that convert better. Whether you’re launching a brand-new platform or scaling an existing one, we build PHP setups that are technically sound, lightning-fast, and growth ready.",
        "We focus on performance-driven strategies that improve both user experience and search engine visibility. Our PHP experts optimize Core Web Vitals, mobile responsiveness, page structure, metadata, and on-page architecture all crucial factors for boosting your organic visibility. Every adjustment we make supports better crawlability for Google and a seamless experience for your customers. By partnering with TechForbs, you’re investing in a future-proof PHP application that ranks higher, loads faster, and delivers a consistent, high-quality experience across all devices.",
      ],
      ctaLabel: "Contact Us Today",
    },
    hiringModels: {
      heading: "Top-Tier PHP Developers Hiring Model",
      subtitle:
        "Choose on-demand backend hours, a dedicated PHP programmer, or a full engineering pod.",
      models: [
        {
          name: "Flexible Hours",
          description:
            "Hire PHP developers on an hourly basis to handle urgent bug fixes, performance tuning, or small enhancements. You retain full control of hours, budget, and tasks.",
          ctaLabel: "Plans & Pricing",
        },
        {
          name: "Dedicated Resource",
          description:
            "Assign a full-time PHP programmer to your project. Ideal for ongoing application maintenance, CMS-based development, or product scaling.",
          ctaLabel: "Plans & Pricing",
          featured: true,
        },
        {
          name: "Hire Team",
          description:
            "Engage a full PHP team including backend developers, DevOps engineers, QA, and PMs for enterprise projects with complex architectures and high concurrency demands.",
          ctaLabel: "Plans & Pricing",
        },
      ],
    },
    midCta: {
      heading:
        "Transform your ideas into products with a team of committed professionals",
      description:
        "Build a custom, secure, and reliable product that will leave your competitors behind",
      ctaLabel: "Contact us",
    },
    bottomCta: {
      prefix: "Ready to scale with",
      accent: "PHP",
      suffix: "engineers?",
    },
    faqs: [
      {
        question: "Why should you hire a PHP developer from TechForbs?",
        answer:
          "TechForbs PHP developers bring deep knowledge of server-side scripting, API integrations, and performance tuning. We ensure your web platform is fast, secure, and built to scale.",
      },
      {
        question: "What services can you expect from TechForbs PHP developers?",
        answer:
          "From backend development, REST API creation, and CMS customization to full-stack PHP solutions, our team supports everything you need to build or scale your product.",
      },
      {
        question: "Which hiring model is right for you: hourly, dedicated, or team?",
        answer:
          "Choose hourly for urgent tasks, dedicated for consistent support, or a full team for robust development. We tailor plans to your needs.",
      },
      {
        question:
          "Are TechForbs developers experienced with modern PHP frameworks?",
        answer:
          "Yes. Our developers are proficient with Laravel, Symfony, Zend, CodeIgniter, and Slim frameworks and follow the latest coding standards.",
      },
      {
        question: "Can you migrate from another platform to a PHP-based system?",
        answer:
          "Yes. We help migrate from ASP.NET, Ruby, Python, or outdated PHP versions to modern frameworks with zero data loss and enhanced performance.",
      },
      {
        question: "Do you offer post-launch PHP application support?",
        answer:
          "Absolutely. Our support includes bug fixing, performance tuning, version upgrades, and code refactoring.",
      },
      {
        question: "What’s the cost to hire a PHP developer?",
        answer:
          "Rates depend on project scope and model. We offer flexible hourly pricing, monthly retainers, or full-team packages. Request a custom quote.",
      },
      {
        question: "How quickly can development start?",
        answer:
          "Most engagements begin within 48 hours of onboarding. We align with your tools, roadmap, and communication preferences from day one.",
      },
      {
        question: "Will I have direct control over the developer?",
        answer:
          "Yes. You manage them directly via Slack, Zoom, or Trello. You set the priorities—we deliver.",
      },
      {
        question: "Is my code and data secure?",
        answer:
          "All work is protected under NDA, and your intellectual property remains fully yours.",
      },
      {
        question: "Can TechForbs optimize legacy PHP codebases?",
        answer:
          "Yes. We modernize legacy code, improve database performance, and make your backend future ready.",
      },
      {
        question: "Do I need technical knowledge to work with your team?",
        answer:
          "Not at all. We provide full guidance and manage the complexity—so you focus on growth, not code.",
      },
    ],
    contact: {
      heading: "Connect with Certified PHP Experts Today",
      subtitle:
        "Share your details below and we’ll get in touch to discuss a solution tailored to your goals.",
      badge: "Your Growth Is Our Priority",
    },
  },

  "hire-ui-ux-designers": {
    slug: "hire-ui-ux-designers",
    metaTitle: "Hire UI/UX Designers | Web & Mobile Product | TechForbs",
    metaDescription:
      "Hire talented UI/UX designers to craft intuitive digital experiences, wireframes, design systems, and high-converting web and mobile apps at TechForbs.",
    keywords: [
      "Hire UI/UX Designers",
      "Product Design",
      "Figma Design Systems",
      "UX Audits & Prototyping",
      "TechForbs",
    ],
    hero: {
      icon: "design",
      kicker: "24–48 HR ONBOARDING · PRODUCT UI/UX DESIGNERS",
      titlePrefix: "Hire",
      circledWord: "UI/UX",
      titleSuffix: "Designers",
      description:
        "Hire talented UI/UX designers to craft engaging, intuitive digital experiences for your users. At TechForbs, our design experts blend creativity with functionality to deliver user-centric interfaces that elevate your brand. Let us help you turn ideas into seamless, visually compelling products that drive results.",
      ctaLabel: "Hire UI/UX Designer",
      roleTitle: "Lead Product UI/UX Designer",
      experienceTag: "5–10+ Yrs Design Systems & CRO",
      stackTags: ["Figma Systems", "Interactive Flows", "UX Audits", "Dev Handoff"],
      focusLabel: "Conversion-First Product Design",
    },
    clientsHeading: "Our Clients",
    overview: {
      kicker: "UI/UX DESIGN STUDIO",
      heading: "Hire UI/UX Designers:",
      subheading: "Craft Experiences That Convert",
      introParagraphs: [
        "When you hire UI/UX designers from TechForbs, you invest in interfaces that not only look beautiful but function intuitively. Our team specializes in creating seamless user journeys, tailored to your audience's needs and aligned with your brand identity.",
        "In a digital-first world, design is no longer optional—it's a business advantage. Our experienced UI/UX professionals blend research, wireframing, prototyping, and visual storytelling to maximize engagement and user retention.",
      ],
      benefitsLead:
        "Modern consumers expect intuitive, delightful experiences. With expert UI/UX design, you benefit from:",
      benefitsList: [
        "Improved user satisfaction and retention",
        "Higher conversion rates through optimized flows",
        "Reduced bounce rates with mobile-first design",
        "Stronger brand consistency and credibility",
      ],
      expertiseParagraphs: [
        "With deep domain knowledge across industries, TechForbs designers tailor interfaces for web apps, mobile apps, SaaS dashboards, eCommerce platforms, and more.",
        "At TechForbs, our UI/UX team goes beyond visuals—we engineer digital behavior. From user journey mapping to UI systems design, we use industry-best tools like Figma, Adobe XD, Sketch, and InVision to deliver experiences that scale.",
      ],
      capabilitiesList: [
        "Wireframing & Prototyping",
        "User Research & Persona Building",
        "Responsive Web Design",
        "App UI Design (iOS, Android, Web)",
        "UX Audits & Heuristic Evaluation",
      ],
      closingParagraphs: [
        "TechForbs empowers businesses to stand out through user-first design. Our designers collaborate with product managers, developers, and marketers to bring clarity and creativity at every phase of the project.",
        "Let’s build digital experiences that your users love and remember.",
        "Ready to hire UI/UX designers who balance innovation with usability? Contact TechForbs now to begin designing experiences that drive conversions.",
      ],
    },
    numbers: {
      heading: "Techforbs In Numbers",
      stats: [
        { value: "14+", label: "Years of Experience" },
        { value: "24+", label: "Satisfied Clients" },
        { value: "98%", label: "Retention Rate" },
        { value: "50+", label: "Projects Completed" },
        { value: "10+", label: "Countries Served" },
      ],
    },
    whyChoose: {
      advantageKicker:
        "The TechForbs Advantage: Your Trusted Partner for Result-Driven UI/UX Design",
      heading: "Why Choose TechForbs to Optimize Your UI/UX Website?",
      paragraphs: [
        "At TechForbs, we create high-performing digital interfaces that blend stunning visuals with strategic usability to drive measurable results. Our UI/UX team collaborates with developers and marketers to design layouts that are beautiful, intuitive, and conversion-focused. We analyze user behavior, heatmaps, and engagement patterns to craft experiences that feel natural and engaging. From initial wireframes to polished prototypes, every detail is aligned with your business goals and brand identity. We ensure responsive designs that adapt flawlessly across devices, enhancing accessibility and usability. Whether revamping an existing interface or building from scratch, we focus on modern, user-friendly solutions. With TechForbs, your digital presence becomes a tool that inspires trust, drives engagement, and delivers results.",
        "We follow a performance-first design approach that strengthens both user experience and SEO potential. Our layouts are mobile-first, navigation is intuitive, and visual hierarchy keeps visitors engaged longer. Each design choice supports higher dwell time, lower bounce rates, and improved search rankings. We integrate accessibility standards to ensure inclusivity and legal compliance across markets. Lightweight coding and optimized assets ensure designs load fast without sacrificing quality. Partnering with TechForbs means building an experience that’s captivating, reliable, and conversion-focused.",
      ],
      ctaLabel: "Contact Us Today",
    },
    hiringModels: {
      heading: "Top-Tier UI/UX Designers Hiring Model",
      subtitle:
        "Plug in design expertise on-demand, full-time inside sprints, or as a complete design pod.",
      models: [
        {
          name: "Flexible Hours",
          description:
            "Hire UI/UX designers on-demand for tasks like redesigning, landing page optimization, or mobile responsiveness fixes. Ideal for fast-moving product teams.",
          ctaLabel: "Plans & Pricing",
        },
        {
          name: "Dedicated Resource",
          description:
            "Have a full-time UI/UX expert aligned with your sprint cycles, roadmap, and stakeholder reviews. Perfect for scaling design ops and agile delivery.",
          ctaLabel: "Plans & Pricing",
          featured: true,
        },
        {
          name: "Hire Team",
          description:
            "Assemble a UI/UX squad including researchers, designers, and design leads to cover every stage of your design lifecycle from discovery to delivery.",
          ctaLabel: "Plans & Pricing",
        },
      ],
    },
    midCta: {
      heading:
        "Transform your ideas into products with a team of committed professionals",
      description:
        "Build a custom, secure, and reliable product that will leave your competitors behind",
      ctaLabel: "Contact us",
    },
    bottomCta: {
      prefix: "Ready to craft",
      accent: "UI/UX",
      suffix: "that converts?",
    },
    faqs: [
      {
        question: "Why should you hire a UI/UX designer from TechForbs?",
        answer:
          "Our designers blend research, creativity, and technical fluency to deliver modern, conversion-focused designs. We offer fast onboarding, flexible models, and collaborative support for startups and enterprises alike.",
      },
      {
        question: "What services can you expect from TechForbs UI/UX designers?",
        answer:
          "We offer user research, design audits, interface design, mobile UI, SaaS dashboards, branding alignment, design systems, and more—fully customized for your product needs.",
      },
      {
        question: "Which hiring model is right for you: hourly, dedicated, or team?",
        answer:
          "Hourly is best for quick tasks or audits. Dedicated fits long-term UI/UX work. Full teams are ideal for redesigns, app launches, or product development cycles.",
      },
      {
        question: "Are TechForbs designers experienced in modern tools?",
        answer:
          "Yes, we work with Figma, Adobe XD, Sketch, InVision, Zeplin, and Miro. Our team is fluent in systems thinking, responsive grids, and motion design.",
      },
      {
        question: "Can you redesign my existing app or website?",
        answer:
          "Absolutely. We can audit your current UI/UX, rework interfaces, and implement updates to improve usability, mobile performance, and overall conversions.",
      },
      {
        question: "Do you support handoffs to developers?",
        answer:
          "Yes. Our deliverables are developer-ready, annotated, and exportable. We support platforms like React, Vue, Flutter, and HTML/CSS standards.",
      },
      {
        question: "What does it cost to hire a UI/UX designer?",
        answer:
          "Our pricing is flexible—hourly, monthly retainers, or per-project basis. Contact us for a tailored quote depending on your needs.",
      },
      {
        question: "How soon can a designer join my team?",
        answer:
          "Typically, within 48 hours. We match you with a designer suited to your project type, domain, and style expectations.",
      },
      {
        question: "Will I have creative control?",
        answer:
          "Yes. We adapt to your brand guidelines, feedback loops, and stakeholder input. Collaboration is our default approach.",
      },
      {
        question: "Is the design work original and IP protected?",
        answer:
          "100%. All assets, files, and deliverables are yours. We sign NDAs and ensure data confidentiality.",
      },
      {
        question: "Do I need design knowledge to work with TechForbs designers?",
        answer:
          "Not at all. Whether you’re a startup founder or enterprise product owner, we make the design process collaborative and accessible.",
      },
    ],
    contact: {
      heading: "Connect with Certified UI/UX Designer Experts Today",
      subtitle:
        "Share your details below and we’ll get in touch to discuss a solution tailored to your goals.",
      badge: "Your Growth Is Our Priority",
    },
  },
};
