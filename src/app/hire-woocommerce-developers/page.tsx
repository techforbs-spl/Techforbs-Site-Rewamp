import type { Metadata } from "next";
import { HireDeveloperPage } from "@/components";
import { HIRE_DEVELOPER_PAGES } from "@/data/hireDevelopers";

const config = HIRE_DEVELOPER_PAGES["hire-woocommerce-developers"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  keywords: config.keywords,
};

export default function HireWooCommerceDevelopersPage() {
  return <HireDeveloperPage config={config} />;
}
