"use client";

import React from "react";
import BrandLogos from "@/components/brand-logos/BrandLogos";
import CustomersSection from "@/components/customers/CustomersSection";
import HomeSolutionsPortfolioStage from "@/components/solutions/HomeSolutionsPortfolioStage";
import SolutionsSection from "@/components/solutions/SolutionsSection";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";

export default function HomeStageSections() {
  return (
    <>
      <BrandLogos />
      <CustomersSection />
      <HomeSolutionsPortfolioStage>
        <SolutionsSection />
        <PortfolioSection />
        <TestimonialsSection />
      </HomeSolutionsPortfolioStage>
    </>
  );
}
