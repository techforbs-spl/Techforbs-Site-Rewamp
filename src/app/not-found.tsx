import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";

export const metadata: Metadata = {
  title: "404 — Page Not Found | TechForbs",
  description:
    "The page you are looking for could not be found. Explore TechForbs services, portfolio case studies, or return to the homepage.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function NotFound() {
  return (
    <SmoothScroll>
      <div className="tf-404-shell">
        <Navbar />

        <main className="tf-404-main">
          <div className="tf-404-container">
            <div className="tf-404-badge">Error 404 · Route Not Found</div>

            <div aria-hidden="true" className="tf-404-code">
              404
            </div>

            <h1 className="tf-404-title">This page could not be found</h1>

            <p className="tf-404-desc">
              The link may be outdated, moved to a cleaner URL, or no longer available. Jump back
              to our flagship showcase or connect directly with our engineering team.
            </p>

            <div className="tf-404-actions">
              <Link href="/" className="tf-404-btn-primary">
                Back to Home
              </Link>
              <Link href="/portfolio" className="tf-404-btn-secondary">
                Explore Portfolio
              </Link>
              <Link href="/#contact-section" className="tf-404-btn-ghost">
                Contact Team
              </Link>
            </div>

            <div className="tf-404-links-panel">
              <Link href="/technologies/shopify" className="tf-404-link-card">
                <span className="tf-404-link-title">Shopify Plus</span>
                <span className="tf-404-link-sub">Storefront Engineering</span>
              </Link>
              <Link href="/technologies/wordpress-development-agency" className="tf-404-link-card">
                <span className="tf-404-link-title">WordPress</span>
                <span className="tf-404-link-sub">Enterprise &amp; WooCommerce</span>
              </Link>
              <Link href="/services/web-development" className="tf-404-link-card">
                <span className="tf-404-link-title">Web Development</span>
                <span className="tf-404-link-sub">React, Next.js &amp; Node.js</span>
              </Link>
              <Link href="/blog" className="tf-404-link-card">
                <span className="tf-404-link-title">TechForbs Blog</span>
                <span className="tf-404-link-sub">AI, Cloud &amp; SEO Guides</span>
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
