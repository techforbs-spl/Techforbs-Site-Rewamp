import type { Metadata } from "next";
import { ServicePortalPage } from "@/components";
import { AI_AUTOMATION_PORTAL } from "@/data/services";

export const metadata: Metadata = {
  title: "AI & Automation Services | Workflows, Custom AI Agents & RAG Systems - TechForbs",
  description:
    "Production AI & workflow automation by TechForbs: n8n & Make pipelines, custom AI agents, RAG knowledge systems, CRM sync, and guardrails.",
};

export default function AiAutomationPage() {
  return <ServicePortalPage config={AI_AUTOMATION_PORTAL} />;
}
