export type HeroIconKind =
  | "code"
  | "cart"
  | "shopify"
  | "design"
  | "megaphone"
  | "speed"
  | "mail"
  | "mobile"
  | "compass"
  | "plug"
  | "layers"
  | "bolt"
  | "react"
  | "node"
  | "laravel";

export interface PortalTitleSegments {
  /** Regular leading text before the cyan accent span. */
  prefix?: string;
  /** Cyan/blue gradient accent segment inside `.tf-portal-accent`. */
  accent: string;
  /** Regular trailing text after the cyan accent span. */
  suffix?: string;
}

export interface PortalHeadingFields {
  id: string;
  kicker: string;
  title: PortalTitleSegments;
  subtitle: string;
}

export interface PortalBenefitsSection extends PortalHeadingFields {
  formation: "benefits-2x2";
  decorMirror?: boolean;
  cards: { num: string; title: string; text: string }[];
}

export interface PortalStepTableSection extends PortalHeadingFields {
  formation: "step-table";
  rows: { step: string; title: string; text: string }[];
}

export interface PortalModularGeoSection extends PortalHeadingFields {
  formation: "modular-geo";
  items: { title: string; text: string; value: string }[];
}

export interface PortalSplitMiniGridSection extends PortalHeadingFields {
  formation: "split-mini-grid";
  cards: { title: string; text: string }[];
}

export interface PortalComparisonTableSection extends PortalHeadingFields {
  formation: "comparison-table";
  baselineHeader: string;
  targetHeader: string;
  rows: { dim: string; baseline: string; target: string }[];
}

export interface PortalStickySolutionsSection extends PortalHeadingFields {
  formation: "sticky-solutions";
  secondaryParagraph: string;
  items: { title: string; text: string }[];
}

export interface PortalEditorialTracksSection extends PortalHeadingFields {
  formation: "editorial-tracks";
  tracks: {
    title: string;
    text: string;
  }[];
}

export interface PortalCheckSplitSection extends PortalHeadingFields {
  formation: "check-split";
  items: { title: string; text: string }[];
}

export interface PortalLedgerRowsSection extends PortalHeadingFields {
  formation: "ledger-rows";
  rows: {
    idx: string;
    title: string;
    text: string;
    spec: string;
  }[];
}

export type PortalSectionData =
  | PortalBenefitsSection
  | PortalStepTableSection
  | PortalModularGeoSection
  | PortalSplitMiniGridSection
  | PortalComparisonTableSection
  | PortalStickySolutionsSection
  | PortalEditorialTracksSection
  | PortalCheckSplitSection
  | PortalLedgerRowsSection;

export interface ServicePortalConfig {
  slug: string;
  hero: {
    icon: HeroIconKind;
    kickerTop: string;
    kickerBottom: string;
    titlePrefix?: string;
    circledWord: string;
    titleSuffix: string;
    description: string;
    ctaLabel?: string;
  };
  sections: PortalSectionData[];
  bottomCta: PortalTitleSegments;
}
