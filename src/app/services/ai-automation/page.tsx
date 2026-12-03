import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { AI_AUTOMATION_PORTAL } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI & Automation Services | Agents & Workflows | TechForbs",
  description:
    "Production AI & workflow automation by TechForbs: n8n & Make pipelines, custom AI agents, RAG knowledge systems, CRM sync, and guardrails.",
  path: "/services/ai-automation",
});

export default function AiAutomationPage() {
  return <ServicePortalPage config={AI_AUTOMATION_PORTAL} />;
}
