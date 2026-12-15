import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import WhoWeBuildFor from "@/components/who-we-build-for/WhoWeBuildFor";
import BrandLogos from "@/components/brand-logos/BrandLogos";
import CustomersSection from "@/components/customers/CustomersSection";
import SolutionsSection from "@/components/solutions/SolutionsSection";
import HomeSolutionsPortfolioStage from "@/components/solutions/HomeSolutionsPortfolioStage";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import TeamSection from "@/components/team/TeamSection";
import FaqSection from "@/components/faq/FaqSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import { buildPageMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

export const revalidate = 60;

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
          <Suspense>
            <WhoWeBuildFor />
          </Suspense>

          {/* 3. Brand Logos (Change 08) */}
          <Suspense>
            <BrandLogos />
          </Suspense>

          {/* 4. Our Customers (Change 09) */}
          <Suspense>
            <CustomersSection />
          </Suspense>

          {/* 5 & 6. What We Do + Dual Half-Circle Portfolio Stage */}
          <Suspense>
            <HomeSolutionsPortfolioStage>
              <SolutionsSection />
              <PortfolioSection />
            </HomeSolutionsPortfolioStage>
          </Suspense>

          {/* 7. Testimonials */}
          <Suspense>
            <TestimonialsSection />
          </Suspense>

          {/* 8. Our Team */}
          <Suspense>
            <TeamSection />
          </Suspense>

          {/* 9. Frequently Asked Questions (FAQ) */}
          <Suspense>
            <FaqSection />
          </Suspense>

          {/* 10. Contact Section */}
          <Suspense>
            <ContactSection />
          </Suspense>
        </main>

        {/* Footer */}
        <Suspense>
          <Footer />
        </Suspense>
      </div>
    </SmoothScroll>
  );
}
