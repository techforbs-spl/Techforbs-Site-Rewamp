import { SITE_URL } from "@/lib/seo";

export interface BreadcrumbItemInput {
  name: string;
  path: string;
}

/**
 * Builds valid Schema.org `BreadcrumbList` JSON-LD for inner pages so search
 * engines and site auditors see accurate navigation hierarchy on every route.
 */
export function buildBreadcrumbSchema(items: BreadcrumbItemInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => {
      const normalized = entry.path.startsWith("/") ? entry.path : `/${entry.path}`;
      const itemUrl = normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
      return {
        "@type": "ListItem",
        position: idx + 1,
        name: entry.name,
        item: itemUrl,
      };
    }),
  };
}

export default function BreadcrumbSchema({ items }: { items: BreadcrumbItemInput[] }) {
  const schema = buildBreadcrumbSchema(items);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
