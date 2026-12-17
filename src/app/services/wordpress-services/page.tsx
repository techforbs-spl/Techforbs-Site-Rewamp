import type { Metadata } from "next";
import "@/styles/inner-pages.css";
import {
  Navbar,
  ContactSection,
  CtaBanner,
  Footer,
  SmoothScroll,
  WordPressPortalInteractions,
} from "@/components";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "WordPress Services | Themes, Plugins & Speed | TechForbs",
  description:
    "Full-spectrum WordPress engineering by TechForbs: custom theme & plugin development, integrations, speed optimization, security, and ongoing maintenance.",
  path: "/services/wordpress-services",
  keywords: [
    "WordPress theme development and customization",
    "WordPress plugin development",
    "Plugin installation and integration",
    "Custom WordPress development",
    "WordPress website optimization",
    "WordPress maintenance",
    "TechForbs WordPress",
  ],
});

/* ============================================================================
   SECTION 01 DATA — WordPress theme development and customization
   Formation: Customer-Portal 2x2 Luminous Corner-Glow Signature Grid
   ============================================================================ */
const THEME_CARDS = [
  {
    num: "01",
    title: "Custom Gutenberg & FSE themes",
    text: "Pixel-accurate Figma conversion into native block themes and ACF Pro flexible layouts built cleanly without heavy page builders.",
  },
  {
    num: "02",
    title: "Safe child-theme customization",
    text: "Git-tracked child-theme overrides covering headers, mega-menus, WooCommerce product views, and archive templates that survive core updates.",
  },
  {
    num: "03",
    title: "theme.json tokens & patterns",
    text: "Centralized typography, spacing, and brand color guardrails so non-technical marketing teams assemble new landing pages cleanly.",
  },
  {
    num: "04",
    title: "Responsive & WCAG polish",
    text: "Cross-browser mobile responsiveness, semantic HTML landmarks, keyboard focus states, and accessible color contrast built into every template.",
  },
];

/* ============================================================================
   SECTION 02 DATA — WordPress plugin development
   Formation: Customer-Portal Alternating Striped Spec Table (.step-portal)
   ============================================================================ */
const PLUGIN_ROWS = [
  {
    step: "01",
    title: "Modular OOP PHP 8+ core architecture",
    text: "Clean namespaced classes, composer autoloading, and strict WordPress coding standards with safe activation, deactivation, and uninstall hooks.",
  },
  {
    step: "02",
    title: "Custom post types, meta & admin UI",
    text: "Tailored WP Admin settings screens, multi-step quote estimators, booking engines, custom taxonomies, and role-gated editorial dashboards.",
  },
  {
    step: "03",
    title: "Custom REST API & webhook endpoints",
    text: "Authenticated custom WP REST routes and WP-CLI scheduled tasks syncing external ERP, inventory, or SaaS platforms without blocking page loads.",
  },
  {
    step: "04",
    title: "Nonces, RBAC & prepared SQL queries",
    text: "Capability validation, strict sanitization/escaping, and custom indexed database tables so high-volume lookups stay fast and exploit-resistant.",
  },
  {
    step: "05",
    title: "Git staging QA & zero-bloat lifecycle",
    text: "Condition-loaded scripts and scoped styles enqueued only where active, verified across PHP 8.2+ and live staging before production cutover.",
  },
];

/* ============================================================================
   SECTION 03 DATA — Plugin installation and integration
   Formation: Customer-Portal 2x2 Feature Grid + Glowing Gradient Business Value Bar
   ============================================================================ */
const INTEGRATION_ITEMS = [
  {
    title: "Conflict & bloat pruning audit",
    text: "Evaluate existing installed extensions, remove duplicate functionality, eliminate frontend script collisions, and lock clean versions.",
    value: "Faster TTFB and zero fatal PHP conflicts when WordPress core or WooCommerce updates.",
  },
  {
    title: "Core ecosystem setup",
    text: "Clean configuration of WooCommerce stores, ACF Pro schemas, WPML / Polylang multi-language routing, RankMath / Yoast SEO, and multi-step forms.",
    value: "Clean permalinks, accurate hreflang SEO signals, and maintainable editor workflows.",
  },
  {
    title: "CRM, payment & webhook syncing",
    text: "Bi-directional wiring across HubSpot, Salesforce, Stripe, Zoho, Mailchimp, and Zapier with retry logging and encrypted credential storage.",
    value: "Every lead, invoice, and order arrives in your downstream tools reliably in real time.",
  },
  {
    title: "Staging & mobile checkout QA",
    text: "Full end-to-end verification across PHP 8+, mobile safari/chrome viewports, transactional email delivery, and live webhook payloads.",
    value: "Launch revenue-critical checkouts and lead funnels with predictable staging sign-off.",
  },
];

/* ============================================================================
   SECTION 04 DATA — Custom WordPress development
   Formation: Customer-Portal Split Left Editorial + Right 2x2 Glowing Cards
   ============================================================================ */
const CUSTOM_WP_CARDS = [
  {
    badge: "DECOUPLED NEXT.JS",
    num: "01",
    title: "Headless WordPress + Next.js",
    text: "Keep WordPress for effortless publishing while serving edge-cached Next.js storefronts over WPGraphQL with instant ISR revalidation.",
  },
  {
    badge: "MULTI-REGION",
    num: "02",
    title: "WordPress Multisite networks",
    text: "Manage regional, brand, or franchise domains from one governed repository with shared blocks and per-site design overrides.",
  },
  {
    badge: "BESPOKE PORTALS",
    num: "03",
    title: "Client portals & custom SQL",
    text: "Normalized custom database tables, Stripe subscriptions, partner directories, and role-gated member experiences inside WordPress.",
  },
  {
    badge: "ZERO-LOSS SEO",
    num: "04",
    title: "Rebuilds & 301 migrations",
    text: "Migrate away from Elementor, Divi, Wix, or Webflow into lean Gutenberg codebases while preserving URLs, redirects, and search rankings.",
  },
];

/* ============================================================================
   SECTION 05 DATA — WordPress website optimization
   Formation: Customer-Portal Solid Header Comparison Table
   ============================================================================ */
const OPTIMIZATION_ROWS = [
  {
    dim: "Core Web Vitals Score",
    slow: "38–55 mobile Lighthouse score",
    fast: "90–99 mobile & desktop Lighthouse target",
  },
  {
    dim: "Largest Contentful Paint",
    slow: "4.2s+ render-blocking hero load",
    fast: "< 1.8s LCP with critical CSS & WebP preloading",
  },
  {
    dim: "Frontend Asset Payload",
    slow: "30+ global plugin CSS & JS bundles",
    fast: "Per-template script dequeuing & async deferral",
  },
  {
    dim: "Database & Autoloads",
    slow: "Bloated wp_options & unindexed queries",
    fast: "Audited autoloads, purged transients & Redis cache",
  },
  {
    dim: "Caching & Edge Delivery",
    slow: "Origin-only TTFB & heavy DOM size",
    fast: "Full-page warming, WebP srcset & Cloudflare CDN",
  },
];

/* ============================================================================
   SECTION 06 DATA — WordPress maintenance
   Formation: Customer-Portal Sticky Left + Pills + Right .service-item Stack
   ============================================================================ */
const MAINTENANCE_ITEMS = [
  {
    title: "Weekly staging-first updates",
    text: "WordPress core, themes, and active plugins are updated in an isolated staging environment first, visually verified across key user journeys, and merged safely.",
  },
  {
    title: "Automated daily off-site backups",
    text: "Encrypted incremental database and media snapshots stored off-server on rolling retention with instant 1-click production rollback protection.",
  },
  {
    title: "WAF firewall & malware hardening",
    text: "Continuous file-integrity monitoring, two-factor access policies, XML-RPC hardening, and edge WAF filtering block automated exploit traffic.",
  },
  {
    title: "24/7 uptime & broken-link SLA",
    text: "Minute-by-minute availability alerts, PHP error log cleanup, Core Web Vitals checks, and transparent monthly engineering reports.",
  },
];

function PortalBgDecor({ mirror = false }: { mirror?: boolean }) {
  return (
    <div
      className={`tf-portal-bg-decor${mirror ? " tf-portal-bg-decor--right" : ""}`}
      aria-hidden="true"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 998 1017" fill="none">
        <path
          d="M-28.0576 1.00098C-10.5638 0.980745 6.92095 1.28202 20.8711 1.90918C27.8471 2.2228 33.9294 2.61772 38.6826 3.09277C43.4832 3.57257 46.8057 4.12442 48.3525 4.71191C53.867 6.80602 60.3404 11.5369 66.1611 17.3809C71.9742 23.2173 77.0416 30.0697 79.8018 36.3174C80.8796 38.7562 81.6673 40.6373 82.2793 43.3047C82.895 45.9887 83.3393 49.5012 83.6807 55.1816C84.3639 66.5517 84.6244 86.4168 85.0898 125.322L85.8867 192.004C85.9886 200.518 87.7343 208.928 91.0225 216.741C97.329 231.726 106.312 241.752 119.799 248.806C126.816 252.475 134.556 254.445 142.427 254.562L201.92 255.446C241.853 256.04 261.281 256.268 272.705 258.332C278.367 259.355 281.987 260.818 285.139 262.969C288.331 265.147 291.082 268.05 295.015 272.091C299.655 276.859 305.401 285.17 307.749 290.482C308.808 292.878 309.583 294.75 310.188 297.421C310.796 300.11 311.237 303.639 311.576 309.333C312.255 320.729 312.518 340.603 312.981 379.361L313.779 446.044C313.881 454.558 315.627 462.968 318.915 470.781C325.222 485.766 334.204 495.793 347.69 502.846C354.707 506.515 362.461 508.441 370.331 508.469L946.65 510.509C953.163 510.532 959.573 512.194 965.324 515.352C970.904 518.415 977.045 524.054 982.286 530.54C987.526 537.026 991.786 544.259 993.678 550.449C994.201 552.162 994.688 555.864 995.11 561.184C995.529 566.462 995.879 573.229 996.159 580.994C996.72 596.523 997 616.012 997 635.506C997 655 996.72 674.489 996.159 690.018C995.879 697.783 995.529 704.55 995.11 709.828C994.688 715.147 994.201 718.85 993.678 720.562C991.786 726.753 987.526 733.986 982.286 740.472C977.209 746.755 971.288 752.243 965.85 755.365L965.324 755.66C963.137 756.861 961.468 757.729 959.103 758.403C956.719 759.083 953.59 759.577 948.501 759.957C938.312 760.718 920.503 761.006 885.596 761.525L826.103 762.41C818.232 762.527 810.492 764.496 803.475 768.166C789.988 775.219 781.005 785.246 774.698 800.231C771.41 808.045 769.665 816.453 769.563 824.968L768.766 891.65C768.3 930.556 768.041 950.421 767.357 961.791C767.016 967.472 766.571 970.984 765.955 973.668C765.343 976.335 764.556 978.216 763.479 980.654V980.655C761.107 986.026 754.985 994.65 749.907 999.74C745.544 1004.11 743.298 1007.07 739.066 1009.29C734.849 1011.5 728.615 1012.97 716.376 1013.92C691.908 1015.81 644.047 1015.57 541.873 1015.57C439.699 1015.57 391.838 1015.81 367.37 1013.92C355.131 1012.97 348.897 1011.5 344.68 1009.29C340.713 1007.21 338.491 1004.48 334.634 1000.54L333.84 999.74C328.762 994.65 322.64 986.026 320.269 980.655V980.654C319.191 978.216 318.404 976.335 317.792 973.668C317.176 970.984 316.731 967.472 316.39 961.791C315.706 950.421 315.447 930.556 314.981 891.65L314.184 824.968C314.082 816.453 312.336 808.044 309.048 800.23C302.741 785.246 293.759 775.219 280.272 768.166C273.256 764.497 265.498 762.584 257.628 762.584H142.443C134.573 762.584 126.815 764.497 119.799 768.166C106.312 775.219 97.329 785.246 91.0225 800.23C87.7343 808.044 85.9886 816.453 85.8867 824.968L85.0898 891.65C84.6244 930.556 84.3639 950.421 83.6807 961.791C83.3393 967.472 82.8951 970.984 82.2793 973.668C81.6673 976.335 80.8796 978.216 79.8018 980.654V980.655C77.4298 986.026 71.3078 994.651 66.2305 999.74C62.2844 1003.7 59.2842 1006.59 55.792 1008.78C52.325 1010.94 48.3246 1012.43 42.3711 1013.44C30.3817 1015.48 10.7333 1015.57 -27.8564 1015.57C-67.7132 1015.57 -87.6156 1015.53 -99.6875 1013.18C-105.67 1012.02 -109.665 1010.29 -113.191 1007.74C-116.308 1005.48 -119.089 1002.56 -122.569 998.711L-124.107 997.001L-124.962 996.058C-129.152 991.486 -132.063 988.966 -134.276 984.546C-136.624 979.859 -138.166 973.013 -139.147 959.402C-141.109 932.189 -140.803 878.529 -140.803 762.525C-140.803 648.639 -141.02 595.268 -139.324 567.977C-138.476 554.323 -137.152 547.326 -135.148 542.578C-133.146 537.833 -130.476 535.313 -126.564 530.462C-122.137 524.974 -114.744 518.407 -109.928 515.61L-109.47 515.352C-107.282 514.15 -105.613 513.283 -103.247 512.608C-100.864 511.929 -97.734 511.436 -92.6455 511.056C-82.4563 510.295 -64.6477 510.005 -29.7412 509.486L29.752 508.602C37.623 508.485 45.3632 506.516 52.3809 502.846C65.8672 495.793 74.8497 485.766 81.1562 470.781C84.4439 462.969 86.1396 454.544 86.1396 446.03V316.902C86.1396 308.388 84.4438 299.964 81.1562 292.152C74.8497 277.167 65.8674 267.14 52.3809 260.087C45.3632 256.417 37.623 254.448 29.752 254.331L-29.7412 253.446C-64.6477 252.927 -82.4563 252.639 -92.6455 251.878C-97.7341 251.498 -100.864 251.004 -103.247 250.324C-105.317 249.734 -106.854 248.996 -108.671 248.017L-109.47 247.581C-115.05 244.518 -121.191 238.879 -126.432 232.393C-131.508 226.11 -135.664 219.125 -137.639 213.066L-137.823 212.483C-138.343 210.784 -138.822 207.063 -139.235 201.698C-139.645 196.376 -139.983 189.542 -140.25 181.694C-140.784 166.001 -141.03 146.287 -140.997 126.58C-140.964 106.873 -140.651 87.1804 -140.064 71.5303C-139.771 63.7043 -139.411 56.8969 -138.983 51.6074C-138.552 46.2731 -138.06 42.5945 -137.537 40.9424C-135.498 34.4991 -130.254 26.6078 -123.953 19.7246C-117.647 12.8357 -110.428 7.11783 -104.553 4.89062C-102.991 4.29842 -99.6539 3.73792 -94.8438 3.24707C-90.0802 2.76098 -83.9896 2.35223 -77.0068 2.02246C-63.043 1.363 -45.5514 1.02121 -28.0576 1.00098Z"
          stroke="#252836"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

function MaintenanceItemIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="3.5" fill="#00e5ff" />
          <path d="M13 11a5 5 0 0 1 7 7H13v-7z" fill="#ffffff" fillOpacity="0.35" />
          <circle cx="16.5" cy="14.5" r="4.5" fill="#00e5ff" fillOpacity="0.85" />
        </svg>
      );
    case 1:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="14" r="4" fill="#00e5ff" />
          <circle cx="15" cy="10" r="3" fill="#ffffff" fillOpacity="0.45" />
          <path d="M11 12l2-1.5" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="2.2" fill="#ffffff" fillOpacity="0.4" />
          <circle cx="17.5" cy="6.5" r="2.2" fill="#00e5ff" />
          <circle cx="12" cy="12" r="2.5" fill="#00e5ff" />
          <circle cx="6.5" cy="17.5" r="2.2" fill="#00e5ff" />
          <circle cx="17.5" cy="17.5" r="2.2" fill="#ffffff" fillOpacity="0.4" />
          <path d="M8 8l8 8M16 8l-8 8" stroke="#00e5ff" strokeWidth="1.6" strokeOpacity="0.65" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="4.5" height="9" rx="1.5" fill="#00e5ff" />
          <rect x="10" y="4" width="4.5" height="4.5" rx="1.5" fill="#00e5ff" />
          <rect x="15.5" y="10" width="4.5" height="10" rx="1.5" fill="#ffffff" fillOpacity="0.38" />
          <rect x="4" y="15" width="4.5" height="5" rx="2.25" fill="#ffffff" fillOpacity="0.32" />
          <rect x="10" y="10.5" width="4.5" height="9.5" rx="1.5" fill="#00e5ff" />
        </svg>
      );
  }
}

function ModularGeoIcon({ variant }: { variant: number }) {
  const accent = "#00e5ff";
  return (
    <svg
      className="tf-portal-geo-icon"
      width="40"
      height="40"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect
        y="0"
        width="8.5"
        height={variant % 2 === 0 ? "20.2" : "8.5"}
        rx="1.5"
        fill={accent}
      />
      <rect
        x="11.7"
        y="0"
        width="8.5"
        height={variant === 1 ? "20.2" : "8.5"}
        rx="1.5"
        fill={accent}
      />
      <rect x="11.7" y="11.7" width="8.5" height="8.5" rx="4.25" fill="white" fillOpacity="0.28" />
      <rect y="23.5" width="8.5" height="8.5" rx="4.25" fill="white" fillOpacity="0.28" />
      <rect x="23.5" y="11.7" width="8.5" height="20.2" rx="1.5" fill="#585858" />
      <rect x="23.5" y="0" width="8.5" height="8.5" rx="4.25" fill="white" fillOpacity="0.28" />
      <rect x="11.4" y="23.5" width="8.5" height="8.5" rx="1.5" fill={accent} />
    </svg>
  );
}

export default function WordPressServicesPage() {
  return (
    <SmoothScroll>
      <div className="tf-wp-portal-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "WordPress Services", path: "/services/wordpress-services" },
          ]}
        />
        <Navbar />
        <WordPressPortalInteractions />

        <main>
          {/* =================================================================
              HERO SECTION (CHE IT Customer-Portal Framed Hero + Node Stage)
              ================================================================= */}
          <section className="services-hero">
            <div className="tech-hero-gradient" />

            <div className="service-hero-inner">
              <div className="tf-portal-hero-grid">
                <div className="tf-portal-hero-copy">
                  <div className="service_logo">
                    <img
                      src="/images/technologies/666afa6eb6685d452d4d6e53_wp-36-without-filters.svg"
                      alt="WordPress logo"
                      title="WordPress"
                      width={36}
                      height={36}
                    />
                    <span className="tf-portal-hero-kicker">WORDPRESS EXPERTS</span>
                  </div>

                  <h1 className="service-hero-title">
                      <span className="tf-hero-circled-word">
                        WordPress
                        <svg
                          className="tf-hero-circle-svg"
                          viewBox="0 0 453 89"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729"
                            stroke="#00d2ff"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>{" "}
                      development services that help you stay ahead
                    </h1>

                    <p className="service-hero__content-text">
                      We build fast custom WordPress themes, OOP plugins, and Core Web Vitals-tuned
                      platforms. Give your team effortless publishing and clean scaling.
                    </p>

                  <div className="tf-hero-btn-wrap">
                    <a href="#contact-section" className="tf-hero-outline-btn">
                      Discuss project
                    </a>
                  </div>
                </div>

                {/* Right Connected WordPress Dashboard & Satellite Nodes Stage */}
                <div className="tf-hero-stage" aria-hidden="true">
                  <svg
                    className="tf-hero-stage-traces"
                    viewBox="0 0 680 480"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M244 58V108Q244 118 254 118H295M404 54V112M625 60V108Q625 118 615 118H560M118 104H162Q172 104 172 114V162M78 242H172M114 374H158Q168 374 168 364V330M266 364V414M538 364V414"
                      stroke="rgba(255, 255, 255, 0.16)"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                    <circle cx="244" cy="96" r="2.5" fill="#00d2ff" />
                    <circle cx="404" cy="94" r="2.5" fill="#00d2ff" />
                    <circle cx="595" cy="118" r="2.5" fill="#0077ff" />
                    <circle cx="148" cy="104" r="2.5" fill="#00d2ff" />
                    <circle cx="132" cy="242" r="2.5" fill="#0077ff" />
                    <circle cx="168" cy="350" r="2.5" fill="#00d2ff" />
                    <circle cx="266" cy="388" r="2.5" fill="#00d2ff" />
                    <circle cx="538" cy="388" r="2.5" fill="#0077ff" />
                  </svg>

                  {/* Orbiting Node Cards matching reference silhouettes */}
                  <div className="tf-hero-stage-node is-sq n-top-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.62)" strokeWidth="1.7">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="tf-hero-stage-node is-sq n-top-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.62)" strokeWidth="1.7">
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
                      <circle cx="16.5" cy="9.5" r="2.3" />
                      <path d="M16.5 14c2.4 0 4.5 1.5 4.5 4" />
                    </svg>
                  </div>
                  <div className="tf-hero-stage-node is-sq n-top-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth="1.7">
                      <circle cx="12" cy="7.5" r="3.2" />
                      <path d="M5.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5" />
                    </svg>
                  </div>

                  {/* Left Mini UI Cards */}
                  <div className="tf-hero-stage-node is-mini-ui n-left-1">
                    <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <span style={{ width: "0.9rem", height: "0.9rem", borderRadius: "999px", background: "rgba(0,210,255,0.3)" }} />
                      <span className="tf-hero-win-line" style={{ width: "55%" }} />
                    </div>
                    <div className="tf-hero-win-line" style={{ width: "92%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "74%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "60%" }} />
                  </div>

                  <div className="tf-hero-stage-node is-mini-ui n-left-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00d2ff" strokeWidth="1.8">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                    <div className="tf-hero-win-line" style={{ width: "90%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "70%" }} />
                    <div className="tf-hero-win-line is-dim" style={{ width: "80%" }} />
                  </div>

                  <div className="tf-hero-stage-node is-phone n-left-3">
                    <span style={{ width: "1rem", height: "0.18rem", borderRadius: "999px", background: "rgba(255,255,255,0.22)" }} />
                    <div style={{ width: "100%", height: "1.95rem", borderRadius: "0.3rem", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.7">
                        <rect x="4" y="6" width="16" height="12" rx="2" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                    </div>
                    <span style={{ width: "0.5rem", height: "0.18rem", borderRadius: "999px", background: "#00d2ff" }} />
                  </div>

                  {/* Bottom Shield + Network Nodes */}
                  <div className="tf-hero-stage-node is-sq n-bot-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="1.65">
                      <path d="M12 21s7-3.5 7-9V5.5L12 3 5 5.5V12c0 5.5 7 9 7 9z" />
                      <rect x="9.5" y="10.5" width="5" height="4.5" rx="1" stroke="#00d2ff" />
                      <path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5" stroke="#00d2ff" />
                    </svg>
                  </div>
                  <div className="tf-hero-stage-node is-sq n-bot-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth="1.65">
                      <circle cx="12" cy="12" r="2.4" stroke="#00d2ff" />
                      <circle cx="5.5" cy="7.5" r="2" />
                      <circle cx="18.5" cy="7.5" r="2" />
                      <circle cx="5.5" cy="16.5" r="2" />
                      <circle cx="18.5" cy="16.5" r="2" />
                      <path d="M7.3 8.8l3 2M16.7 8.8l-3 2M7.3 15.2l3-2M16.7 15.2l-3-2" />
                    </svg>
                  </div>

                  {/* Central Sleek WordPress Dashboard Wireframe Window */}
                  <div className="tf-hero-window">
                    <div className="tf-hero-win-bar">
                      <div className="tf-hero-win-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="tf-hero-win-search">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2">
                          <circle cx="11" cy="11" r="7" />
                          <path d="M21 21l-4-4" />
                        </svg>
                        <span className="tf-hero-win-search-bar" />
                      </div>
                    </div>

                    <div className="tf-hero-win-main-grid">
                      {/* Sidebar Icons */}
                      <div className="tf-hero-win-side">
                        <div className="tf-hero-win-avatar">
                          <img
                            src="/images/technologies/666afa6eb6685d452d4d6e53_wp-36-without-filters.svg"
                            alt="WordPress CMS icon"
                            title="WordPress CMS"
                            width={36}
                            height={36}
                            style={{ width: "0.85rem", height: "0.85rem", margin: 0, borderRadius: 0 }}
                          />
                        </div>
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(255,255,255,0.08)" }} />
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(255,255,255,0.05)" }} />
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(0,163,255,0.22)" }} />
                        <span style={{ width: "0.95rem", height: "0.95rem", borderRadius: "0.25rem", background: "rgba(255,255,255,0.05)" }} />
                      </div>

                      {/* Center 2x3 Wireframe Module Cards + Stepper Flow */}
                      <div className="tf-hero-win-center">
                        <div className="tf-hero-win-cards">
                          {[0, 1, 2, 3, 4, 5].map((tile) => (
                            <div key={tile} className="tf-hero-win-tile">
                              <div className="tf-hero-win-tile-ico">
                                <span
                                  style={{
                                    width: "0.55rem",
                                    height: "0.55rem",
                                    borderRadius: tile % 2 === 0 ? "0.15rem" : "999px",
                                    background: tile % 3 === 0 ? "#00d2ff" : "rgba(255,255,255,0.45)",
                                  }}
                                />
                              </div>
                              <div className="tf-hero-win-tile-lines">
                                <span className="tf-hero-win-line" style={{ width: "86%" }} />
                                <span className="tf-hero-win-line is-dim" style={{ width: "58%" }} />
                                <div className="tf-hero-win-stars">
                                  <span />
                                  <span />
                                  <span />
                                  <span />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="tf-hero-win-flow">
                          <span className="tf-hero-flow-node is-active">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00d2ff" strokeWidth="2.2">
                              <rect x="4" y="4" width="16" height="16" rx="2" />
                            </svg>
                          </span>
                          <span className="tf-hero-flow-arrow">→</span>
                          <span className="tf-hero-flow-node">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.2">
                              <circle cx="11" cy="11" r="6" />
                              <path d="M20 20l-3.5-3.5" />
                            </svg>
                          </span>
                          <span className="tf-hero-flow-arrow">→</span>
                          <span className="tf-hero-flow-node">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.2">
                              <polyline points="16 18 22 12 16 6" />
                              <polyline points="8 6 2 12 8 18" />
                            </svg>
                          </span>
                          <span className="tf-hero-flow-arrow">→</span>
                          <span className="tf-hero-flow-node is-active">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00d2ff" strokeWidth="2.5">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          </span>
                        </div>
                      </div>

                      {/* Right Telemetry Sparkline + Donut + Histogram Column */}
                      <div className="tf-hero-win-metrics">
                        <div className="tf-hero-metric-card">
                          <svg width="100%" height="26" viewBox="0 0 80 26" fill="none">
                            <path
                              d="M2 22 C16 20, 24 10, 36 14 C48 18, 58 6, 78 4"
                              stroke="#00d2ff"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                        <div className="tf-hero-metric-card">
                          <svg width="34" height="34" viewBox="0 0 36 36">
                            <circle cx="18" cy="18" r="13" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4.5" />
                            <circle
                              cx="18"
                              cy="18"
                              r="13"
                              fill="none"
                              stroke="#00d2ff"
                              strokeWidth="4.5"
                              strokeDasharray="58 24"
                              strokeLinecap="round"
                              transform="rotate(-90 18 18)"
                            />
                          </svg>
                        </div>
                        <div className="tf-hero-metric-card">
                          <div className="tf-hero-win-bars">
                            <span style={{ height: "42%" }} />
                            <span className="is-accent" style={{ height: "72%" }} />
                            <span style={{ height: "54%" }} />
                            <span className="is-accent" style={{ height: "90%" }} />
                            <span style={{ height: "64%" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              SECTION 01 — WordPress theme development and customization
              Formation: Customer-Portal 2x2 Luminous Corner-Glow Signature Grid
              ================================================================= */}
          <section id="section-01" className="tf-portal-section-rel">
            <PortalBgDecor />
            <div className="spacer-120" />
            <div className="container-1116">
              <div className="heading_combined">
                <div className="heading_label">
                  <div className="body-smaller text-uppercase section-label">
                    THEME CRAFT
                  </div>
                </div>
                <div className="tf-portal-head-copy">
                  <h2 className="tech-section-title">
                    WordPress <span className="tf-portal-accent">theme development</span> and
                    customization
                  </h2>
                  <p className="tf-portal-sub">
                    From clean Figma builds to update-safe child-theme refinements, we craft tailored
                    WordPress themes that stay lightweight and empower your editorial team.
                  </p>
                </div>
              </div>

              <div className="tf-portal-indented-body">
                <div className="grid-2col gap-24">
                  {THEME_CARDS.map((card, i) => (
                    <article key={card.num} className="benefits_item">
                      <div className="tf-portal-card-icon">
                        <span
                          style={{
                            color: "#00e5ff",
                            fontWeight: 700,
                            fontSize: "0.875rem",
                            fontFamily: "var(--font-sora), Sora, sans-serif",
                          }}
                        >
                          {i < 3 ? card.num : "04"}
                        </span>
                      </div>
                      <h3 className="tf-portal-card-title">{card.title}</h3>
                      <p className="tf-inner-body">{card.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
            <div className="spacer-120" />
          </section>

          {/* =================================================================
              SECTION 02 — WordPress plugin development
              Formation: Customer-Portal .wrapper-gray + .step-portal Striped Spec Table
              ================================================================= */}
          <section id="section-02" className="section-gray">
            <div className="wrapper-gray">
              <div className="spacer-120" />
              <div className="container-1116">
                <div className="heading_combined">
                  <div className="heading_label">
                    <div className="body-smaller text-uppercase section-label">
                      PLUGINS LAB
                    </div>
                  </div>
                  <div className="tf-portal-head-copy">
                    <h2 className="tech-section-title">
                      WordPress <span className="tf-portal-accent">plugin development</span>
                    </h2>
                    <p className="tf-portal-sub">
                      Replace fragile multi-plugin hacks with modular OOP PHP 8+ extensions built to
                      strict WordPress security and performance standards.
                    </p>
                  </div>
                </div>

                <div className="tf-portal-indented-body">
                  <div className="step-portal">
                    {PLUGIN_ROWS.map((row, idx) => (
                      <div
                        key={row.step}
                        className={`step-portal_item ${idx % 2 === 0 ? "is-alt" : "is-dark"}`}
                      >
                        <div className="step-portal_item-order">{row.step}</div>
                        <div className="table-sub-col">
                          <div className="tf-portal-row-title">{row.title}</div>
                          <div className="tf-portal-row-text">{row.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="spacer-120" />
            </div>
          </section>

          {/* =================================================================
              SECTION 03 — Plugin installation and integration
              Formation: Customer-Portal .functionality_item 2x2 Grid + Gradient Value Bars
              ================================================================= */}
          <section id="section-03">
            <div className="spacer-120" />
            <div className="container-1116">
              <div className="heading_combined">
                <div className="heading_label">
                  <div className="body-smaller text-uppercase section-label">INTEGRATIONS</div>
                </div>
                <div className="tf-portal-head-copy">
                  <h2 className="tech-section-title">
                    Plugin <span className="tf-portal-accent">installation and integration</span>
                  </h2>
                  <p className="tf-portal-sub">
                    Every ecosystem plugin is audited, pruned of conflicting scripts, configured
                    cleanly, and verified across WooCommerce, CRMs, and payment gateways.
                  </p>
                </div>
              </div>

              <div className="tf-portal-indented-body">
                <div className="grid-2col gap-40">
                  {INTEGRATION_ITEMS.map((item, idx) => (
                    <div key={item.title} className="functionality_item">
                      <ModularGeoIcon variant={idx} />
                      <div className="flex-vert gap-12">
                        <h3 className="functionality_item_heading">{item.title}</h3>
                        <p className="tf-inner-body">{item.text}</p>
                        <div className="graient-text-block">
                          <strong>Business value:</strong> {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="spacer-120" />
          </section>

          {/* =================================================================
              SECTION 04 — Custom WordPress development
              Formation: Customer-Portal .wrapper-gray Asymmetric Split + 2x2 Cards
              ================================================================= */}
          <section id="section-04" className="section-gray">
            <div className="wrapper-gray">
              <div className="spacer-120" />
              <div className="container-1116">
                <div className="tf-portal-split-4">
                  <div className="tf-portal-split-head">
                    <div className="heading_label">
                      <div className="body-smaller text-uppercase section-label">
                        CUSTOM BUILD
                      </div>
                    </div>
                    <div className="tf-portal-head-copy">
                      <h2 className="tech-section-title">
                        <span className="tf-portal-accent">Custom WordPress</span> development
                      </h2>
                      <p className="tf-portal-sub">
                        Scale WordPress beyond standard marketing templates into decoupled Next.js
                        storefronts, multi-region Multisite networks, gated portals, and clean SEO
                        migrations.
                      </p>
                    </div>
                  </div>

                  <div className="tf-portal-mini-grid">
                    {CUSTOM_WP_CARDS.map((card) => (
                      <article key={card.num} className="tf-portal-mini-card">
                        <div className="tf-portal-mini-dash" aria-hidden="true" />
                        <h3 className="tf-inner-h3">{card.title}</h3>
                        <p className="tf-inner-body" style={{ fontSize: "0.9rem" }}>
                          {card.text}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
              <div className="spacer-120" />
            </div>
          </section>

          {/* =================================================================
              SECTION 05 — WordPress website optimization
              Formation: Customer-Portal Solid Accent Header Comparison Table
              ================================================================= */}
          <section id="section-05">
            <div className="spacer-120" />
            <div className="container-1116">
              <div className="heading_combined">
                <div className="heading_label">
                  <div className="body-smaller text-uppercase section-label">
                    SITE SPEED
                  </div>
                </div>
                <div className="tf-portal-head-copy">
                  <h2 className="tech-section-title">
                    WordPress <span className="tf-portal-accent">website optimization</span>
                  </h2>
                  <p className="tf-portal-sub">
                    Turn slow template sites into sub-second experiences tuned for Core Web Vitals,
                    clean search indexing, and higher mobile conversion.
                  </p>
                </div>
              </div>

              <div className="tf-portal-indented-body">
                <div className="tf-portal-table-wrap">
                  <table className="tf-portal-table">
                    <thead>
                      <tr>
                        <th aria-label="Optimization Layer" />
                        <th>Unoptimized Template Site</th>
                        <th>TechForbs Optimized Standard</th>
                      </tr>
                    </thead>
                    <tbody>
                      {OPTIMIZATION_ROWS.map((row) => (
                        <tr key={row.dim}>
                          <td className="tf-portal-table-dim">{row.dim}</td>
                          <td className="tf-portal-table-bad">{row.slow}</td>
                          <td className="tf-portal-table-good-cell">
                            <div className="tf-portal-table-good">
                              <span className="tf-portal-check-badge" aria-hidden="true">
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="3.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                              <span>{row.fast}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="spacer-120" />
          </section>

          {/* =================================================================
              SECTION 06 — WordPress maintenance
              Formation: Customer-Portal .wrapper-gray Sticky Left + .solutions__right
              ================================================================= */}
          <section id="section-06" className="section-gray">
            <div className="wrapper-gray">
              <div className="spacer-120" />
              <div className="container-1116">
                <div className="solutions">
                  <div className="solutions__left">
                    <div className="tf-portal-split-head">
                      <div className="heading_label">
                        <div className="body-smaller text-uppercase section-label">
                          SITE CARE
                        </div>
                      </div>
                      <div className="tf-portal-head-copy">
                        <h2 className="tech-section-title">
                          WordPress <span className="tf-portal-accent">maintenance</span> built into
                          every sprint
                        </h2>
                        <p className="tf-portal-sub">
                          Production WordPress websites require careful update hygiene, off-server
                          recovery backups, and active hardening — never untested live clicks.
                        </p>
                        <p className="tf-portal-sub">
                          We treat ongoing reliability as part of your core engineering architecture so
                          your marketing and commerce operations stay online around the clock.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="solutions__right">
                    {MAINTENANCE_ITEMS.map((item, idx) => (
                      <div key={item.title} className="service-item">
                        <div className="service-item_icom">
                          <MaintenanceItemIcon index={idx} />
                        </div>
                        <div className="tf-portal-service-copy">
                          <h3 className="heading-style-h3-24">{item.title}</h3>
                          <p className="tf-inner-body">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="spacer-120" />
            </div>
          </section>

          {/* =================================================================
              LAST SECTION ABOVE FOOTER: SHARED CTA BANNER (.cta-banner)
              ================================================================= */}
          <section className="tf-portal-cta-wrap">
            <div className="tech-main-inner-wider v2">
              <div className="w100">
                <CtaBanner
                  titlePrefix="Planning a custom"
                  titleAccent="WordPress"
                  title="theme or speed upgrade?"
                />
              </div>
            </div>
          </section>
          {/* =================================================================
              CONTACT SECTION + MARQUEE + FOOTER (SAME AS HOME PAGE)
              ================================================================= */}
          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
