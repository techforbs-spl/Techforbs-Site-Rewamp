import type { Metadata } from "next";
import {
  Navbar,
  HeroSection,
  WhoWeBuildFor,
  BrandLogos,
  CustomersSection,
  SolutionsSection,
  PortfolioSection,
  TestimonialsSection,
  TeamSection,
  FaqSection,
  ContactSection,
  Footer,
  SmoothScroll,
} from "@/components";
import { buildPageMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  keywords: [
    "TechForbs",
    "Shopify Experts",
    "Enterprise Web Development",
    "Custom Software Development",
    "WordPress Development Agency",
    "AI Automation",
  ],
});

export default function HomePage() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#101010] text-white selection:bg-[#00e5ff] selection:text-black">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="relative z-10 flex flex-col">
          {/* 1. Hero Section (Change 01, 02, 07) */}
          <HeroSection />

          {/* 2. Who We Build For */}
          <WhoWeBuildFor />

          {/* 3. Brand Logos (Change 08) */}
          <BrandLogos />

          {/* 4. Our Customers (Change 09) */}
          <CustomersSection />

          {/* 5 & 6. Pinned What We Do + Portfolio Stage (no dead void between sections) */}
          <div id="solutions-portfolio-stage">
            <SolutionsSection />
            <PortfolioSection />
          </div>

          {/* 7. Testimonials */}
          <TestimonialsSection />

          {/* 8. Our Team */}
          <TeamSection />

          {/* 9. Frequently Asked Questions (FAQ) */}
          <FaqSection />

          {/* 10. Contact Section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
