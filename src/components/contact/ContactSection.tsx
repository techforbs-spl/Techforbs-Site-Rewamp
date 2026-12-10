"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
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

function loadRecaptchaScript(siteKey: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const existing = document.getElementById("google-recaptcha-v3") as HTMLScriptElement | null;
  if (existing) {
    if (existing.dataset.siteKey === siteKey) {
      if (window.grecaptcha) {
        return Promise.resolve();
      }
      if (existing.dataset.loaded === "1") {
        // Script previously loaded or errored without initializing grecaptcha; replace cleanly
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
  /**
   * Prefix for the form controls' own ids (`<prefix>-name`, `-email`,
   * `-message`). Change it alongside `id` when the section is used twice in
   * one document so the labels keep pointing at the right fields.
   */
  fieldIdPrefix?: string;
  /** Called with the field values on submit, in addition to the built-in thank-you state. */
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
 * "Contact Us" — office details beside the enquiry form.
 */
export default function ContactSection(props: ContactSectionProps = {}) {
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
  const nearViewport = useNearViewport(sectionRef, "550px 0px");
  const siteKeyRef = useRef<string>(BUILD_TIME_SITE_KEY || FALLBACK_RECAPTCHA_SITE_KEY);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showThankYouModal, setShowThankYouModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    let cancelled = false;
    let triggered = false;

    const initRecaptcha = async () => {
      if (triggered || cancelled) return;
      triggered = true;
      let activeKey = BUILD_TIME_SITE_KEY || FALLBACK_RECAPTCHA_SITE_KEY;

      // Always sync active public siteKey from API runtime config if not baked in at build time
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
        // Handled gracefully on submit if user submits before script settles
      });
    };

    const el = sectionRef.current;
    const onInteract = () => void initRecaptcha();
    el?.addEventListener("focusin", onInteract, { once: true });
    el?.addEventListener("pointerdown", onInteract, { once: true });

    let io: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            io?.disconnect();
            void initRecaptcha();
          }
        },
        { rootMargin: "450px 0px" }
      );
      io.observe(el);
    }

    const idleTimer = window.setTimeout(() => {
      void initRecaptcha();
    }, 8500);

    return () => {
      cancelled = true;
      io?.disconnect();
      window.clearTimeout(idleTimer);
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

  useEffect(() => {
    if (!nearViewport || !sectionRef.current) return;
    let cancelled = false;
    let revertFn: (() => void) | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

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

      revertFn = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revertFn?.();
    };
  }, [nearViewport]);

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

  return (
    <section
      ref={sectionRef}
      id={id}
      data-wf--form-get-in-touch--variant="base"
      className={cx("section--contact", className)}
    >
      <div className="contact__inner">
        <img
          src={cmsContact.backgroundImage || "/images/ui/67b881da6e1f8edccf9d22dc_contact-bg.webp"}
          loading="lazy"
          width={2136}
          height={1101}
          alt="TechForbs global contact section backdrop"
          title="TechForbs Global Contact Backdrop"
          className="contact__inner-bg"
        />

        {/* Left Column: Direct Office Details & Global Presence */}
        <div className={cx("contact__inner-left desktop", subtitle && "contact__inner-left--stacked")}>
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
                    Let’s build your <br />
                    next digital <br />
                    flagship together
                  </>
                )}
              </h3>
              {subtitle && (
                <p className="contact-section__subtitle">
                  {subtitle}
                </p>
              )}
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
                      {cmsContact.phone}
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
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="contact__inner-right">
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
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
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
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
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
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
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
                        {cmsContact.phone} &nbsp;|&nbsp; {cmsContact.email}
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
      </div>

      {/* Marquee Ribbon Ticker */}
      <ContactMarquee text={cmsContact.marqueeText} />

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
