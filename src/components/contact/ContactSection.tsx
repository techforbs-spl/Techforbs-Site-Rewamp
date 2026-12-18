"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cx, type SectionBaseProps } from "@/components/types";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import ContactMarquee from "./ContactMarquee";

const FALLBACK_RECAPTCHA_SITE_KEY = "6LdhCz0uAAAAAF9BW7DXFiiRUtiGof1BT4c6UvL4";
const BUILD_TIME_SITE_KEY = (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "").trim();
const CONTACT_API_URL =
  (process.env.NEXT_PUBLIC_CONTACT_API_URL ?? "").trim().replace(/\/+$/, "") || "/api/contact";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function loadRecaptchaScript(siteKey: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const existing = document.getElementById("google-recaptcha-v3") as HTMLScriptElement | null;
  if (existing) {
    if (existing.dataset.siteKey === siteKey) {
      if (window.grecaptcha) {
        return Promise.resolve();
      }
      if (existing.dataset.loaded === "1") {
        existing.remove();
      } else {
        return new Promise((resolve, reject) => {
          const poll = window.setInterval(() => {
            if (window.grecaptcha) {
              window.clearInterval(poll);
              resolve();
            }
          }, 80);
          existing.addEventListener(
            "load",
            () => {
              existing.dataset.loaded = "1";
              window.clearInterval(poll);
              resolve();
            },
            { once: true }
          );
          existing.addEventListener(
            "error",
            () => {
              window.clearInterval(poll);
              existing.remove();
              reject(new Error("Failed to load reCAPTCHA"));
            },
            { once: true }
          );
          window.setTimeout(() => {
            window.clearInterval(poll);
            if (window.grecaptcha) resolve();
            else reject(new Error("Timed out loading reCAPTCHA"));
          }, 8000);
        });
      }
    } else {
      existing.remove();
    }
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = "google-recaptcha-v3";
    script.dataset.siteKey = siteKey;
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      script.dataset.loaded = "1";
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Failed to load reCAPTCHA"));
    };
    document.head.appendChild(script);
  });
}

async function getRecaptchaToken(siteKey: string): Promise<string> {
  await loadRecaptchaScript(siteKey);
  if (!window.grecaptcha) {
    throw new Error("reCAPTCHA failed to initialize. Please refresh and try again.");
  }
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeoutId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error("reCAPTCHA timed out. Please refresh and try again."));
    }, 9000);

    window.grecaptcha?.ready(() => {
      window.grecaptcha
        ?.execute(siteKey, { action: "contact_submit" })
        .then((token) => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timeoutId);
          resolve(token);
        })
        .catch(() => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timeoutId);
          reject(
            new Error(
              "reCAPTCHA verification could not run on this domain. Please refresh or email info@techforbs.com."
            )
          );
        });
    });
  });
}

export interface ContactSectionProps extends SectionBaseProps {
  /** Small uppercase eyebrow above the heading. */
  label?: string;
  /** Optional custom heading text (falls back to default multi-line flagship copy). */
  title?: string;
  /** Optional supporting subheading under the main heading. */
  subtitle?: string;
  /** Enable the Home expandable scroll box redesign (defaults true on `/`). */
  expandOnScroll?: boolean;
  /**
   * Prefix for the form controls' own ids (`<prefix>-name`, `-email`,
   * `-message`). Change it alongside `id` when the section is used twice in
   * one document so the labels keep pointing at the right fields.
   */
  fieldIdPrefix?: string;
  /** Called with the field values on submit, in addition to the built-in thank-you modal. */
  onSubmit?: (values: { name: string; email: string; message: string }) => void;
}

/**
 * Global Delivery Hubs item rendered in both desktop and mobile contact info blocks.
 */
function GlobalDeliveryHubList({
  textClassName,
  partnerBadge,
  partnerName,
  partnerDesc,
  partnerUrl,
  partnerFlag,
}: {
  textClassName?: string;
  partnerBadge: string;
  partnerName: string;
  partnerDesc: string;
  partnerUrl: string;
  partnerFlag: string;
}) {
  return (
    <ul role="list" className="contact__info-list">
      <li className="contact__info-item contact__info-item--partner">
        <a
          href={partnerUrl || "https://digicio.ca/"}
          target="_blank"
          rel="noopener noreferrer"
          className="contact__partner-link"
          title={`Visit ${partnerName} - ${partnerDesc}`}
        >
          <div className="contact__partner-badge-row">
            <span className="contact__partner-badge">{partnerBadge}</span>
          </div>
          <img
            src={partnerFlag || "/images/ui/flag-ca.svg"}
            loading="lazy"
            width={16}
            height={16}
            alt={`${partnerName} - ${partnerDesc}`}
            title={`${partnerName} - ${partnerDesc}`}
            className="contact__info-item-icon contact__info-item-icon--partner contact__partner-flag"
          />
          <strong className={cx("contact__info-item-text contact__partner-name", textClassName)}>
            {partnerName}
          </strong>
          <span className={cx("contact__info-item-text contact__partner-desc", textClassName)}>
            {partnerDesc}
          </span>
        </a>
      </li>
    </ul>
  );
}

/**
 * "Contact Us" — centered architectural grid box expanding smoothly on Home
 * while preserving static subpage behavior, CMS copy, Resend `/api/contact`,
 * and lazy Google reCAPTCHA v3 verification across all devices.
 */
export default function ContactSection(props: ContactSectionProps = {}) {
  const pathname = usePathname();
  const enableExpand = props.expandOnScroll ?? true;
  const { cms } = useSiteCms();
  const cmsContact = cms.home.contact;
  const hasExplicit = Boolean(props.label || props.title || props.subtitle);

  const id = props.id ?? "contact-section";
  const className = props.className;
  const label = props.label ?? cmsContact.label;
  const title = props.title ?? (cmsContact.title || undefined);
  const subtitle = props.subtitle ?? (cmsContact.subtitle || undefined);
  const fieldIdPrefix = props.fieldIdPrefix ?? "contact";
  const onSubmit = props.onSubmit;

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const seedRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);
  const colsRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const marqueeWrapRef = useRef<HTMLDivElement | null>(null);

  const nearViewport = useNearViewport(sectionRef, "650px 0px");
  const siteKeyRef = useRef<string>(BUILD_TIME_SITE_KEY || FALLBACK_RECAPTCHA_SITE_KEY);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showThankYouModal, setShowThankYouModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Lazy reCAPTCHA v3 initialization on interaction / near-viewport
  useEffect(() => {
    let cancelled = false;
    let triggered = false;

    const initRecaptcha = async () => {
      if (triggered || cancelled) return;
      triggered = true;
      let activeKey = BUILD_TIME_SITE_KEY || FALLBACK_RECAPTCHA_SITE_KEY;

      if (!BUILD_TIME_SITE_KEY) {
        try {
          const cfgRes = await fetch(CONTACT_API_URL, { method: "GET", cache: "no-store" });
          if (cfgRes.ok) {
            const cfg = (await cfgRes.json()) as { siteKey?: string };
            if (cfg.siteKey && !cancelled) {
              activeKey = cfg.siteKey.trim();
            }
          }
        } catch {
          // Keep fallback site key cleanly
        }
      }

      if (cancelled) return;
      siteKeyRef.current = activeKey;
      loadRecaptchaScript(activeKey).catch(() => {
        // Handled cleanly on submit if script settles later
      });
    };

    const el = sectionRef.current;
    const onInteract = () => void initRecaptcha();
    el?.addEventListener("focusin", onInteract, { once: true });
    el?.addEventListener("pointerdown", onInteract, { once: true });

    return () => {
      cancelled = true;
      el?.removeEventListener("focusin", onInteract);
      el?.removeEventListener("pointerdown", onInteract);
    };
  }, []);

  useEffect(() => {
    if (!showThankYouModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowThankYouModal(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showThankYouModal]);

  // Expand-on-scroll animation (Home) OR clean subpage reveal — lazy-loaded via nearViewport
  useEffect(() => {
    if (!nearViewport || typeof window === "undefined") return;
    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      if (!enableExpand) {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".contact__inner-left, .contact__inner-right",
            { y: 20 },
            {
              y: 0,
              duration: 0.6,
              stagger: 0.12,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );
        }, sectionRef);
        cleanupFn = () => ctx.revert();
        return;
      }

      const section = sectionRef.current;
      const stage = stageRef.current;
      const box = boxRef.current;
      const cols = colsRef.current;
      if (!section || !stage || !box || !cols) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      let cachedFullW = 1120;
      let cachedFullH = 560;
      let cachedIsMobile = false;

      const measureTargetSize = () => {
        const stageCS = window.getComputedStyle(stage);
        const padX =
          (parseFloat(stageCS.paddingLeft) || 0) + (parseFloat(stageCS.paddingRight) || 0);
        const boxOuterW = Math.min(1440, Math.max(stage.clientWidth - padX, 300));
        // Subtract the 1px left + 1px right border of .contact-expand-box so cols never changes width when settling
        const w = Math.max(boxOuterW - 2, 298);
        cols.style.width = `${w.toFixed(1)}px`;
        const h = Math.max(cols.scrollHeight, window.innerWidth <= 991 ? 480 : 440);
        cachedFullW = w;
        cachedFullH = h;
        cachedIsMobile = window.innerWidth <= 991;
      };

      const ctx = gsap.context(() => {
        const seed = seedRef.current;
        const bg = bgRef.current;
        const leftCol = leftColRef.current;
        const rightCol = rightColRef.current;
        const marqueeWrap = marqueeWrapRef.current;

        const applyExpansion = (rawProgress: number) => {
          const p = clamp01(rawProgress);
          const fullW = cachedFullW;
          const fullH = cachedFullH;
          const isMobile = cachedIsMobile;

          // Keep cols at exact resting inner width through the entire scroll progress so typography never reflows
          cols.style.width = `${fullW.toFixed(1)}px`;

          const startW = isMobile ? Math.min(270, fullW * 0.78) : Math.min(350, fullW * 0.36);
          const startH = isMobile ? 225 : 290;

          const boxT = easeInOutCubic(clamp01(p / 0.62));
          if (p >= 0.99) {
            box.style.width = "100%";
            box.style.height = "auto";
            box.style.setProperty("--contact-box-radius", "2rem 0.5rem");
            box.style.setProperty("--contact-box-border", "rgba(0, 119, 255, 0.28)");
          } else {
            const curW = startW + (fullW - startW) * boxT;
            const curH = startH + (fullH - startH) * boxT;
            const rTL = 28 + (32 - 28) * boxT;
            const rTR = 28 + (8 - 28) * boxT;
            const rBR = 28 + (32 - 28) * boxT;
            const rBL = 28 + (8 - 28) * boxT;

            box.style.width = `${curW.toFixed(1)}px`;
            box.style.height = `${curH.toFixed(1)}px`;
            box.style.setProperty(
              "--contact-box-radius",
              `${rTL.toFixed(1)}px ${rTR.toFixed(1)}px ${rBR.toFixed(1)}px ${rBL.toFixed(1)}px`
            );
            box.style.setProperty(
              "--contact-box-border",
              boxT > 0.5
                ? "rgba(0, 119, 255, 0.28)"
                : `rgba(255, 255, 255, ${(0.14 + boxT * 0.14).toFixed(2)})`
            );
          }

          if (seed) {
            const seedAlpha = 1 - clamp01((p - 0.12) / 0.24);
            const seedScale = 1 - clamp01(p / 0.36) * 0.12;
            seed.style.opacity = seedAlpha.toFixed(3);
            seed.style.transform = `translate(-50%, -50%) scale(${seedScale.toFixed(3)})`;
          }

          if (bg) {
            bg.style.opacity = (clamp01((p - 0.4) / 0.42) * 0.95).toFixed(3);
          }

          const leftT = easeOutCubic(clamp01((p - 0.45) / 0.42));
          const rightT = easeOutCubic(clamp01((p - 0.55) / 0.42));

          cols.style.pointerEvents = p > 0.72 ? "auto" : "none";

          if (leftCol) {
            leftCol.style.opacity = leftT.toFixed(3);
            leftCol.style.transform = `translate3d(0, ${((1 - leftT) * 34).toFixed(1)}px, 0)`;
          }
          if (rightCol) {
            rightCol.style.opacity = rightT.toFixed(3);
            rightCol.style.transform = `translate3d(0, ${((1 - rightT) * 40).toFixed(1)}px, 0)`;
          }

          if (marqueeWrap) {
            const marqT = easeOutCubic(clamp01((p - 0.62) / 0.35));
            marqueeWrap.style.opacity = marqT.toFixed(3);
            marqueeWrap.style.transform = `translate3d(0, ${((1 - marqT) * 18).toFixed(1)}px, 0)`;
          }
        };

        measureTargetSize();

        if (prefersReducedMotion) {
          applyExpansion(1);
          return;
        }

        const st = ScrollTrigger.create({
          trigger: stage,
          start: "top 90%",
          end: "top 32%",
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyExpansion(self.progress),
          onRefresh: (self) => {
            measureTargetSize();
            applyExpansion(self.progress);
          },
        });

        const handleResize = () => {
          measureTargetSize();
          applyExpansion(st.progress);
        };
        window.addEventListener("resize", handleResize);

        let roDebounce: number | undefined;
        let prevColsH = cols.scrollHeight;
        const ro =
          typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(() => {
                const nextH = cols.scrollHeight;
                if (Math.abs(nextH - prevColsH) > 4) {
                  prevColsH = nextH;
                  if (roDebounce !== undefined) window.clearTimeout(roDebounce);
                  roDebounce = window.setTimeout(() => {
                    if (!cancelled) {
                      measureTargetSize();
                      applyExpansion(st.progress);
                    }
                  }, 100);
                }
              })
            : null;
        ro?.observe(cols);
        ro?.observe(stage);

        applyExpansion(st.progress);

        return () => {
          ro?.disconnect();
          if (roDebounce !== undefined) window.clearTimeout(roDebounce);
          window.removeEventListener("resize", handleResize);
          st.kill();
        };
      }, sectionRef);

      cleanupFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [enableExpand, nearViewport]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMsg(null);
    setSubmitting(true);

    try {
      const recaptchaToken = await getRecaptchaToken(siteKeyRef.current);
      const res = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          recaptchaToken,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(
          data.error || "Something went wrong while sending your message. Please try again."
        );
      }

      onSubmit?.(formData);
      setFormData({ name: "", email: "", message: "" });
      setShowThankYouModal(true);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to submit your request right now. Please try again.";
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (!hasExplicit && !cmsContact.visible) {
    return null;
  }

  const titleLines = title ? title.split(/\r?\n/) : [];

  const renderDesktopLeft = () => (
    <div
      ref={leftColRef}
      className={cx("contact__inner-left desktop", subtitle && "contact__inner-left--stacked")}
    >
      <div className={cx("contact__heading", subtitle && "contact__heading--has-subtitle")}>
        <div className="contact__heading-label">
          <div className="body-smaller text-uppercase section-label">{label}</div>
        </div>
        <div className="contact__heading-main">
          <h3 className="contact-section__title title_regular">
            {titleLines.length > 0 ? (
              titleLines.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))
            ) : (
              <>
                Let&rsquo;s build your <br />
                next digital <br />
                flagship together
              </>
            )}
          </h3>
          {subtitle && <p className="contact-section__subtitle">{subtitle}</p>}
        </div>
      </div>

      <div
        itemType="https://schema.org/LocalBusiness"
        itemScope
        className="contact__info desktop"
      >
        <div className="contact__info-row">
          <div className="contact__info-col">
            <div className="contact__info-title">
              <p className="contact__info-col-title">{cmsContact.hqHeading}</p>
            </div>
            <ul role="list" className="contact__info-list">
              <li className="contact__info-item">
                <img
                  src="/images/ui/flag-in.svg"
                  loading="lazy"
                  width={16}
                  height={16}
                  alt="India office location icon"
                  title="India Office"
                  className="contact__info-item-icon"
                />
                <p className="contact__info-item-text">
                  {cmsContact.hqLocation}
                  <br />
                  {cmsContact.hqAddress}
                </p>
              </li>
              <li className="contact__info-item">
                <img
                  src="/images/ui/flag-global.svg"
                  loading="lazy"
                  width={16}
                  height={16}
                  alt="Global direct contact icon"
                  title="Global Direct Contact"
                  className="contact__info-item-icon"
                />
                <p className="contact__info-item-text">
                  {cmsContact.directHeading}
                  <br />
                  <a
                    href={`tel:${cmsContact.phone.replace(/[^\d+]/g, "")}`}
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    {cmsContact.phone}
                  </a>
                </p>
              </li>
            </ul>
          </div>

          <div className="contact__info-col">
            <div className="contact__info-title">
              <p className="contact__info-col-title">{cmsContact.deliveryHeading}</p>
            </div>
            <GlobalDeliveryHubList
              partnerBadge={cmsContact.partnerBadge}
              partnerName={cmsContact.partnerName}
              partnerDesc={cmsContact.partnerDesc}
              partnerUrl={cmsContact.partnerUrl}
              partnerFlag={cmsContact.partnerFlag}
            />
          </div>
        </div>

        <a
          href={`mailto:${cmsContact.email.toLowerCase()}?subject=Contact`}
          className="contact__info-email w-inline-block"
        >
          <div className="contact__info-item-text">{cmsContact.email}</div>
        </a>
        <meta itemProp="name" content="TechForbs Services Private Limited" />
        <meta itemProp="url" content="https://www.techforbs.com" />
        <meta
          itemProp="image"
          content="https://www.techforbs.com/images/brand/techforbs-logo-white.webp"
        />
        <meta itemProp="telephone" content={cmsContact.phone} />
        <meta itemProp="email" content={cmsContact.email.toLowerCase()} />
        <div
          itemProp="address"
          itemScope
          itemType="https://schema.org/PostalAddress"
          hidden
        >
          <meta
            itemProp="streetAddress"
            content="E-1219, Ganesh Glory 11, S.G. Highway"
          />
          <meta itemProp="addressLocality" content="Ahmedabad" />
          <meta itemProp="addressRegion" content="Gujarat" />
          <meta itemProp="postalCode" content="382470" />
          <meta itemProp="addressCountry" content="IN" />
        </div>
      </div>
    </div>
  );

  const renderRightFormAndMobile = () => (
    <div ref={rightColRef} className="contact__inner-right">
      <div className="contact__form-wrapper w-form">
        <form onSubmit={handleSubmit} className="contact__form">
          <div className="contact__form-title">
            <p className="body-bigger weight-600">{cmsContact.formTitle}</p>
            <p className="contact__form-title-subtext">{cmsContact.formSubtitle}</p>
          </div>

          <label htmlFor={`${fieldIdPrefix}-name`} className="hidden">
            Name
          </label>
          <input
            id={`${fieldIdPrefix}-name`}
            className="contact__form-field w-input"
            maxLength={256}
            placeholder="NAME"
            type="text"
            required
            disabled={submitting}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <label htmlFor={`${fieldIdPrefix}-email`} className="hidden">
            Email
          </label>
          <input
            id={`${fieldIdPrefix}-email`}
            className="contact__form-field w-input"
            maxLength={256}
            placeholder="EMAIL"
            type="email"
            required
            disabled={submitting}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          <label htmlFor={`${fieldIdPrefix}-message`} className="hidden">
            Message
          </label>
          <textarea
            id={`${fieldIdPrefix}-message`}
            placeholder="PROJECT DETAILS / MESSAGE"
            rows={4}
            maxLength={5000}
            className="contact__form-field contact__form-textarea is-text-area w-input"
            required
            disabled={submitting}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />

          {errorMsg && (
            <div role="alert" className="contact__form-error">
              {errorMsg}
            </div>
          )}

          <div className="button-wrapper contact__form-buttons">
            <button
              type="submit"
              disabled={submitting}
              className="button is-contact w-button"
            >
              {submitting ? "Sending..." : cmsContact.submitButtonLabel}
            </button>
          </div>
        </form>
      </div>

      {/* Mobile Info View */}
      <div className="contact__info mobile">
        <div className="contact__info-row">
          <div className="contact__info-col">
            <div className="contact__info-title">
              <p className="contact__info-col-title">{cmsContact.hqHeading}</p>
            </div>
            <ul role="list" className="contact__info-list">
              <li className="contact__info-item">
                <img
                  src="/images/ui/flag-in.svg"
                  loading="lazy"
                  width={16}
                  height={16}
                  alt="India office location icon"
                  title="India Office"
                  className="contact__info-item-icon"
                />
                <p className="contact__info-item-text text-uppercase body-smaller weight-600">
                  {cmsContact.hqLocation}
                  <br />
                  <strong>{cmsContact.hqAddress}</strong>
                </p>
              </li>
              <li className="contact__info-item">
                <img
                  src="/images/ui/flag-global.svg"
                  loading="lazy"
                  width={16}
                  height={16}
                  alt="Global direct contact icon"
                  title="Global Direct Contact"
                  className="contact__info-item-icon"
                />
                <p className="contact__info-item-text text-uppercase body-smaller weight-600">
                  {cmsContact.directHeading}
                  <br />
                  <strong>
                    <a
                      href={`tel:${cmsContact.phone.replace(/[^\d+]/g, "")}`}
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      {cmsContact.phone}
                    </a>
                    {" "}&nbsp;|&nbsp;{" "}
                    <a
                      href={`mailto:${cmsContact.email.toLowerCase()}?subject=Contact`}
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      {cmsContact.email}
                    </a>
                  </strong>
                </p>
              </li>
            </ul>
          </div>
          <div className="contact__info-col">
            <div className="contact__info-title">
              <p className="contact__info-col-title">{cmsContact.deliveryHeading}</p>
            </div>
            <GlobalDeliveryHubList
              textClassName="text-uppercase body-smaller weight-600"
              partnerBadge={cmsContact.partnerBadge}
              partnerName={cmsContact.partnerName}
              partnerDesc={cmsContact.partnerDesc}
              partnerUrl={cmsContact.partnerUrl}
              partnerFlag={cmsContact.partnerFlag}
            />
          </div>
        </div>
        <a
          href={`mailto:${cmsContact.email.toLowerCase()}?subject=Contact`}
          className="contact__info-email w-inline-block"
        >
          <div className="weight-600 body-smaller color-white-70 text-uppercase contact__info-email-">
            {cmsContact.email}
          </div>
        </a>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      data-wf--form-get-in-touch--variant="base"
      className={cx(
        "section--contact",
        enableExpand && "contact-expand-section",
        className
      )}
    >
      {enableExpand ? (
        <>
          {/* Editorial Top Header Framing the Expanding Dark Grid Box */}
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

          {/* Centered Stage: Compact Black Grid Box -> Grows to Full Contact Card on Scroll */}
          <div ref={stageRef} className="contact-expand-stage">
            <div ref={boxRef} className="contact__inner contact-expand-box">
              <div className="contact__grid-surface" aria-hidden="true" />

              <div ref={seedRef} className="contact__compact-seed" aria-hidden="true">
                <span className="contact__compact-dot" />
                <span className="contact__compact-label">START A PROJECT</span>
              </div>

              <img
                ref={bgRef}
                src={
                  cmsContact.backgroundImage ||
                  "/images/ui/67b881da6e1f8edccf9d22dc_contact-bg.webp"
                }
                loading="lazy"
                width={2136}
                height={1101}
                alt="TechForbs global contact section backdrop"
                title="TechForbs Global Contact Backdrop"
                className="contact__inner-bg"
              />

              <div ref={colsRef} className="contact__content-cols">
                {renderDesktopLeft()}
                {renderRightFormAndMobile()}
              </div>
            </div>
          </div>

          <div ref={marqueeWrapRef} className="contact__marquee-reveal">
            <ContactMarquee text={cmsContact.marqueeText} />
          </div>
        </>
      ) : (
        <>
          <div className="contact__inner">
            <img
              src={
                cmsContact.backgroundImage ||
                "/images/ui/67b881da6e1f8edccf9d22dc_contact-bg.webp"
              }
              loading="lazy"
              width={2136}
              height={1101}
              alt="TechForbs global contact section backdrop"
              title="TechForbs Global Contact Backdrop"
              className="contact__inner-bg"
            />
            {renderDesktopLeft()}
            {renderRightFormAndMobile()}
          </div>

          <ContactMarquee text={cmsContact.marqueeText} />
        </>
      )}

      {/* Thank You Confirmation Popup */}
      {showThankYouModal &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="tf-contact-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${fieldIdPrefix}-thankyou-title`}
            onClick={() => setShowThankYouModal(false)}
          >
            <div className="tf-contact-modal" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="tf-contact-modal__close"
                onClick={() => setShowThankYouModal(false)}
                aria-label="Close confirmation popup"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M1 1L13 13M13 1L1 13"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <div className="tf-contact-modal__icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 id={`${fieldIdPrefix}-thankyou-title`} className="tf-contact-modal__title">
                Thank You So Much!
              </h3>
              <p className="tf-contact-modal__text">
                Thank you so much for contacting us — we have received your inquiry.
                <br />
                Our team will contact you as soon as possible.
              </p>

              <div className="tf-contact-modal__actions">
                <button
                  type="button"
                  className="button tf-contact-modal__btn"
                  onClick={() => setShowThankYouModal(false)}
                >
                  Done
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
