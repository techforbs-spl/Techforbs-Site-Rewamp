import type { Metadata } from "next";
import LegalPageView, { type LegalSectionItem } from "@/components/legal/LegalPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | TechForbs",
  description:
    "Learn how TechForbs handles contact inquiry details, Google reCAPTCHA v3 protection, cookies, and data requests across our website.",
  path: "/privacy",
  keywords: [
    "TechForbs Privacy Policy",
    "Data Protection",
    "Contact Form Privacy",
    "reCAPTCHA Privacy",
  ],
});

const PRIVACY_SECTIONS: LegalSectionItem[] = [
  {
    id: "overview",
    title: "1. Overview",
    paragraphs: [
      "TechForbs respects your privacy and is committed to protecting the information you share with us when browsing our website or contacting our engineering and e-commerce teams.",
      "This Privacy Policy explains what information is collected through our website, how it is processed and secured, and how you can reach us regarding your data.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information You Provide",
    paragraphs: [
      "When you submit a project inquiry through our website contact form, we collect only the information you actively enter into that form:",
    ],
    bullets: [
      "Your name",
      "Your business or personal email address",
      "Your project message or inquiry details",
    ],
  },
  {
    id: "how-we-use-data",
    title: "3. How We Process & Use Inquiry Data",
    paragraphs: [
      "Information submitted through the contact form is sent over encrypted HTTPS connections to our contact endpoint and routed to our team inbox (info@techforbs.com) via Brevo transactional email infrastructure.",
      "We use this information solely to review your request, communicate with you regarding potential engineering, Shopify, web development, or consulting services, and maintain ordinary project correspondence. We do not sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    id: "recaptcha-security",
    title: "4. Automated Abuse & Spam Protection (Google reCAPTCHA v3)",
    paragraphs: [
      "Our contact form uses Google reCAPTCHA v3 to protect the website from spam and automated abuse. reCAPTCHA evaluates technical signals such as interaction patterns and IP metadata in accordance with Google's Privacy Policy (https://policies.google.com/privacy) and Terms of Service (https://policies.google.com/terms).",
      "reCAPTCHA runs solely to verify legitimate human inquiries and maintain service security.",
    ],
  },
  {
    id: "cookies-and-sessions",
    title: "5. Cookies, Tracking & Session Security",
    paragraphs: [
      "Public visitors browsing TechForbs are not tracked by third-party advertising networks or behavioral ad pixels.",
    ],
    bullets: [
      "Essential Security Signals: Google reCAPTCHA v3 may use strictly necessary cookies or technical signals required for spam prevention on the contact form.",
      "Administrative Access Only: Authorized TechForbs administrators signing into the internal management portal receive an HttpOnly, signed authentication cookie (tf_admin_session) used strictly to maintain login state.",
      "Server Logs & Delivery: Standard web server infrastructure and image CDN providers (such as Cloudinary for media asset delivery) may process transient IP and request metadata needed to deliver pages and images reliably.",
    ],
  },
  {
    id: "retention-and-rights",
    title: "6. Data Retention & Your Rights",
    paragraphs: [
      "We retain inquiry correspondence only for as long as needed to respond to your request, fulfill active project discussions, or comply with applicable business record obligations.",
      "You may contact us at info@techforbs.com to request access to, correction of, or deletion of personal inquiry details you previously submitted to TechForbs.",
    ],
  },
  {
    id: "policy-updates",
    title: "7. Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our website features, service providers, or applicable legal requirements. The latest effective date is always displayed at the top of this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageView
      eyebrow="Legal & Data Protection"
      title="Privacy Policy"
      subtitle="Transparent explanation of the limited information TechForbs collects via our website, why we collect it, and how it is protected."
      lastUpdated="December 7, 2026"
      otherLegalLink={{ href: "/terms", label: "Terms of use" }}
      sections={PRIVACY_SECTIONS}
    />
  );
}
