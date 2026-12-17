"use client";

import React, { useEffect, useRef } from "react";
import "@/styles/inner-pages.css";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioShowcaseItem } from "@/data/siteData";
import type { PortfolioCaseStudy } from "@/data/portfolioCaseStudies";
import { handleImageFallback } from "@/lib/imageFallback";
import Navbar from "@/components/navigation/Navbar";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

const SITE_PATTERN_RIGHT_PATH =
  "M1107.48 745.898L1107.48 745.898C1113.06 748.87 1119.2 754.338 1124.44 760.627C1129.68 766.917 1133.94 773.928 1135.83 779.924L1136.78 779.624L1135.83 779.924C1136.34 781.565 1136.82 785.168 1137.24 790.372C1137.64 795.533 1137.98 802.161 1138.25 809.772C1138.78 824.993 1139.03 844.113 1139 863.227C1138.96 882.342 1138.65 901.441 1138.06 916.619C1137.77 924.209 1137.41 930.811 1136.98 935.94C1136.55 941.115 1136.06 944.676 1135.54 946.271L1136.49 946.582L1135.54 946.271C1133.5 952.511 1128.26 960.161 1121.96 966.837C1115.66 973.517 1108.44 979.064 1102.56 981.225L1102.91 982.164L1102.56 981.225C1101 981.801 1097.66 982.344 1092.85 982.82C1088.08 983.292 1081.99 983.688 1075.01 984.008C1061.04 984.648 1043.55 984.979 1026.06 984.999C1008.56 985.019 991.078 984.726 977.127 984.118C970.151 983.813 964.068 983.431 959.314 982.97C954.514 982.505 951.188 981.969 949.638 981.398L949.292 982.336L949.638 981.398C944.121 979.366 937.648 974.777 931.828 969.11C926.015 963.45 920.951 956.806 918.193 950.752L918.193 950.752C917.115 948.387 916.33 946.567 915.719 943.985C915.105 941.386 914.66 937.984 914.319 932.475C913.636 921.449 913.376 902.183 912.911 864.447L912.113 799.77C912.011 791.503 910.264 783.34 906.973 775.756C900.662 761.211 891.675 751.485 878.191 744.645C871.175 741.086 863.439 739.177 855.573 739.064L796.08 738.206L792.442 738.154C754.957 737.615 736.365 737.348 725.29 735.407C719.624 734.415 716.002 732.994 712.849 730.907C709.854 728.925 707.248 726.325 703.689 722.773C703.455 722.54 703.217 722.303 702.975 722.061C698.336 717.438 692.592 709.379 690.246 704.232C689.187 701.909 688.414 700.097 687.811 697.512C687.204 694.908 686.763 691.488 686.424 685.967C685.745 674.916 685.482 655.642 685.018 618.048L684.221 553.371C684.119 545.105 682.372 536.941 679.081 529.357C672.77 514.812 663.783 505.086 650.299 498.246C643.284 494.688 635.534 492.821 627.669 492.794L51.3495 490.816C44.8314 490.793 38.4172 489.18 32.6642 486.116C27.0829 483.144 20.943 477.676 15.7039 471.386C10.4645 465.097 6.20874 458.085 4.31946 452.089C3.7981 450.435 3.31238 446.85 2.88989 441.69C2.47095 436.572 2.12097 430.01 1.84082 422.478C1.2804 407.418 1 388.515 1 369.608C1 350.701 1.2804 331.798 1.84082 316.738C2.12097 309.206 2.47095 302.644 2.88989 297.526C3.31238 292.366 3.7981 288.781 4.31946 287.127C6.20874 281.131 10.4645 274.119 15.7039 267.83C20.943 261.54 27.0829 256.072 32.6641 253.1C34.8513 251.935 36.5219 251.093 38.8901 250.438C41.2756 249.779 44.4075 249.299 49.4971 248.931C59.6874 248.192 77.4974 247.912 112.404 247.408L171.897 246.551C179.763 246.437 187.499 244.529 194.514 240.97C207.999 234.13 216.986 224.404 223.297 209.859C226.588 202.275 228.335 194.112 228.437 185.845L229.234 121.168C229.7 83.4314 229.96 64.1661 230.643 53.14C230.984 47.6313 231.429 44.2286 232.043 41.6299C232.654 39.048 233.439 37.2278 234.517 34.8627L233.607 34.4481L234.517 34.8624C236.886 29.6593 243.005 21.2969 248.082 16.361C249.042 15.428 249.899 14.5616 250.698 13.7545C253.529 10.8927 255.621 8.77814 258.922 7.09918C263.143 4.95239 269.381 3.52466 281.621 2.60785C303.454 0.972595 343.908 0.983215 424.944 1.00452C434.733 1.00708 445.115 1.00983 456.127 1.00983C467.138 1.00983 477.519 1.00708 487.308 1.00452C568.345 0.983215 608.799 0.972595 630.632 2.60791C642.872 3.52472 649.11 4.95239 653.331 7.09924C656.632 8.7782 658.724 10.8928 661.556 13.7546C662.354 14.5616 663.211 15.4281 664.171 16.3609C669.248 21.2969 675.367 29.6594 677.736 34.8625L678.646 34.4481L677.736 34.8627C678.814 37.2278 679.599 39.048 680.21 41.6299C680.824 44.2286 681.269 47.6313 681.61 53.14C682.294 64.1662 682.553 83.4315 683.019 121.168L683.816 185.845C683.918 194.112 685.665 202.275 688.956 209.859C695.267 224.404 704.254 234.13 717.739 240.97C724.753 244.528 732.507 246.382 740.372 246.382H855.557C863.422 246.382 871.176 244.528 878.191 240.97C891.675 234.13 900.662 224.404 906.973 209.859C910.264 202.275 912.011 194.112 912.113 185.845L912.911 121.168C913.376 83.4315 913.636 64.1662 914.319 53.14C914.66 47.6313 915.105 44.2286 915.719 41.6299C916.33 39.048 917.116 37.2278 918.193 34.8627L917.283 34.4481L918.193 34.8625C920.562 29.6594 926.682 21.2969 931.758 16.361C935.704 12.5252 938.704 9.71356 942.196 7.59766C945.665 5.49634 949.667 4.05481 955.624 3.07245C967.616 1.09467 987.268 1.00983 1025.86 1.00983C1065.71 1.00983 1085.62 1.04095 1097.69 3.32275C1103.68 4.45398 1107.68 6.1297 1111.2 8.60474C1114.76 11.1044 1117.89 14.4423 1122.12 19.0169C1123.33 20.3242 1124.43 21.4586 1125.45 22.5017C1128.36 25.4762 1130.54 27.7086 1132.28 31.09C1134.62 35.627 1136.17 42.2578 1137.15 55.4578C1138.86 78.4912 1138.84 121.064 1138.81 206.324C1138.81 218.754 1138.8 232.092 1138.8 246.409C1138.8 258.317 1138.81 269.543 1138.81 280.129C1138.83 367.738 1138.84 411.488 1137.32 435.102C1136.48 448.344 1135.15 455.122 1133.15 459.719C1131.59 463.305 1129.63 465.579 1126.98 468.642C1126.23 469.504 1125.43 470.428 1124.57 471.462C1120.01 476.955 1112.28 483.564 1107.48 486.116L1107.48 486.116C1105.29 487.281 1103.62 488.123 1101.25 488.778C1098.87 489.437 1095.74 489.917 1090.65 490.285C1080.46 491.024 1062.65 491.304 1027.74 491.808L968.248 492.665C960.383 492.779 952.646 494.687 945.631 498.246C932.146 505.086 923.159 514.812 916.848 529.357C913.558 536.94 911.86 545.118 911.86 553.384V678.629C911.86 686.895 913.558 695.074 916.848 702.657C923.159 717.201 932.146 726.928 945.631 733.768C952.646 737.326 960.383 739.235 968.248 739.348L1027.74 740.206C1062.65 740.71 1080.46 740.99 1090.65 741.728C1095.74 742.097 1098.87 742.576 1101.25 743.236C1103.62 743.891 1105.29 744.733 1107.48 745.898Z";

const SITE_PATTERN_LEFT_PATH =
  "M-387.481 745.898L-387.481 745.898C-393.062 748.87 -399.202 754.338 -404.441 760.627C-409.68 766.917 -413.936 773.928 -415.825 779.924L-416.779 779.624L-415.826 779.924C-416.343 781.565 -416.822 785.168 -417.235 790.372C-417.645 795.533 -417.983 802.161 -418.25 809.772C-418.783 824.993 -419.03 844.113 -418.997 863.227C-418.964 882.342 -418.651 901.441 -418.065 916.619C-417.772 924.209 -417.411 930.811 -416.983 935.94C-416.552 941.115 -416.061 944.676 -415.54 946.271L-416.491 946.582L-415.54 946.271C-413.504 952.511 -408.265 960.161 -401.963 966.837C-395.659 973.517 -388.44 979.064 -382.562 981.225L-382.907 982.164L-382.562 981.225C-380.996 981.801 -377.657 982.344 -372.847 982.82C-368.083 983.292 -361.991 983.688 -355.008 984.008C-341.043 984.648 -323.551 984.979 -306.057 984.999C-288.563 985.019 -271.078 984.726 -257.127 984.118C-250.151 983.813 -244.068 983.431 -239.314 982.97C-234.514 982.505 -231.188 981.969 -229.638 981.398L-229.292 982.336L-229.638 981.398C-224.121 979.366 -217.648 974.777 -211.828 969.11C-206.015 963.45 -200.951 956.806 -198.193 950.752L-198.193 950.752C-197.115 948.387 -196.33 946.567 -195.719 943.985C-195.105 941.386 -194.66 937.984 -194.319 932.475C-193.636 921.449 -193.376 902.183 -192.911 864.447L-192.113 799.77C-192.011 791.503 -190.264 783.34 -186.973 775.756C-180.662 761.211 -171.675 751.485 -158.191 744.645C-151.175 741.086 -143.439 739.177 -135.573 739.064L-76.0799 738.206L-72.4423 738.154C-34.9567 737.615 -16.3648 737.348 -5.29004 735.407C0.375854 734.415 3.99777 732.994 7.15063 730.907C10.1461 728.925 12.7519 726.325 16.311 722.773C16.5448 722.54 16.7827 722.303 17.0252 722.061C21.6641 717.438 27.4083 709.379 29.754 704.232C30.8126 701.909 31.5864 700.097 32.1893 697.512C32.7964 694.908 33.2368 691.488 33.5759 685.967C34.2545 674.916 34.5179 655.642 34.9815 618.048L35.7791 553.371C35.881 545.105 37.6284 536.941 40.919 529.357C47.23 514.812 56.2173 505.086 69.7015 498.246C76.7161 494.688 84.466 492.821 92.3314 492.794L668.651 490.816C675.169 490.793 681.583 489.18 687.336 486.116C692.917 483.144 699.057 477.676 704.296 471.386C709.536 465.097 713.791 458.085 715.681 452.089C716.202 450.435 716.688 446.85 717.11 441.69C717.529 436.572 717.879 430.01 718.159 422.478C718.72 407.418 719 388.515 719 369.608C719 350.701 718.72 331.798 718.159 316.738C717.879 309.206 717.529 302.644 717.11 297.526C716.688 292.366 716.202 288.781 715.681 287.127C713.791 281.131 709.536 274.119 704.296 267.83C699.057 261.54 692.917 256.072 687.336 253.1C685.149 251.935 683.478 251.093 681.11 250.438C678.724 249.779 675.593 249.299 670.503 248.931C660.313 248.192 642.503 247.912 607.596 247.408L548.103 246.551C540.237 246.437 532.501 244.529 525.486 240.97C512.001 234.13 503.014 224.404 496.703 209.859C493.412 202.275 491.665 194.112 491.563 185.845L490.766 121.168C490.3 83.4314 490.04 64.1661 489.357 53.14C489.016 47.6313 488.571 44.2286 487.957 41.6299C487.346 39.048 486.561 37.2278 485.483 34.8627L486.393 34.4481L485.483 34.8624C483.114 29.6593 476.995 21.2969 471.918 16.361C470.958 15.428 470.101 14.5616 469.302 13.7545C466.471 10.8927 464.379 8.77814 461.078 7.09918C456.857 4.95239 450.619 3.52466 438.379 2.60785C416.546 0.972595 376.092 0.983215 295.056 1.00452C285.267 1.00708 274.885 1.00983 263.873 1.00983C252.862 1.00983 242.481 1.00708 232.692 1.00452C151.655 0.983215 111.201 0.972595 89.3681 2.60791C77.1278 3.52472 70.8901 4.95239 65.669 7.09924C63.3679 8.7782 61.2758 10.8928 58.4444 13.7546C57.6459 14.5616 56.7886 15.4281 55.829 16.3609C50.7523 21.2969 44.6332 29.6594 42.264 34.8625L41.3539 34.4481L42.2639 34.8627C41.1862 37.2278 40.4009 39.048 39.7902 41.6299C39.1755 44.2286 38.7309 47.6313 38.3896 53.14C37.7065 64.1662 37.4468 83.4315 36.9814 121.168L36.1838 185.845C36.0818 194.112 34.3345 202.275 31.0438 209.859C24.7328 224.404 15.7456 234.13 2.26132 240.97C-4.7529 244.528 -12.507 246.382 -20.372 246.382H-135.557C-143.422 246.382 -151.176 244.528 -158.191 240.97C-171.675 234.13 -180.662 224.404 -186.973 209.859C-190.264 202.275 -192.011 194.112 -192.113 185.845L-192.911 121.168C-193.376 83.4315 -193.636 64.1662 -194.319 53.14C-194.66 47.6313 -195.105 44.2286 -195.719 41.6299C-196.33 39.048 -197.116 37.2278 -198.193 34.8627L-197.283 34.4481L-198.193 34.8625C-200.562 29.6594 -206.682 21.2969 -211.758 16.361C-215.704 12.5252 -218.704 9.71356 -222.196 7.59766C-225.665 5.49634 -229.667 4.05481 -235.624 3.07245C-247.616 1.09467 -267.268 1.00983 -305.857 1.00983C-345.712 1.00983 -365.618 1.04095 -377.693 3.32275C-383.68 4.45398 -387.676 6.1297 -391.203 8.60474C-394.765 11.1044 -397.886 14.4423 -402.117 19.0169C-403.326 20.3242 -404.434 21.4586 -405.452 22.5017C-408.356 25.4762 -410.536 27.7086 -412.282 31.09C-414.625 35.627 -416.167 42.2578 -417.148 55.4578C-418.86 78.4912 -418.844 121.064 -418.812 206.324C-418.808 218.754 -418.803 232.092 -418.803 246.409C-418.803 258.317 -418.805 269.543 -418.808 280.129C-418.827 367.738 -418.837 411.488 -417.324 435.102C-416.476 448.344 -415.153 455.122 -413.153 459.719C-411.593 463.305 -409.627 465.579 -406.979 468.642C-406.233 469.504 -405.434 470.428 -404.574 471.462C-400.006 476.955 -392.276 483.564 -387.481 486.116L-387.481 486.116C-385.294 487.281 -383.623 488.123 -381.255 488.778C-378.869 489.437 -375.738 489.917 -370.648 490.285C-360.458 491.024 -342.648 491.304 -307.741 491.808L-248.248 492.665C-240.383 492.779 -232.646 494.687 -225.631 498.246C-212.146 505.086 -203.159 514.812 -196.848 529.357C-193.558 536.94 -191.86 545.118 -191.86 553.384V678.629C-191.86 686.895 -193.558 695.074 -196.848 702.657C-203.159 717.201 -212.146 726.928 -225.631 733.768C-232.646 737.326 -240.383 739.235 -248.248 739.348L-307.741 740.206C-342.648 740.71 -360.458 740.99 -370.648 741.728C-375.738 742.097 -378.869 742.576 -381.255 743.236C-383.623 743.891 -385.294 744.733 -387.481 745.898Z";

function SiteLinePattern({ side }: { side: "left" | "right" }) {
  const isRight = side === "right";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={isRight ? "68.9375rem" : "45rem"}
      height="61.625rem"
      viewBox={isRight ? "0 0 1103 986" : "0 0 720 986"}
      fill="none"
    >
      <path
        d={isRight ? SITE_PATTERN_RIGHT_PATH : SITE_PATTERN_LEFT_PATH}
        stroke="#1D1D1D"
        strokeWidth="2"
      />
    </svg>
  );
}

export interface PortfolioCaseStudyViewProps {
  study: PortfolioCaseStudy;
  moreCases: PortfolioShowcaseItem[];
}

/**
 * Full Case Study Page Template (`/portfolio/[slug]`) matching the Che IT reference
 * case study layout (Hero -> About Project -> Challenge -> Feedback Quote ->
 * Research & Insights -> Implementation -> Outcome KPIs -> Last Words -> More Cases
 * -> ContactSection -> Footer) styled in TechForbs Obsidian + Blue/Cyan tokens.
 */
export default function PortfolioCaseStudyView({
  study,
  moreCases,
}: PortfolioCaseStudyViewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Hero entrance is handled immediately on frame 0 via CSS; animate narrative sections on scroll.
      const sections = rootRef.current?.querySelectorAll(
        "main > section:not(.case-template-hero) .case-container"
      );
      sections?.forEach((sectionEl) => {
        const children = sectionEl.querySelectorAll(
          ":scope > .case-template-hero-label, :scope > .case-content"
        );
        if (!children.length) return;
        gsap.fromTo(
          children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // KPI numbers & More Cases staggered reveal
      const moreCards = rootRef.current?.querySelectorAll(".tf-more-cases-grid__cell");
      if (moreCards && moreCards.length) {
        gsap.fromTo(
          moreCards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".tf-more-cases-grid",
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, rootRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [study.id]);

  return (
    <SmoothScroll>
      <div ref={rootRef} className="tf-case-study-page">
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: study.brand, path: `/portfolio/${study.id}` },
          ]}
        />
        <Navbar />

        <main>
          {/* 01. HERO */}
          <section className="case-template-hero">
            <div className="case-template-inner is-hero">
              <div className="case-hero-inner-decor tf-case-hero-decor" aria-hidden="true">
                <SiteLinePattern side="right" />
              </div>

              <div className="case-template-hero-label">Case study</div>

              <div className="case-content case-content_narrow">
                <h1 className="case-template-hero-title">{study.headline}</h1>
              </div>

              <div className="case-template-hero-thumb-wrapper">
                <img
                  src={study.heroImage}
                  alt={`${study.brand} project hero showcase`}
                  title={`${study.brand} project hero showcase`}
                  width={1440}
                  height={860}
                  loading="eager"
                  onError={(e) =>
                    handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                  }
                  className="tf-case-hero-img"
                />
              </div>
            </div>
          </section>

          {/* 02. ABOUT PROJECT */}
          <section className="section--about-project">
            <div className="section__pattern project-pattern tf-case-pattern w-embed" aria-hidden="true">
              <SiteLinePattern side="left" />
            </div>
            <div className="case-container">
              <div className="case-template-hero-label">About project</div>
              <div className="case-content case-content_narrow">
                <h2 className="title_48 tf-case-about-title">{study.aboutHeading}</h2>
                <div className="tf-case-about-actions">
                  {study.websiteUrl ? (
                    <a
                      href={study.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button_with-icon w-inline-block"
                    >
                      <span>Visit website</span>
                      <span className="button-icon w-embed" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </a>
                  ) : (
                    <a href="#contact-section" className="button button_with-icon w-inline-block">
                      <span>Discuss similar project</span>
                      <span className="button-icon w-embed" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </a>
                  )}
                  <Link href="/portfolio" className="tf-case-back-link">
                    ← All projects
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 03. CHALLENGE */}
          <section className="section--challenge">
            <div className="case-container">
              <div className="case-template-hero-label">Challenge</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.challengeHeading}</h2>
                  {study.challengeParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="case-template-tags-list is-horizontal">
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Country</div>
                    <div className="case-template-tags is-vertical">
                      <span className="tf-case-meta-val">{study.country}</span>
                    </div>
                  </div>
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Industry</div>
                    <div className="case-template-tags is-vertical">
                      <span className="tf-case-meta-val">{study.industry}</span>
                    </div>
                  </div>
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Services</div>
                    <div className="case-template-tags is-vertical">
                      {study.services.map((srv) => (
                        <span key={srv} className="tf-case-meta-val">
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="case-content case-content_normal">
                <div className="case-img">
                  <img
                    src={study.challengeImage}
                    alt={`${study.brand} architecture overview`}
                    title={`${study.brand} architecture overview`}
                    width={1440}
                    height={860}
                    loading="lazy"
                    onError={(e) =>
                      handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                    }
                    className="img_cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 04. FEEDBACK / QUOTE */}
          <section className="section--feedback">
            <div className="case-container">
              <div className="case-template-hero-label">Feedback</div>
              <div className="case-content case-content_narrow margin-bottom-0">
                <div className="case-insights">
                  <div className="case-insights-icon tf-case-quotes-icon" aria-hidden="true">
                    <svg viewBox="0 0 220 180" fill="none">
                      <path
                        d="M22 158V84C22 44 46 22 90 16V48C66 54 58 68 58 88H92V158H22ZM126 158V84C126 44 150 22 194 16V48C170 54 162 68 162 88H196V158H126Z"
                        stroke="#00e5ff"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </div>
                  <div className="case-insights-content">
                    <div className="feedback_r-text w-richtext">
                      <h2>{study.quoteText}</h2>
                    </div>
                    <div className="case-insights-author">
                      <div className="case-insights-author-img">
                        <img
                          src={study.quoteAuthorAvatar}
                          alt={study.quoteAuthorName}
                          title={study.quoteAuthorName}
                          width={320}
                          height={320}
                          loading="lazy"
                          onError={(e) =>
                            handleImageFallback(
                              e,
                              "/images/technologies/sunil-panchani-director.webp"
                            )
                          }
                          className="img_cover tf-case-author-avatar"
                        />
                      </div>
                      <div className="case-insights-author-text">
                        <div className="case-insights-author-name">{study.quoteAuthorName}</div>
                        <div className="case-insights-author-role">{study.quoteAuthorRole}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05. RESEARCH & INSIGHTS */}
          <section className="section--insights">
            <div className="case-container">
              <div className="case-template-hero-label">Research &amp; Insights</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.insightsHeading}</h2>
                  {study.insightsParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="case-template-tags-list">
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Solutions</div>
                    <div className="case-template-tags">
                      {study.solutions.map((sol) => (
                        <span key={sol} className="cms-tag">
                          {sol}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="case-template-tags-block">
                    <div className="case-template-tags-label">Tech Stack</div>
                    <div className="case-template-tags">
                      {study.techStack.map((tech) => (
                        <span key={tech} className="cms-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 06. IMPLEMENTATION */}
          <section className="section--implementation">
            <div className="section__pattern implementation-pattern tf-case-pattern w-embed" aria-hidden="true">
              <SiteLinePattern side="right" />
            </div>
            <div className="case-container">
              <div className="case-template-hero-label">Implementation</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.implementationHeading}</h2>
                  {study.implementationParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="case-content case-content_normal">
                <div className="case-img">
                  <img
                    src={study.implementationImage}
                    alt={`${study.brand} implementation showcase`}
                    title={`${study.brand} implementation showcase`}
                    width={1440}
                    height={860}
                    loading="lazy"
                    onError={(e) =>
                      handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                    }
                    className="img_cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 07. OUTCOME & METRICS */}
          <section className="section--insights">
            <div className="case-container">
              <div className="case-template-hero-label">Outcome</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text w-richtext">
                  <h2>{study.outcomeHeading}</h2>
                  {study.outcomeParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="case-template-keys-block">
                  <div className="case-template-keys-row last-row">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="case-template-key">
                        <div className="case-template-key-number">{metric.value}</div>
                        <div className="case-template-key-label">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 08. LAST WORDS & SHOWCASE GALLERY */}
          <section className="section--works">
            <div className="section__pattern works-pattern tf-case-pattern w-embed" aria-hidden="true">
              <SiteLinePattern side="left" />
            </div>
            <div className="case-container">
              <div className="case-template-hero-label">Last words</div>
              <div className="case-content case-content_narrow">
                <div className="case-content-text">
                  <div className="r-text_grid-list w-richtext">
                    <h2>{study.lastWordsHeading}</h2>
                    <p>{study.lastWordsIntro}</p>
                    <ul role="list">
                      {study.lastWordsChecklist.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {study.lastWordsClosing.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="case-content case-content_normal">
                <div className="works-list">
                  {study.galleryImages.map((imgSrc, idx) => (
                    <div key={`${imgSrc}-${idx}`} className="works-item height-auto">
                      <div className="works-img tf-works-frame" style={{ backgroundColor: study.bgColor }}>
                        <img
                          src={imgSrc}
                          alt={`${study.brand} visual ${idx + 1}`}
                          title={`${study.brand} visual ${idx + 1}`}
                          width={1440}
                          height={860}
                          loading="lazy"
                          onError={(e) =>
                            handleImageFallback(e, "/images/portfolio/techforbs-home-hero.jpg")
                          }
                          className="img_cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 09. MORE CASES (Reusing PortfolioCard component) */}
          <section className="section--portfolio v3">
            <div className="case-container">
              <div className="case-template-hero-label">Portfolio</div>
              <div className="case-content case-content_narrow">
                <h2 className="title_48 tf-case-about-title tf-case-more-title">more cases</h2>
              </div>

              <div className="case-content case-content_normal">
                <div className="tf-more-cases-grid">
                  {moreCases.map((rel) => (
                    <div key={rel.id} className="tf-more-cases-grid__cell">
                      <PortfolioCard item={rel} href={`/portfolio/${rel.id}`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 10. Existing Shared ContactSection Component */}
          <ContactSection />
        </main>

        {/* 11. Existing Shared Footer Component */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
