# TechForbs Services Pages & Mega-Menu Blueprint

Complete architectural and visual design reference for TechForbs service pages and navigation, including the finalized **Portal-Style Inner Service Page Design System (Pattern B)** pioneered on `/services/wordpress-services` and the legacy **Full-Length Stacked System (Pattern A)**.

---

## 1. Navigation & Services Route Inventory

### A. Redesigned `Services` Navbar Mega-Menu (`src/components/navigation/Navbar.tsx`)
Desktop renders a viewport-centered mega-menu (`.tf-services-mega`) using `.header__inner { position: relative }` with `.header__mobile-wrapper` and `.header__nav` set to `position: static`, spanning `width: min(55rem, 92vw)`.

- **Color Palette:** Main body `#202022`, right spotlight panel `#1b1b1e`, `#ffffff` headings/links, cyan/blue accent highlights & `.tf-services-mega-cta` button. Pill badge intentionally omitted.
- **Left Side — 2×2 Link Grid (`.tf-services-mega-right`, single-line `white-space: nowrap`):**
  1. **`E-COMMERCE & CMS`** (Top-Left)
     - `Shopify Services` → `/services/shopify-services`
     - `WordPress Services` → `/services/wordpress-services`
     - `E-commerce Development` → `/services/ecommerce-development`
  2. **`DEVELOPMENT & APIS`** (Top-Right)
     - `Website Development` → `/services/web-development`
     - `Custom Software & Web Apps` → `/services/custom-software`
     - `API Integrations` → `/services/api-integrations`
  3. **`GROWTH & OPTIMIZATION`** (Bottom-Left)
     - `Website Optimization` → `/services/website-optimization`
     - `Digital Marketing` → `/services/digital-marketing`
     - `Email Marketing` → `/services/email-marketing`
  4. **`OTHER SERVICES`** (Bottom-Right)
     - `AI Automation` → `/services/ai-automation`
     - `Mobile App Development` → `/services/mobile-development`
     - `UI/UX Design` → `/services/ui-ux-design`
- **Right Side — Spotlight Column (`.tf-services-mega-left`):**
  - Headline: `Built to launch fast & scale safely.`
  - Hairline divider: `.tf-services-mega-hr`
  - Subtitle: `Full-Cycle Digital Delivery`
  - CTA Button: `Book a call →` (`.tf-services-mega-cta`)

### B. Implemented Service Routes (Pattern B Modular Architecture)

All 12 PDF service pages plus `/services/ai-automation` run on **Pattern B (`.tf-wp-portal-page`)**, powered by `ServicePortalPage` (`src/components/services/ServicePortalPage.tsx`) and typed domain data in `src/data/services/` (except `/services/wordpress-services`, which serves as the standalone canonical page):

| Route | Title / Focus | Sections | Source File |
| :--- | :--- | :--- | :--- |
| `/services/web-development` | **Website Development** | 9 sections (Formations 1–9) | `src/app/services/web-development/page.tsx` |
| `/services/ecommerce-development` | **E-commerce Development** | 9 sections (Formations 1–9) | `src/app/services/ecommerce-development/page.tsx` |
| `/services/wordpress-services` | **WordPress Services** | 6 sections (Formations 1–6) | `src/app/services/wordpress-services/page.tsx` |
| `/services/shopify-services` | **Shopify Services** | 8 sections | `src/app/services/shopify-services/page.tsx` |
| `/services/ui-ux-design` | **UI/UX Design** | 6 sections | `src/app/services/ui-ux-design/page.tsx` |
| `/services/digital-marketing` | **Digital Marketing** | 8 sections | `src/app/services/digital-marketing/page.tsx` |
| `/services/website-optimization` | **Website Optimization** | 7 sections | `src/app/services/website-optimization/page.tsx` |
| `/services/email-marketing` | **Email Marketing** | 6 sections | `src/app/services/email-marketing/page.tsx` |
| `/services/mobile-development` | **Mobile App Development** | 3 sections | `src/app/services/mobile-development/page.tsx` |
| `/services/it-consultation` | **IT Consultation** | 5 sections | `src/app/services/it-consultation/page.tsx` |
| `/services/api-integrations` | **API & Third-party Integrations** | 5 sections | `src/app/services/api-integrations/page.tsx` |
| `/services/custom-software` | **Custom Software & Web Apps** | 5 sections | `src/app/services/custom-software/page.tsx` |
| `/services/ai-automation` | **AI Automation** | 5 sections | `src/app/services/ai-automation/page.tsx` |

---

## 2. Core Technical Rules & CSS Architecture

> [!IMPORTANT]
> **Do NOT rely on Tailwind utility classes.** This project has no `postcss.config.*` Tailwind build step for arbitrary utilities. All layout, grid, typography, spacing, surface colors, and animations **must** use semantic vanilla CSS defined in `src/styles/techforbs-theme.css` (plus `webflow.css` / `embedded-styles.css`).

- **Theme Palette (TechForbs Obsidian + Electric Blue/Cyan):**
  - Primary Page Canvas: `#101010` / `#0c0c0e`
  - Inset Gray Band Canvas (`.section-gray > .wrapper-gray`): `#181818`
  - Opaque Dark Card Surfaces: `#12141e` (`.benefits_item`), `#222328` (`.tf-portal-mini-grid` cards) — keep opaque over SVG line-art backgrounds so strokes never bleed through text.
  - Accent Blues / Cyans: `#0077ff` (brand blue), `#00d2ff` / `#00e5ff` (electric cyan highlights, dash bars, checks, SVG draw strokes).
- **Border-Radius Discipline:**
  - `.wrapper-gray`: Selective diagonal corners (`border-radius: 2.25rem 0 2.25rem 0;`)
  - `.benefits_item`: Uniform `1.5rem` corners
  - `.tf-portal-mini-grid` cards: Uniform `1rem` corners (`.tf-portal-mini-dash` top cyan bar)
  - `.tf-portal-table-wrap` comparison table: Sharp `0px` corners (`border-radius: 0;`)
- **Visibility Safety Rule:** Never add `.fade-up-alt` onto elements controlled by `WordPressPortalInteractions.tsx`. `.tf-wp-portal-page` keeps initial DOM visibility clean and lets GSAP ScrollTrigger animate sections safely.

---

## 3. Pattern B: Portal-Style Service Page Design System (`.tf-wp-portal-page`)

Reference implementation: `src/app/services/wordpress-services/page.tsx` paired with `src/components/services/WordPressPortalInteractions.tsx` and `src/styles/techforbs-theme.css`.

### High-Level Page Anatomy
```tsx
<>
  <Navbar />
  <main className="main tf-wp-portal-page">
    <section className="services-hero">...</section>       {/* Framed Obsidian + Cyan Hero */}
    <section id="section-01">...</section>               {/* Dark Band — 2x2 Feature Cards + PCB SVG */}
    <section id="section-02" className="section-gray">   {/* Gray Band — 5-Row Process/Plugin Table */}
    <section id="section-03">...</section>               {/* Dark Band — 2x2 Integration Cards + Value Bars */}
    <section id="section-04" className="section-gray">   {/* Gray Band — 50/50 Split + 2x2 Mini Cards */}
    <section id="section-05">...</section>               {/* Dark Band — Comparison Matrix Table */}
    <section id="section-06" className="section-gray">   {/* Gray Band — Sticky Split + 4 Maintenance Items */}
    <section className="cta-banner">...</section>        {/* Shared Closing CTA Banner */}
    <ContactSection />                                   {/* Shared Homepage Contact + ContactMarquee */}
  </main>
  <Footer />
  <WordPressPortalInteractions />
</>
```

### Hero Section (`.services-hero` -> `.tech-hero-gradient` -> `.service-hero-inner`)
1. **Left Content Column (`.tf-portal-hero-copy`, `padding-left: 10.3125rem` on desktop):** All Hero stack elements share a single flush left vertical axis aligned with every section heading and content block below:
   - **Service Kicker Badge (`.service_logo`):** Icon + crisp single-line `.tf-portal-hero-kicker` (`white-space: nowrap`, `flex-direction: row`) stacked directly above the Hero `h1`.
   - **H1 Display Title (`clamp(2.15rem, 3.05vw, 3.05rem)`):** Cleanly scaled below technology pages’ `3.5rem`, circling the focal keyword via `.tf-hero-circled-word` + `.tf-hero-circle-svg`.
   - **Value Proposition Copy:** 1–2 concise sentences.
   - **Single Primary CTA Button (`.tf-hero-outline-btn`):** (`Discuss project` → `#contact-section`).
2. **Right Visual Stage (`.tf-hero-stage`):**
   - Centered wireframe window (`.tf-hero-window`) representing the domain architecture (e.g., CMS block tree / API pipeline / store canvas).
   - **8 Orbiting Satellite Nodes (`.tf-hero-stage-node`):** Variants `.is-sq`, `.is-mini-ui`, and `.is-phone` wired back to the center window via a `680×480` SVG PCB trace overlay.

### Shared Section Header & Indented Content Pattern (`.heading_combined` + `.tf-portal-indented-body`)
Used across **every** content section (`#section-01`..`#section-09`) matching the homepage `WHAT WE DO` (`SolutionsSection`) vertical grid:
- **Outer Container (`3rem`):** Small single-line uppercase kicker (`.heading_label`, `width: 8.5rem`, `white-space: nowrap`, all labels `<= 12` chars) starts directly at `3rem` under the `TECHFORBS` navbar logo.
- **Big Heading & Content (`+ 10.3125rem` indent):** `.heading_combined` uses a `1.8125rem` gap (`8.5rem + 1.8125rem = 10.3125rem`), and the section content below wraps in `.tf-portal-indented-body` (`padding-left: 10.3125rem` on desktop, `0` on `<= 991px`) so cards, tables, and rows start directly underneath the big H2 heading rather than stretching back under the small kicker:
```tsx
<div className="heading_combined">
  <div className="heading_label">
    <div className="body-smaller text-uppercase section-label">{UPPERCASE_KICKER}</div>
  </div>
  <div className="tf-portal-head-copy">
    <h2 className="tech-section-title">{SectionTitle}</h2>
    <p className="tf-portal-sub">{SectionSubtitle}</p>
  </div>
</div>
<div className="tf-portal-indented-body">
  {/* Cards / Table / Rows aligned directly below the Big Heading */}
</div>
```

### The 6 Alternating Section Formations (No Per-Section CTA Buttons)

| ID | Background | Layout Formation | Key CSS Classes | Example Section |
| :--- | :--- | :--- | :--- | :--- |
| `#section-01` | Dark `#101010` + `PortalBgDecor` SVG circuit | 2×2 Feature Grid of opaque cards | `.benefits_grid`, `.benefits_item`, `PortalBgDecor` | Theme development & customization |
| `#section-02` | `.section-gray` > `.wrapper-gray` (`#181818`, `2.25rem 0`) | 5-row structured step / capability table | `.step-portal`, `.step-portal__row` | Plugin development |
| `#section-03` | Dark `#101010` | 2×2 Capability cards with geometric icon + gradient bottom bar | `.functionality_grid`, `.functionality_item`, `.graient-text-block`, `ModularGeoIcon` | Plugin installation & integration |
| `#section-04` | `.section-gray` > `.wrapper-gray` (`#181818`, `2.25rem 0`) | Left intro + kicker (`TAILORED PLATFORMS`) / Right 2×2 charcoal cards | `.tf-portal-split-4`, `.tf-portal-mini-grid`, `.tf-portal-mini-dash`, `.tf-portal-kicker-label` | Custom WordPress development |
| `#section-05` | Dark `#101010` | Full-width 3-column rectangular benchmark / comparison table | `.tf-portal-table-wrap`, `.tf-portal-table-good-cell`, `.tf-portal-check-badge` | Website optimization (blank first header cell, blue gradient header bar, emerald-cyan tinted 3rd column) |
| `#section-06` | `.section-gray` > `.wrapper-gray` (`#181818`, `2.25rem 0`) | Asymmetric `0.92fr / 1.08fr` split: 2 intro paragraphs left, 4 stacked icon items right | `.solutions`, `.solutions__left`, `.solutions__right`, `.service-item`, `.service-item_icom`, `SolutionItemIcon` | Ongoing maintenance & reliability |
| `#section-07` | Alternating Dark / Gray Band | 3-column luminous corner-glow icon cards with top square geometric icon box, title & description | `.tf-portal-tracks-grid`, `.tf-portal-track-card`, `.tf-portal-track-ico-box`, `.tf-portal-track-body` | Node.js development / Shopping cart UX |
| `#section-08` | Alternating Dark / Gray Band | Asymmetric check-list split: sticky left headline + right vertical stack of green check-badge rows | `.tf-portal-checksplit`, `.tf-portal-checksplit-left`, `.tf-portal-checksplit-list`, `.tf-portal-checksplit-badge` | Website maintenance / Payment gateways / CRO |
| `#section-09` | Alternating Dark / Gray Band | Enclosed rounded table with alternating striped rows & blue oval number pills | `.tf-portal-ledger`, `.tf-portal-ledger-row`, `.tf-portal-ledger-idx` | Website customization / Digital strategy / Shopify care |

### Closing Stack (Homepage Parity)
Every Pattern B service page closes cleanly without redundant section CTAs by stacking:
1. **`<CtaBanner />`** (`src/components/cta/CtaBanner.tsx` — compact `70rem` max-width centered card with uniform `1.25rem` corners, 6 gently drifting blue/cyan triangles, page-tailored headline with one cyan highlighted keyword + left CTA button scrolling to `#contact-section`, and `Sunil Panchani` portrait alone on the right).
2. **`<ContactSection />`** (`src/components/contact/ContactSection.tsx`), which embeds the live `<ContactMarquee />` strip cleanly inside the contact container.
3. **`<Footer />`** (`src/components/layout/Footer.tsx`).

---

## 4. Client Animations (`WordPressPortalInteractions.tsx`)

`src/components/services/WordPressPortalInteractions.tsx` registers GSAP + ScrollTrigger with clean lifecycle cleanup and `prefers-reduced-motion` support:
- **Hero Mount Timeline:** Animates `.tf-hero-circle-svg path` stroke draw, `.tf-hero-window` scale/fade-in, and staggered `.tf-hero-stage-node` entrances + PCB trace reveals.
- **Section Scroll Choreography:** Uses `ScrollTrigger` with `end: "max"`, `once: true`, and `clearProps: "transform"` for:
  - `.heading_combined` slide-up headers
  - `PortalBgDecor` SVG circuit stroke draws
  - Staggered reveals for `.benefits_item`, `.step-portal` rows, `.functionality_item`, `.tf-portal-mini-grid` cards, `.tf-portal-table-wrap` rows, and `.service-item` items
- **Smooth Anchor Navigation:** Intercepts `#section-*` and `#contact-section` hash clicks for smooth scrolling cleanly under the fixed header.

---

## 5. Copy-Paste Starter Template for a New Pattern B Service Page

Drop this scaffold into `src/app/services/<slug>/page.tsx` and swap copy, icons, and the 6 data arrays to reuse the exact verified design system:

```tsx
import type { Metadata } from "next";
import {
  Navbar,
  Footer,
  ContactSection,
  WordPressPortalInteractions,
} from "@/components";

export const metadata: Metadata = {
  title: "<Service Title> | TechForbs",
  description: "<SEO description>",
};

export default function ServicePortalTemplatePage() {
  return (
    <>
      <Navbar />
      <main className="main tf-wp-portal-page">
        {/* HERO */}
        <section className="services-hero">
          <div className="tech-hero-gradient">
            <div className="container">
              <div className="service-hero-inner">
                <div className="service-hero-left">
                  <div className="service_logo">
                    <span>SERVICE KICKER</span>
                  </div>
                  <h1 className="title-hero">
                    High-converting{" "}
                    <span className="tf-hero-circled-word">
                      Service Keyword
                      <svg
                        className="tf-hero-circle-svg"
                        viewBox="0 0 220 80"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M14 44 C10 18, 198 10, 208 38 C216 64, 24 72, 16 44 Z"
                          stroke="#00d2ff"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>{" "}
                    built to scale
                  </h1>
                  <p className="service-hero-desc">
                    Concise 1–2 sentence technical value proposition.
                  </p>
                  <a href="#contact-section" className="tf-hero-outline-btn">
                    Discuss project
                  </a>
                </div>

                {/* Wireframe window + 8 orbiting satellite nodes */}
                <div className="tf-hero-stage" aria-hidden="true">
                  <div className="tf-hero-window">{/* Core UI Frame */}</div>
                  {/* Add .tf-hero-stage-node (.is-sq / .is-mini-ui / .is-phone) + 680x480 PCB SVG */}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 01: 2x2 Feature Cards (Dark) */}
        <section id="section-01" className="tf-portal-section">
          <div className="container">
            <div className="heading_combined">
              <h2 className="title-section left heading-3">Core architecture & builds</h2>
              <div className="heading_combined-right">
                <div className="heading_combined-divider" />
                <span className="tf-portal-kicker-label">FOUNDATION ENGINEERING</span>
              </div>
            </div>
            <div className="benefits_grid">
              {/* 4 .benefits_item cards (opaque #12141e, 1.5rem corners) */}
            </div>
          </div>
        </section>

        {/* SECTION 02: 5-Row Process Table (Gray Band) */}
        <section id="section-02" className="section-gray">
          <div className="wrapper-gray">
            <div className="container">
              <div className="heading_combined">
                <h2 className="title-section left heading-3">Custom workflow & modules</h2>
                <div className="heading_combined-right">
                  <div className="heading_combined-divider" />
                  <span className="tf-portal-kicker-label">SYSTEM MODULES</span>
                </div>
              </div>
              <div className="step-portal">{/* 5 alternating rows */}</div>
            </div>
          </div>
        </section>

        {/* SECTION 03: 2x2 Ecosystem Cards + Business Value Bars (Dark) */}
        <section id="section-03" className="tf-portal-section">
          <div className="container">
            <div className="heading_combined">
              <h2 className="title-section left heading-3">Integrations & ecosystem</h2>
              <div className="heading_combined-right">
                <div className="heading_combined-divider" />
                <span className="tf-portal-kicker-label">ECOSYSTEM WIRING</span>
              </div>
            </div>
            <div className="functionality_grid">
              {/* 4 .functionality_item cards with .graient-text-block value bars */}
            </div>
          </div>
        </section>

        {/* SECTION 04: Asymmetric Split + 2x2 Flat Charcoal Cards (Gray Band) */}
        <section id="section-04" className="section-gray">
          <div className="wrapper-gray">
            <div className="container">
              <div className="tf-portal-split-4">
                <div>
                  <span className="tf-portal-kicker-label">TAILORED PLATFORMS</span>
                  <h2 className="title-section left heading-3">Engineered for your stack</h2>
                </div>
                <div className="tf-portal-mini-grid">
                  {/* 4 cards (#222328, 1rem radius, .tf-portal-mini-dash top bar) */}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: Flat Rectangular Comparison Table (Dark) */}
        <section id="section-05" className="tf-portal-section">
          <div className="container">
            <div className="heading_combined">
              <h2 className="title-section left heading-3">Optimization & performance</h2>
              <div className="heading_combined-right">
                <div className="heading_combined-divider" />
                <span className="tf-portal-kicker-label">PERFORMANCE TUNING</span>
              </div>
            </div>
            <div className="tf-portal-table-wrap">
              {/* 3-col table: blank 1st th, blue gradient header, .tf-portal-table-good-cell 3rd col */}
            </div>
          </div>
        </section>

        {/* SECTION 06: Ongoing Maintenance Asymmetric Split (Gray Band) */}
        <section id="section-06" className="section-gray">
          <div className="wrapper-gray">
            <div className="container">
              <div className="solutions">
                <div className="solutions__left">
                  <span className="tf-portal-kicker-label">ONGOING RELIABILITY</span>
                  <h2 className="title-section left heading-3">Long-term care & SLA</h2>
                  <p>Intro paragraph 1...</p>
                  <p>Intro paragraph 2...</p>
                </div>
                <div className="solutions__right">
                  {/* 4 .service-item entries with .service-item_icom */}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING STACK: CTA Banner + Homepage Contact + Marquee + Footer */}
        <section className="cta-banner">{/* Shared CTA Banner linking #contact-section */}</section>
        <ContactSection />
      </main>
      <Footer />
      <WordPressPortalInteractions />
    </>
  );
}
```

---

## 6. Legacy Reference: Pattern A (14-Section Stacked Architecture)

Retained by existing routes (`/services/web-development`, `/services/ai-automation`, `/services/mobile-development`, `/services/ui-ux-design`, `/services/dedicated-team`, `/services/web-design`) using `ServiceClientInteractions` and `InnerServicesStackSection`:
1. Inset Service Hero (`.services-hero`)
2. `.marquee` Technology Logo Strip
3. `#problem-section` Sticky Problems vs Solutions Split
4. `#solutions-section` Core Deliverables Checklist
5. `#advantages-section` Stacked 3D Approach Cards (`InnerServicesStackSection`)
6. `TechEcosystem` Bento Grid
7. `#pricing-section` 2-Tier Pricing Grid
8. `#process-section` Timeline Grid
9. `PortfolioCases` Filterable Grid
10. `.services-benefits` Guarantee Grid
11. `TestimonialsSection` Carousel
12. `BrandLogos` Bento Grid
13. `.faq-section` Accordion
14. `ContactSection` + `Footer`

> **Shared Components Export (`src/components/index.ts`):** `Navbar`, `Footer`, `SmoothScroll`, `ContactSection`, `ContactMarquee`, `ServiceClientInteractions`, `WordPressPortalInteractions`, `InnerServicesStackSection`, `WordPressServicesShowcase`, `TechEcosystem`, `PortfolioCases`, `TestimonialsSection`, `BrandLogos`.
