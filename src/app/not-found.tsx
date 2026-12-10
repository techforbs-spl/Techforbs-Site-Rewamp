import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import NotFoundSceneV7 from "@/components/not-found/NotFoundSceneV7";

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

        <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <NotFoundSceneV7 />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
