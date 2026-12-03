import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { IT_CONSULTATION_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "IT Consultation Services | Technology Strategy, Advisory & Cloud Architecture - TechForbs",
  description:
    "Pragmatic IT consultation by TechForbs: IT consulting, technology strategy, business technology solutions, technical consultation, and cloud infrastructure planning.",
};

export default function ItConsultationPage() {
  return <ServicePortalPage config={IT_CONSULTATION_PORTAL} />;
}
