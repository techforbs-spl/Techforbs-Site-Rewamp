import type { Metadata } from "next";
import LegalPageView, { type LegalSectionItem } from "@/components/legal/LegalPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy, Cancellation & Refund Policy | TechForbs",
  description:
    "Privacy, cancellation, and refund policy of TechForbs Services Private Limited governing solutions ordered on www.techforbs.com.",
  path: "/privacy",
  keywords: [
    "TechForbs Privacy Policy",
    "Cancellation and Refund Policy",
    "TechForbs Services Private Limited",
  ],
});

const PRIVACY_SECTIONS: LegalSectionItem[] = [
  {
    id: "cancellation-and-refund-policy",
    title: "Cancellation and Refund Policy",
    paragraphs: [
      "The terms hereof shall constitute TechForbs Services Private Limited’s (“Company”) cancellation and refund policy in relation to the Solutions rendered on the Website (“Cancellation and Refund Policy”). Capitalized terms not defined herein shall have the meaning ascribed to them in the Terms of Use.",
    ],
  },
  {
    id: "cancellation-and-refunds-by-the-company",
    title: "Cancellation and Refunds by the Company",
    paragraphs: [
      "Please note that there may be certain orders that we are unable to accept and must cancel. We reserve the right, at our sole discretion, to refuse or cancel any order for any reason, without any claims or liability to pay finance charges or interest on the amount. Some situations that may result in your order being cancelled include but are not limited to inaccuracies or errors in Solutions or pricing information, technical or technological problems or problems identified in relation to credit / debit fraud. We may also require additional verifications or information before accepting any order. We will contact you if all or any portion of your order is cancelled or if additional information is required to accept your order. If your order is cancelled by the Company after your credit / debit card has been charged, the said amount will be refunded to that credit / debit card account within 5-6 business days.",
    ],
  },
  {
    id: "cancellation-by-you",
    title: "Cancellation by you",
    paragraphs: [
      "You agree and acknowledge that unless stated otherwise you are not entitled to cancel any orders made by you on this Website. In the event you subscribe to any Solutions, the same may be cancelled by you one month prior to the provision of the Solutions, in such a case you will be refunded in the entire amount after deducting any bank charges that may have been applicable. Further during a period between one month and 14 days from when the Solutions are to be provided, if there is a cancellation request received, we may at our discretion refund 50% of the amount, after deducting any bank charges that may have been applicable, to you. A period of 14 days before the Solutions to be provided no request for cancelation will not be entertained by the Company.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageView
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      subtitle="Cancellation and Refund Policy — TechForbs Services Private Limited."
      path="/privacy"
      lastUpdated="December 7, 2026"
      otherLegalLink={{ href: "/terms", label: "Terms & Conditions" }}
      sections={PRIVACY_SECTIONS}
    />
  );
}
