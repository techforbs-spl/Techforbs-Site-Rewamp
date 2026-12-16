import React from "react";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import { HomeStageGate, HomeLowerGate } from "@/components/home/HomeDeferredStages";
import { buildPageMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

const HomeUpperSections = dynamic(() => import("@/components/home/HomeUpperSections"), { ssr: true });
const Footer = dynamic(() => import("@/components/footer/Footer"), { ssr: true });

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
      <link
        rel="preload"
        as="image"
        href="/images/hero/hero-section-mobile.webp"
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/images/hero/hero-section-image-extended.webp"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <div className="relative min-h-screen bg-[#101010] text-white selection:bg-[#00e5ff] selection:text-black">
        <Navbar />

        <main className="relative z-10 flex flex-col">
          <HeroSection />
          <HomeUpperSections />
          <HomeStageGate />
          <HomeLowerGate />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
