import type { Metadata } from "next";
import TechnologyPageView from "@/components/technologies/TechnologyPageView";
import { TECHNOLOGIES_PAGES_DATA } from "@/data/technologiesData";
import { buildPageMetadata } from "@/lib/seo";

const config = TECHNOLOGIES_PAGES_DATA["wordpress-development-agency"];

export const metadata: Metadata = buildPageMetadata({
  title: config.meta.title,
  description: config.meta.description,
  path: `/technologies/${config.slug}`,
});

export default function WordPressAgencyTechnologyPage() {
  return <TechnologyPageView config={config} />;
}
