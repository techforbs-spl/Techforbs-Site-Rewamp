import type { Metadata } from "next";
import LegalPageView, { type LegalSectionItem } from "@/components/legal/LegalPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use | TechForbs",
  description:
    "Review the Terms of Use governing access to the TechForbs website, intellectual property, project inquiry submissions, and third-party services.",
  path: "/terms",
  keywords: [
    "TechForbs Terms of Use",
    "Website Terms",
    "Intellectual Property",
    "Software Agency Terms",
  ],
});

const TERMS_SECTIONS: LegalSectionItem[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or browsing the TechForbs website, you agree to comply with and be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any part of these terms, please discontinue use of the site.",
    ],
  },
  {
    id: "website-purpose",
    title: "2. Informational Scope & Services",
    paragraphs: [
      "The content presented on this website—including service descriptions, engineering capabilities, case studies, blog articles, and portfolio showcases—is provided for general informational and business evaluation purposes.",
      "Submitting a contact inquiry through our website does not create a binding client agreement, fiduciary duty, or project engagement. Formal software engineering, Shopify, or consulting engagements are governed solely by separate written statements of work or master service agreements signed by authorized representatives.",
    ],
  },
  {
    id: "intellectual-property",
    title: "3. Intellectual Property Rights",
    paragraphs: [
      "All website source code, custom UI components, visual branding, copy, graphics, logos, and original materials published on this site are the property of TechForbs or used with permission from respective clients and licensors.",
    ],
    bullets: [
      "You may view, bookmark, and link to public pages on this website for legitimate business evaluation.",
      "You may not reproduce, republish, scrape, redistribute, or commercially exploit site assets or brand marks without prior written consent from TechForbs.",
      "Client brand marks shown in portfolio showcases belong to their respective owners.",
    ],
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable Use",
    paragraphs: [
      "When using this website or submitting project inquiries, you agree not to:",
    ],
    bullets: [
      "Attempt unauthorized access to administrative portals, API routes, servers, or stored configuration",
      "Submit automated spam, malicious payloads, or misleading/fraudulent contact details",
      "Bypass rate limits, reCAPTCHA protections, or security controls protecting website endpoints",
      "Interfere with normal site availability or performance for other visitors",
    ],
  },
  {
    id: "third-party-services",
    title: "5. Third-Party Links & Infrastructure",
    paragraphs: [
      "This website may contain links to third-party platforms (such as social channels, documentation, or client storefronts) and relies on third-party infrastructure providers including Google reCAPTCHA v3, transactional email delivery, and CDN media optimization.",
      "TechForbs is not responsible for the independent content, uptime, or privacy practices of external third-party websites linked from our pages.",
    ],
  },
  {
    id: "disclaimer-and-liability",
    title: "6. Disclaimer & Limitation of Liability",
    paragraphs: [
      "While we strive to keep information accurate and the website continuously available, the site is provided on an 'as is' and 'as available' basis without warranties of any kind, whether express or implied.",
      "To the fullest extent permitted by applicable law, TechForbs shall not be liable for any indirect, incidental, consequential, or business-interruption damages arising out of your use of, or inability to use, this public informational website.",
    ],
  },
  {
    id: "governing-context",
    title: "7. Jurisdiction & Contact",
    paragraphs: [
      "TechForbs operates from Ahmedabad, Gujarat, India (E-1219, Ganesh Glory 11, S.G. Highway, Ahmedabad, Gujarat 382470). Any disputes relating to use of this website shall be subject to applicable laws governing our operations, unless otherwise agreed in a signed commercial contract.",
      "We may revise these Terms of Use at any time by updating this page. Continued use of the website following updates constitutes acceptance of the revised terms.",
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalPageView
      eyebrow="Website Governance"
      title="Terms of Use"
      subtitle="Terms and conditions governing public use of the TechForbs website, portfolio showcases, and project inquiry submissions."
      lastUpdated="December 7, 2026"
      otherLegalLink={{ href: "/privacy", label: "Privacy Policy" }}
      sections={TERMS_SECTIONS}
    />
  );
}
