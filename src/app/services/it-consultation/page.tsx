import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { IT_CONSULTATION_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "IT Consultation Services | Tech Strategy | TechForbs",
  description:
    "Pragmatic IT consultation by TechForbs: technology strategy, technical audits, architecture advisory, digital transformation, and cloud planning.",
  path: "/services/it-consultation",
});

export default function ItConsultationPage() {
  return <ServicePortalPage config={IT_CONSULTATION_PORTAL} />;
}
