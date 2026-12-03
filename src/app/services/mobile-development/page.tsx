import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { MOBILE_DEVELOPMENT_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "Mobile App Development | Custom iOS, Android, UI/UX & Optimization - TechForbs",
  description:
    "Production mobile app engineering by TechForbs: custom mobile app development, mobile application UI/UX design, and speed/store optimization.",
};

export default function MobileDevelopmentPage() {
  return <ServicePortalPage config={MOBILE_DEVELOPMENT_PORTAL} />;
}
