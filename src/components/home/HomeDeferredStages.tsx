"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useSiteCms } from "@/components/cms/SiteCmsContext";

const HomeStageSections = dynamic(
  () => import("@/components/home/HomeStageSections"),
  { ssr: false }
);
const HomeLowerSections = dynamic(
  () => import("@/components/home/HomeLowerSections"),
  { ssr: false }
);

function useActivationTrigger(anchorRef: React.RefObject<HTMLDivElement | null>): boolean {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (activated || typeof window === "undefined") return;

    const trigger = () => setActivated(true);

    if (window.scrollY > 20 || window.location.hash) {
      trigger();
      return;
    }

    const events: Array<keyof WindowEventMap> = [
      "scroll",
      "wheel",
      "touchstart",
      "pointerdown",
      "keydown",
      "hashchange",
    ];
    for (const ev of events) {
      window.addEventListener(ev, trigger, { passive: true, once: true });
    }
    window.addEventListener("tf-activate-sections", trigger, { once: true });

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined" && anchorRef.current) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            trigger();
            io?.disconnect();
          }
        },
        { rootMargin: "350px 0px" }
      );
      io.observe(anchorRef.current);
    }

    return () => {
      for (const ev of events) window.removeEventListener(ev, trigger);
      window.removeEventListener("tf-activate-sections", trigger);
      io?.disconnect();
    };
  }, [activated, anchorRef]);

  return activated;
}

function StageSeoFallback() {
  const { cms } = useSiteCms();
  const cust = cms.home.customers;
  const sol = cms.home.solutions;
  const pf = cms.home.portfolio;
  const test = cms.home.testimonials;

  return (
    <>
      <section id="brands-section" className="section--brands" style={{ minHeight: "260px" }} />
      {cust.visible && (
        <section id="customers-section" className="section--customers" style={{ minHeight: "520px" }}>
          <div className="container">
            <h2 className="title_regular">
              {cust.titleLine1} {cust.strikethroughWord} {cust.titleLine2} {cust.titleLine3}
            </h2>
          </div>
        </section>
      )}
      <div
        className="tf-sp-stage tf-cv-defer"
        id="solutions-portfolio-stage"
        style={{ minHeight: "2200px" }}
      >
        <div className="tf-sp-pin">
          <div className="tf-sp-mover">
            {sol.visible && (
              <section id="solutions-section" className="section--solutions" style={{ minHeight: "760px" }}>
                <div className="container">
                  <h2 className="title_regular solutions">{sol.title}</h2>
                </div>
              </section>
            )}

            {pf.visible && (
              <section
                id="portfolio-section"
                className="section--portfolio portfolio-dual-arc-section section-gray"
                style={{ minHeight: "820px" }}
              >
                <div className="container">
                  <h2 className="portfolio-arc-title">
                    {pf.headingPrefix} <span>{pf.headingHighlight}</span> {pf.headingSuffix}
                  </h2>
                </div>
              </section>
            )}

            {test.visible && (
              <section id="testimonials-section" className="section--testimonials" style={{ minHeight: "620px" }}>
                <div className="container">
                  <h2 className="title_regular">{test.title}</h2>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function LowerSeoFallback() {
  const { cms } = useSiteCms();
  const team = cms.home.team;
  const faq = cms.home.faq;
  const contact = cms.home.contact;

  return (
    <>
      {team.visible && (
        <section id="team-section" className="section--team" style={{ minHeight: "640px" }}>
          <div className="container">
            <h2 className="title_regular">
              {team.headingPrefix} <span>{team.headingHighlight}</span>
            </h2>
          </div>
        </section>
      )}

      {faq.visible && (
        <section id="faq-section" className="section--faq is-home-faq" style={{ minHeight: "720px" }}>
          <div className="container">
            <h2 className="tech-section-title mb-60" style={{ textAlign: "center" }}>
              {faq.title}
            </h2>
          </div>
        </section>
      )}

      {contact.visible && (
        <section id="contact-section" className="section--contact contact-expand-section" style={{ minHeight: "520px" }}>
          <div className="contact-expand-prelude">
            <div className="contact-expand-prelude-head">
              <span className="contact-expand-prelude-word">Let&rsquo;s</span>
              <span className="contact-expand-prelude-split" aria-hidden="true" />
              <span className="contact-expand-prelude-word is-accent">Talk</span>
            </div>
            <div className="contact-expand-prelude-meta">
              <span>DIGITAL PRODUCT STUDIO</span>
              <span className="contact-expand-prelude-rule" aria-hidden="true" />
              <span>FROM IDEA TO LAUNCH</span>
            </div>
          </div>
          <div className="contact-expand-stage">
            <div className="contact__inner contact-expand-box" />
          </div>
        </section>
      )}
    </>
  );
}

export function HomeStageGate() {
  const anchorRef = useRef<HTMLDivElement>(null);
  const activated = useActivationTrigger(anchorRef);

  return (
    <div ref={anchorRef}>
      {activated ? <HomeStageSections /> : <StageSeoFallback />}
    </div>
  );
}

export function HomeLowerGate() {
  const anchorRef = useRef<HTMLDivElement>(null);
  const activated = useActivationTrigger(anchorRef);

  return (
    <div ref={anchorRef}>
      {activated ? <HomeLowerSections /> : <LowerSeoFallback />}
    </div>
  );
}
