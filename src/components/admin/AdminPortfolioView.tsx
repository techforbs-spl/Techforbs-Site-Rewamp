"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import "@/styles/admin-cms.css";
import Link from "next/link";
import {
  type PortfolioShowcaseCategory,
  type PortfolioShowcaseItem,
} from "@/data/siteData";
import {
  buildDefaultCaseStudyForCard,
  type PortfolioCaseStudy,
} from "@/data/portfolioCaseStudies";
import {
  getDefaultSiteCmsConfig,
  type SiteCmsConfig,
  type SiteCmsSectionKey,
} from "@/data/siteCmsDefaults";
import { DEFAULT_BLOG_PAGE_SETTINGS } from "@/data/blogTemplates";
import type { BlogPageSettings, BlogPost } from "@/data/blogPosts";
import {
  MASTER_ADMIN_EMAIL,
  getRoleDisplayLabel,
  hasAdminPermission,
  type AdminPermissionKey,
  type AdminSessionSummary,
} from "@/lib/adminPermissions";
import type { PublicAdminUser } from "@/lib/adminUsersStore";
import { useSiteCms } from "@/components/cms/SiteCmsContext";
import CaseStudyDetailsEditor from "@/components/admin/CaseStudyDetailsEditor";
import NavbarEditor from "@/components/admin/NavbarEditor";
import FooterEditor from "@/components/admin/FooterEditor";
import HomeSectionEditors from "@/components/admin/HomeSectionEditors";
import PortfolioPdfEditor, {
  type AdminPortfolioPdfState,
} from "@/components/admin/PortfolioPdfEditor";
import AdminAccountsPanel from "@/components/admin/AdminAccountsPanel";
import AdminBlogStudioPanel from "@/components/admin/AdminBlogStudioPanel";
import AdminOverviewPanel from "@/components/admin/AdminOverviewPanel";
import AdminPortfolioGridPanel from "@/components/admin/AdminPortfolioGridPanel";
import { useBlogStudioController } from "@/components/admin/useBlogStudioController";
import {
  AdminBandHeader,
  AdminCard,
  AdminField,
  AdminImageField,
  AdminStringChips,
  AdminTextArea,
  PublishTogglePill,
} from "@/components/admin/AdminSharedControls";

export interface AdminPortfolioViewProps {
  initialConfigured: boolean;
  initialDatabaseConfigured?: boolean;
  initialAuthenticated: boolean;
  initialSession?: AdminSessionSummary | null;
  initialItems: PortfolioShowcaseItem[];
  initialCaseStudies?: Record<string, PortfolioCaseStudy>;
  initialCmsConfig?: SiteCmsConfig;
  initialPortfolioPdf?: AdminPortfolioPdfState;
  initialBlogPosts?: BlogPost[];
  initialBlogSettings?: BlogPageSettings;
  initialUsers?: PublicAdminUser[];
  masterEmail?: string;
  initialSource: "mysql" | "file" | "default";
}

interface DraftCard {
  id?: string;
  brand: string;
  title: string;
  description: string;
  image: string;
  bgColor: string;
  logoSrc: string;
  logoAlt: string;
  logoMode: "white-filter" | "original";
  category: PortfolioShowcaseCategory;
  industry: string;
  deliverable: string;
  tags: string[];
  visible: boolean;
}

type ActiveTarget =
  | { kind: "overview" }
  | { kind: "navbar" }
  | { kind: "home"; sectionKey: Exclude<SiteCmsSectionKey, "navbar" | "footer"> }
  | { kind: "portfolio-grid" }
  | { kind: "portfolio-card"; cardId: string | "new" }
  | { kind: "blog" }
  | { kind: "portfolio-pdf" }
  | { kind: "footer" }
  | { kind: "accounts" }
  | { kind: "no-access" };

const HOME_SECTION_MENU: ReadonlyArray<{
  key: Exclude<SiteCmsSectionKey, "navbar" | "footer">;
  code: string;
  label: string;
}> = [
  { key: "home.hero", code: "01", label: "Hero Stage" },
  { key: "home.buildFor", code: "02", label: "Who We Build For" },
  { key: "home.brandLogos", code: "03", label: "Brand Logos (10 Brands)" },
  { key: "home.customers", code: "04", label: "Our Customers" },
  { key: "home.solutions", code: "05", label: "What We Do" },
  { key: "home.portfolio", code: "06", label: "Portfolio Section" },
  { key: "home.testimonials", code: "07", label: "Testimonials" },
  { key: "home.team", code: "08", label: "Our Team" },
  { key: "home.faq", code: "09", label: "Frequently Asked Questions" },
  { key: "home.contact", code: "10", label: "Contact Us" },
];

const CATEGORY_OPTIONS: ReadonlyArray<{
  value: PortfolioShowcaseCategory;
  label: string;
}> = [
  { value: "ecommerce", label: "E-Commerce" },
  { value: "healthcare", label: "HealthTech" },
  { value: "enterprise", label: "Fintech & SaaS" },
  { value: "experience", label: "Architecture & Mobility" },
];

type AdminThemeId = "light-blue" | "techforbs-dark" | "editorial-ivory";

const ADMIN_THEMES: ReadonlyArray<{
  id: AdminThemeId;
  name: string;
  desc: string;
  surfaceColor: string;
  accentColor: string;
}> = [
  {
    id: "light-blue",
    name: "Daylight White & Blue",
    desc: "Clean crisp white studio",
    surfaceColor: "#F4F7FB",
    accentColor: "#0077FF",
  },
  {
    id: "techforbs-dark",
    name: "TechForbs Obsidian",
    desc: "Matches live site dark + cyan",
    surfaceColor: "#101219",
    accentColor: "#00BEFF",
  },
  {
    id: "editorial-ivory",
    name: "Nordic Ivory & Indigo",
    desc: "Warm alabaster & sapphire",
    surfaceColor: "#F5F2EB",
    accentColor: "#4F46E5",
  },
];

const THEME_STORAGE_KEY = "tf_admin_studio_theme";

function subscribeAdminTheme(callback: () => void) {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener("tf-admin-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("tf-admin-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getAdminThemeSnapshot(): AdminThemeId {
  if (typeof window === "undefined") return "light-blue";
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === "techforbs-dark" || saved === "editorial-ivory"
    ? saved
    : "light-blue";
}

function getServerAdminThemeSnapshot(): AdminThemeId {
  return "light-blue";
}

function createNewCardDraft(): DraftCard {
  return {
    brand: "",
    title: "",
    description: "",
    image: "/images/portfolio/01-allmax.webp",
    bgColor: "#2F4665",
    logoSrc: "/images/clients/allmax-white.webp",
    logoAlt: "",
    logoMode: "original",
    category: "ecommerce",
    industry: "E-Commerce",
    deliverable: "Custom Engineering",
    tags: ["Shopify Plus", "Custom UX"],
    visible: true,
  };
}

function createNewStudyDraft(card: DraftCard): PortfolioCaseStudy {
  return buildDefaultCaseStudyForCard({
    id: "new-project",
    brand: card.brand || "New Client Brand",
    title: card.title || "Scalable Flagship Platform",
    description:
      card.description ||
      "Custom engineered web architecture delivering measurable speed, reliability, and conversion lift.",
    image: card.image,
    bgColor: card.bgColor,
    logoSrc: card.logoSrc,
    logoAlt: card.brand || "New Client Brand",
    logoMode: card.logoMode,
    category: card.category,
    industry: card.industry || "E-Commerce",
    deliverable: card.deliverable || "Custom Engineering",
    tags: card.tags,
  });
}

function itemToDraft(item: PortfolioShowcaseItem): DraftCard {
  return {
    id: item.id,
    brand: item.brand,
    title: item.title,
    description: item.description,
    image: item.image,
    bgColor: item.bgColor || "#13141f",
    logoSrc: item.logoSrc,
    logoAlt: item.logoAlt || item.brand,
    logoMode: item.logoMode === "original" ? "original" : "white-filter",
    category: item.category,
    industry: item.industry,
    deliverable: item.deliverable,
    tags: [...item.tags],
    visible: item.visible !== false,
  };
}

function getCmsVisibility(
  cms: SiteCmsConfig,
  sectionKey: SiteCmsSectionKey
): boolean {
  if (sectionKey === "navbar") return cms.navbar.visible;
  if (sectionKey === "footer") return cms.footer.visible;
  const subKey = sectionKey.slice(5) as keyof SiteCmsConfig["home"];
  return cms.home[subKey].visible;
}

function getSectionPayload(cms: SiteCmsConfig, sectionKey: SiteCmsSectionKey): unknown {
  if (sectionKey === "navbar") return cms.navbar;
  if (sectionKey === "footer") return cms.footer;
  const subKey = sectionKey.slice(5) as keyof SiteCmsConfig["home"];
  return cms.home[subKey];
}

function resolveFirstAllowedTarget(
  session: AdminSessionSummary | null,
  _cardItems: PortfolioShowcaseItem[]
): ActiveTarget {
  void _cardItems;
  if (!session) {
    return { kind: "overview" };
  }
  if (!session.isMaster && session.permissions.length === 0) {
    return { kind: "no-access" };
  }
  if (
    !session.isMaster &&
    session.permissions.length === 1 &&
    session.permissions[0] === "blog.manage"
  ) {
    return { kind: "blog" };
  }
  return { kind: "overview" };
}

export default function AdminPortfolioView({
  initialConfigured,
  initialDatabaseConfigured = false,
  initialAuthenticated,
  initialSession = null,
  initialItems,
  initialCaseStudies = {},
  initialCmsConfig,
  initialPortfolioPdf,
  initialBlogPosts = [],
  initialBlogSettings,
  initialUsers = [],
  masterEmail = MASTER_ADMIN_EMAIL,
  initialSource,
}: AdminPortfolioViewProps) {
  const { notifyCmsUpdated } = useSiteCms();
  const [configured] = useState(initialConfigured);
  const [databaseConfigured] = useState(initialDatabaseConfigured);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [session, setSession] = useState<AdminSessionSummary | null>(initialSession);
  const [dataSource, setDataSource] = useState<"mysql" | "file" | "default">(initialSource);

  // Login State
  const [loginEmail, setLoginEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Managed Team Accounts State (Super Admin only)
  const [teamUsers, setTeamUsers] = useState<PublicAdminUser[]>(initialUsers);

  // Saved server state + working draft state
  const seedCms = initialCmsConfig ?? getDefaultSiteCmsConfig();
  const [savedCms, setSavedCms] = useState<SiteCmsConfig>(seedCms);
  const [draftCms, setDraftCms] = useState<SiteCmsConfig>(seedCms);

  const [items, setItems] = useState<PortfolioShowcaseItem[]>(initialItems);
  const [caseStudies, setCaseStudies] = useState<Record<string, PortfolioCaseStudy>>(
    initialCaseStudies
  );

  // Navigation & Drawer
  const [activeTarget, setActiveTarget] = useState<ActiveTarget>(() =>
    resolveFirstAllowedTarget(initialSession, initialItems)
  );
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(true);
  const [portfolioDropdownOpen, setPortfolioDropdownOpen] = useState(false);
  const [blogDropdownOpen, setBlogDropdownOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [railSearch, setRailSearch] = useState("");
  const [portfolioTab, setPortfolioTab] = useState<"card" | "details">("card");

  // Portfolio Card Draft
  const firstCard = initialItems[0];
  const [cardDraft, setCardDraft] = useState<DraftCard>(() =>
    firstCard ? itemToDraft(firstCard) : createNewCardDraft()
  );
  const [studyDraft, setStudyDraft] = useState<PortfolioCaseStudy>(() =>
    firstCard
      ? initialCaseStudies[firstCard.id] ?? buildDefaultCaseStudyForCard(firstCard)
      : createNewStudyDraft(createNewCardDraft())
  );

  // Private Portfolio PDF URL State
  const defaultPdfState: AdminPortfolioPdfState = initialPortfolioPdf ?? {
    slug: "techforbs-company-profile-2026",
    displayName: "TechForbs Company Profile",
    updatedAt: new Date().toISOString(),
    fileSizeBytes: 0,
    source: "default",
  };
  const [savedPdf, setSavedPdf] = useState<AdminPortfolioPdfState>(defaultPdfState);
  const [draftPdfSlug, setDraftPdfSlug] = useState<string>(defaultPdfState.slug);
  const [draftPdfName, setDraftPdfName] = useState<string>(defaultPdfState.displayName);

  // Theme Switcher (persists cleanly in localStorage via useSyncExternalStore)
  const adminTheme = useSyncExternalStore(
    subscribeAdminTheme,
    getAdminThemeSnapshot,
    getServerAdminThemeSnapshot
  );
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeWrapRef = useRef<HTMLDivElement | null>(null);

  const selectAdminTheme = (nextTheme: AdminThemeId) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      window.dispatchEvent(new Event("tf-admin-theme-change"));
    } catch {
      // Ignore storage availability error
    }
    setThemeMenuOpen(false);
  };

  useEffect(() => {
    if (!themeMenuOpen) return;
    const onPointerDown = (ev: MouseEvent) => {
      if (themeWrapRef.current && !themeWrapRef.current.contains(ev.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setThemeMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [themeMenuOpen]);

  const activeThemeMeta =
    ADMIN_THEMES.find((t) => t.id === adminTheme) ?? ADMIN_THEMES[0];

  // Action feedback states
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setStatusBanner({ type, text });
  }, []);

  useEffect(() => {
    if (!statusBanner) return;
    const timer = window.setTimeout(() => setStatusBanner(null), 5000);
    return () => window.clearTimeout(timer);
  }, [statusBanner]);

  const blog = useBlogStudioController({
    initialPosts: initialBlogPosts,
    initialPageSettings: initialBlogSettings ?? DEFAULT_BLOG_PAGE_SETTINGS,
    onToast: showToast,
  });

  const can = useCallback(
    (perm: AdminPermissionKey) => hasAdminPermission(session, perm),
    [session]
  );

  const allowedHomeMenu = useMemo(
    () => HOME_SECTION_MENU.filter((sec) => can(sec.key)),
    [can]
  );

  const refreshAllFromServer = async (activeSession: AdminSessionSummary | null = session) => {
    const canPdf = hasAdminPermission(activeSession, "portfolio.pdf");
    const canBlog = hasAdminPermission(activeSession, "blog.manage");
    const isMaster = Boolean(activeSession?.isMaster);

    const [pfRes, cmsRes, pdfRes, usersRes] = await Promise.all([
      fetch("/api/portfolio?includeDetails=1", { cache: "no-store" }),
      fetch("/api/cms", { cache: "no-store" }),
      canPdf ? fetch("/api/admin/portfolio-pdf", { cache: "no-store" }) : Promise.resolve(null),
      isMaster ? fetch("/api/admin/users", { cache: "no-store" }) : Promise.resolve(null),
      canBlog ? blog.reloadPosts() : Promise.resolve(null),
    ]);

    let loadedItems: PortfolioShowcaseItem[] = items;
    let loadedStudies = caseStudies;
    let loadedCms = savedCms;

    if (pfRes.ok) {
      const data = (await pfRes.json()) as {
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
      };
      if (Array.isArray(data.items)) {
        loadedItems = data.items;
        setItems(data.items);
      }
      if (data.caseStudies) {
        loadedStudies = data.caseStudies;
        setCaseStudies(data.caseStudies);
      }
      if (data.source) setDataSource(data.source);
    }

    if (cmsRes.ok) {
      const cmsData = (await cmsRes.json()) as {
        ok?: boolean;
        config?: SiteCmsConfig;
        source?: "mysql" | "file" | "default";
      };
      if (cmsData.config) {
        loadedCms = cmsData.config;
        setSavedCms(cmsData.config);
        setDraftCms(cmsData.config);
      }
      if (cmsData.source) setDataSource(cmsData.source);
    }

    if (pdfRes && pdfRes.ok) {
      const pdfData = (await pdfRes.json()) as {
        ok?: boolean;
        config?: AdminPortfolioPdfState;
      };
      if (pdfData.ok && pdfData.config) {
        setSavedPdf(pdfData.config);
        setDraftPdfSlug(pdfData.config.slug);
        setDraftPdfName(pdfData.config.displayName);
      }
    }

    if (usersRes && usersRes.ok) {
      const usersData = (await usersRes.json()) as {
        ok?: boolean;
        users?: PublicAdminUser[];
      };
      if (usersData.ok && Array.isArray(usersData.users)) {
        setTeamUsers(usersData.users);
      }
    }

    if (loadedItems[0] && activeTarget.kind !== "portfolio-card") {
      setCardDraft(itemToDraft(loadedItems[0]));
      setStudyDraft(
        loadedStudies[loadedItems[0].id] ?? buildDefaultCaseStudyForCard(loadedItems[0])
      );
    }

    notifyCmsUpdated(loadedCms, loadedItems);
    return loadedItems;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authLoading) return;
    setAuthError(null);
    setAuthLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        session?: AdminSessionSummary;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.session) {
        throw new Error(data.error || "Sign in failed.");
      }

      setSession(data.session);
      setPassword("");
      const loadedItems = await refreshAllFromServer(data.session);
      setActiveTarget(resolveFirstAllowedTarget(data.session, loadedItems));
      setAuthenticated(true);
      showToast(
        "success",
        `Signed in as ${data.session.displayName} (${getRoleDisplayLabel(data.session.role)}).`
      );
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Unable to verify credentials.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    setAuthenticated(false);
    setSession(null);
    setTeamUsers([]);
    setStatusBanner(null);
  };

  const selectPortfolioCard = (
    cardId: string | "new",
    initialTab: "card" | "details" = "card"
  ) => {
    setConfirmDeleteId(null);
    setConfirmReset(false);
    setStatusBanner(null);
    setDrawerOpen(false);
    setPortfolioTab(initialTab);
    setActiveTarget({ kind: "portfolio-card", cardId });

    if (cardId === "new") {
      const fresh = createNewCardDraft();
      setCardDraft(fresh);
      setStudyDraft(createNewStudyDraft(fresh));
      return;
    }

    const found = items.find((i) => i.id === cardId);
    if (found) {
      setCardDraft(itemToDraft(found));
      setStudyDraft(caseStudies[found.id] ?? buildDefaultCaseStudyForCard(found));
    }
  };

  const selectSiteSection = (sectionKey: SiteCmsSectionKey) => {
    if (sectionKey === "navbar") {
      selectCmsTarget({ kind: "navbar" });
    } else if (sectionKey === "footer") {
      selectCmsTarget({ kind: "footer" });
    } else {
      selectCmsTarget({ kind: "home", sectionKey });
    }
  };

  const selectCmsTarget = (
    target: Exclude<ActiveTarget, { kind: "portfolio-card" }>
  ) => {
    setConfirmDeleteId(null);
    setConfirmReset(false);
    setStatusBanner(null);
    setDrawerOpen(false);
    setActiveTarget(target);
  };

  const uploadMediaAsset = async (
    file: File | undefined,
    uploadKey: string,
    applyUrl: (url: string) => void
  ) => {
    if (!file) return;
    setStatusBanner(null);
    setUploadingField(uploadKey);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/portfolio/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.url) {
        throw new Error(data.error || "Upload failed.");
      }

      applyUrl(data.url);
      showToast("success", "Image uploaded cleanly to Hostinger MySQL.");
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploadingField(null);
    }
  };

  const currentCmsSectionKey: SiteCmsSectionKey | null = useMemo(() => {
    if (activeTarget.kind === "navbar") return "navbar";
    if (activeTarget.kind === "footer") return "footer";
    if (activeTarget.kind === "home") return activeTarget.sectionKey;
    return null;
  }, [activeTarget]);

  const isDirty = useMemo(() => {
    if (currentCmsSectionKey) {
      return (
        JSON.stringify(getSectionPayload(draftCms, currentCmsSectionKey)) !==
        JSON.stringify(getSectionPayload(savedCms, currentCmsSectionKey))
      );
    }
    if (activeTarget.kind === "portfolio-card") {
      if (activeTarget.cardId === "new") return true;
      const origItem = items.find((i) => i.id === activeTarget.cardId);
      if (!origItem) return false;
      const origStudy =
        caseStudies[origItem.id] ?? buildDefaultCaseStudyForCard(origItem);
      return (
        JSON.stringify(cardDraft) !== JSON.stringify(itemToDraft(origItem)) ||
        JSON.stringify(studyDraft) !== JSON.stringify(origStudy)
      );
    }
    if (activeTarget.kind === "portfolio-pdf") {
      return (
        draftPdfSlug.trim() !== savedPdf.slug ||
        draftPdfName.trim() !== savedPdf.displayName
      );
    }
    return false;
  }, [
    activeTarget,
    cardDraft,
    caseStudies,
    currentCmsSectionKey,
    draftCms,
    draftPdfName,
    draftPdfSlug,
    items,
    savedCms,
    savedPdf.displayName,
    savedPdf.slug,
    studyDraft,
  ]);

  const handleSaveCmsSection = async () => {
    if (!currentCmsSectionKey || saving) return;
    setSaving(true);
    setStatusBanner(null);

    try {
      const payload = getSectionPayload(draftCms, currentCmsSectionKey);
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sectionKey: currentCmsSectionKey, payload }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        config?: SiteCmsConfig;
        source?: "mysql" | "file" | "default";
        error?: string;
      };
      if (!res.ok || !data.ok || !data.config) {
        throw new Error(data.error || "Unable to save section changes.");
      }

      setSavedCms(data.config);
      setDraftCms(data.config);
      if (data.source) setDataSource(data.source);
      notifyCmsUpdated(data.config, items);
      showToast("success", "Changes saved and published live across the site.");
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to save section.");
    } finally {
      setSaving(false);
    }
  };

  const handleDiscardChanges = () => {
    if (currentCmsSectionKey) {
      setDraftCms(savedCms);
      showToast("success", "Unsaved draft changes discarded.");
      return;
    }
    if (activeTarget.kind === "portfolio-card") {
      selectPortfolioCard(activeTarget.cardId);
      showToast("success", "Reverted card changes.");
      return;
    }
    if (activeTarget.kind === "portfolio-pdf") {
      setDraftPdfSlug(savedPdf.slug);
      setDraftPdfName(savedPdf.displayName);
      showToast("success", "Reverted PDF URL changes.");
    }
  };

  const handleSavePortfolioPdf = async () => {
    if (saving || activeTarget.kind !== "portfolio-pdf") return;
    setSaving(true);
    setStatusBanner(null);

    try {
      const res = await fetch("/api/admin/portfolio-pdf", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: draftPdfSlug,
          displayName: draftPdfName,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        config?: AdminPortfolioPdfState;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.config) {
        throw new Error(data.error || "Unable to update private Portfolio PDF URL.");
      }
      setSavedPdf(data.config);
      setDraftPdfSlug(data.config.slug);
      setDraftPdfName(data.config.displayName);
      showToast(
        "success",
        `Portfolio PDF URL updated to /${data.config.slug}. Old links now return 404.`
      );
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save Portfolio PDF URL."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResetCmsSection = async () => {
    if (!currentCmsSectionKey || saving) return;
    setSaving(true);
    setConfirmReset(false);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", sectionKey: currentCmsSectionKey }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        config?: SiteCmsConfig;
        source?: "mysql" | "file" | "default";
        error?: string;
      };
      if (!res.ok || !data.ok || !data.config) {
        throw new Error(data.error || "Unable to reset section.");
      }
      setSavedCms(data.config);
      setDraftCms(data.config);
      if (data.source) setDataSource(data.source);
      notifyCmsUpdated(data.config, items);
      showToast("success", "Section restored to defaults and synced live.");
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Reset failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleSavePortfolioCard = async () => {
    if (saving || activeTarget.kind !== "portfolio-card") return;
    if (
      !cardDraft.brand.trim() ||
      !cardDraft.title.trim() ||
      !cardDraft.description.trim() ||
      !cardDraft.industry.trim() ||
      !cardDraft.deliverable.trim() ||
      !cardDraft.image.trim() ||
      !cardDraft.logoSrc.trim() ||
      cardDraft.tags.length === 0
    ) {
      showToast(
        "error",
        "Please complete Brand, Title, Description, Industry, Deliverable, Images, and Tags under Portfolio Page Card Details."
      );
      return;
    }

    setSaving(true);
    setStatusBanner(null);

    try {
      const isCreate = activeTarget.cardId === "new";
      const url = isCreate
        ? "/api/portfolio"
        : `/api/portfolio/${encodeURIComponent(cardDraft.id || activeTarget.cardId)}`;
      const method = isCreate ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...cardDraft,
          logoAlt: cardDraft.logoAlt.trim() || cardDraft.brand.trim(),
          caseStudy: {
            ...studyDraft,
            brand: cardDraft.brand.trim(),
            industry: cardDraft.industry.trim(),
            bgColor: cardDraft.bgColor,
            tags: cardDraft.tags,
          },
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        item?: PortfolioShowcaseItem;
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
        error?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to save portfolio card.");
      }

      const nextItems = data.items ?? items;
      const nextStudies = data.caseStudies ?? caseStudies;
      setItems(nextItems);
      setCaseStudies(nextStudies);
      if (data.source) setDataSource(data.source);

      if (data.item) {
        setActiveTarget({ kind: "portfolio-card", cardId: data.item.id });
        setCardDraft(itemToDraft(data.item));
        setStudyDraft(
          nextStudies[data.item.id] ?? buildDefaultCaseStudyForCard(data.item)
        );
      }

      notifyCmsUpdated(savedCms, nextItems);
      showToast(
        "success",
        isCreate
          ? "New portfolio card and details page created and published live!"
          : "Portfolio card & More Details page saved and synced live!"
      );
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to save card.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePortfolioCard = async (cardId: string) => {
    if (saving) return;
    setSaving(true);
    setConfirmDeleteId(null);

    try {
      const res = await fetch(`/api/portfolio/${encodeURIComponent(cardId)}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        items?: PortfolioShowcaseItem[];
        caseStudies?: Record<string, PortfolioCaseStudy>;
        source?: "mysql" | "file" | "default";
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to delete portfolio card.");
      }

      const nextItems = data.items ?? items.filter((i) => i.id !== cardId);
      const nextStudies = data.caseStudies ?? caseStudies;
      setItems(nextItems);
      setCaseStudies(nextStudies);
      if (data.source) setDataSource(data.source);

      if (nextItems[0]) {
        selectPortfolioCard(nextItems[0].id);
      } else {
        selectPortfolioCard("new");
      }

      notifyCmsUpdated(savedCms, nextItems);
      showToast("success", "Portfolio card deleted cleanly.");
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setSaving(false);
    }
  };

  const headerMeta = useMemo(() => {
    if (activeTarget.kind === "overview") {
      return {
        crumb: "TechForbs Studio / Command Center",
        title: "Admin Workspace Overview",
        visible: true,
        setVisible: () => undefined,
      };
    }
    if (activeTarget.kind === "portfolio-grid") {
      return {
        crumb: "Portfolio / All Showcase Projects",
        title: "Portfolio Cards & Case Studies",
        visible: true,
        setVisible: () => undefined,
      };
    }
    if (activeTarget.kind === "navbar") {
      return {
        crumb: "Global Chrome / Header",
        title: "Navbar Navigation & CTA",
        visible: draftCms.navbar.visible,
        setVisible: (visible: boolean) =>
          setDraftCms((prev) => ({ ...prev, navbar: { ...prev.navbar, visible } })),
      };
    }
    if (activeTarget.kind === "footer") {
      return {
        crumb: "Global Chrome / Footer",
        title: "Footer Columns & Legal Info",
        visible: draftCms.footer.visible,
        setVisible: (visible: boolean) =>
          setDraftCms((prev) => ({ ...prev, footer: { ...prev.footer, visible } })),
      };
    }
    if (activeTarget.kind === "home") {
      const info = HOME_SECTION_MENU.find((s) => s.key === activeTarget.sectionKey)!;
      const subKey = activeTarget.sectionKey.slice(5) as keyof SiteCmsConfig["home"];
      return {
        crumb: `Home Page / Section ${info.code}`,
        title: info.label,
        visible: draftCms.home[subKey].visible,
        setVisible: (visible: boolean) =>
          setDraftCms((prev) => ({
            ...prev,
            home: {
              ...prev.home,
              [subKey]: { ...prev.home[subKey], visible },
            },
          })),
      };
    }
    if (activeTarget.kind === "portfolio-pdf") {
      return {
        crumb: "Private Client Deck / Portfolio PDF URL",
        title: "Portfolio PDF Private Link",
        visible: false,
        setVisible: () => undefined,
      };
    }
    if (activeTarget.kind === "accounts") {
      return {
        crumb: "Super Admin · Security & Access Control",
        title: "Team Accounts & Role Permissions",
        visible: true,
        setVisible: () => undefined,
      };
    }
    if (activeTarget.kind === "no-access") {
      return {
        crumb: "Account Status",
        title: "No Modules Assigned",
        visible: false,
        setVisible: () => undefined,
      };
    }
    if (activeTarget.kind === "blog") {
      return {
        crumb: `TechForbs Blog Manager · ${
          blog.mode === "directory"
            ? "All Articles Overview"
            : blog.mode === "auto-generate"
              ? "Global Source Auto-Generator"
              : blog.editingOriginalSlug
                ? `Editing /blog/${blog.editingOriginalSlug}`
                : "New Article Draft"
        }`,
        title:
          blog.mode === "directory"
            ? "Manage & Publish Blog Articles"
            : blog.mode === "auto-generate"
              ? "Auto-Generate Researched Blog Article"
              : blog.draft.title.trim() || "Write a New Blog Article",
        visible: (blog.draft.status ?? "published") === "published",
        setVisible: (pub: boolean) =>
          blog.updateDraftField("status", pub ? "published" : "draft"),
      };
    }
    const isNew = activeTarget.cardId === "new";
    return {
      crumb: isNew ? "Portfolio Page / Create Card" : `Portfolio Page / ${cardDraft.brand || "Brand Card"}`,
      title: isNew
        ? "Create New Portfolio Card & Case Study"
        : `${cardDraft.brand || "Portfolio Brand"}`,
      visible: cardDraft.visible,
      setVisible: (visible: boolean) => setCardDraft((prev) => ({ ...prev, visible })),
    };
  }, [activeTarget, blog, cardDraft, draftCms]);

  // ---------------------------------------------------------------------------
  // AUTHENTICATION SCREEN (Exclusive Palette)
  // ---------------------------------------------------------------------------
  if (!authenticated) {
    return (
      <div className="tf-admin-shell" data-admin-theme={adminTheme}>
        <div className="tf-adm-login-wrap">
          <div className="tf-adm-login-card">
            <span className="tf-adm-login-badge">
              <span className="tf-adm-db-dot" />
              TechForbs Unified Studio
            </span>

            <h1 className="tf-adm-login-title">Sign In to Admin Panel</h1>
            <p className="tf-adm-login-sub">
              Manage Website Sections, Portfolio, Blog Posts, and Role-Based Team Accounts from one unified studio.
            </p>

            {!configured && (
              <div className="tf-adm-banner is-error" style={{ marginBottom: "16px" }}>
                Admin password is not configured (`ADMIN_PASSWORD` missing).
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              <div className="tf-adm-field">
                <label className="tf-adm-label" htmlFor="adm-login-email">
                  Account ID / Email
                </label>
                <input
                  id="adm-login-email"
                  type="text"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@techforbs.com or team account ID"
                  className="tf-adm-input"
                  autoComplete="username"
                  autoFocus
                />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                  <span className="tf-adm-hint">
                    Super Admin ID: <strong>{masterEmail}</strong>
                  </span>
                  <button
                    type="button"
                    className="tf-adm-btn-ghost tf-adm-is-sm"
                    onClick={() => setLoginEmail(masterEmail)}
                  >
                    Fill Super Admin ID
                  </button>
                </div>
              </div>

              <div className="tf-adm-field">
                <label className="tf-adm-label" htmlFor="adm-login-password">
                  Password
                </label>
                <div className="tf-adm-pw-wrap">
                  <input
                    id="adm-login-password"
                    type={showLoginPw ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter account password"
                    className="tf-adm-input"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="tf-adm-pw-toggle"
                    onClick={() => setShowLoginPw((prev) => !prev)}
                  >
                    {showLoginPw ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="tf-adm-banner is-error" role="alert">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading || !configured}
                className="tf-adm-btn-primary"
                style={{ width: "100%", padding: "11px 16px" }}
              >
                {authLoading ? "Verifying Session..." : "Sign In to Unified Studio →"}
              </button>
            </form>

            <div style={{ marginTop: "20px", textAlign: "center" }}>
              <Link href="/" className="tf-adm-login-back">
                ← Return to TechForbs Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // AUTHENTICATED ADMIN WORKSPACE
  // ---------------------------------------------------------------------------
  return (
    <div className="tf-admin-shell" data-admin-theme={adminTheme}>
      <div className="tf-adm-layout">
        {/* Mobile Backdrop */}
        <div
          className={`tf-adm-drawer-backdrop ${drawerOpen ? "is-open" : ""}`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />

        {/* LEFT SIDEBAR RAIL */}
        <aside className={`tf-adm-sidebar ${drawerOpen ? "is-open" : ""}`}>
          <div className="tf-adm-brand-bar" ref={themeWrapRef}>
            <div className="tf-adm-brand-lockup">
              <div className="tf-adm-brand-mark">TF</div>
              <div>
                <div className="tf-adm-brand-name">TechForbs</div>
                <div className="tf-adm-brand-role">Command Studio</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-expanded={themeMenuOpen}
              aria-haspopup="menu"
              aria-label="Switch Admin Panel Theme"
              className="tf-adm-theme-trigger"
              title={`Theme: ${activeThemeMeta.name}`}
            >
              <span className="tf-adm-theme-swatches" aria-hidden="true">
                <span
                  className="tf-adm-theme-dot"
                  style={{ backgroundColor: activeThemeMeta.surfaceColor }}
                />
                <span
                  className="tf-adm-theme-dot"
                  style={{ backgroundColor: activeThemeMeta.accentColor }}
                />
              </span>
              <span>Theme</span>
              <svg width="11" height="11" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" />
              </svg>
            </button>

            {themeMenuOpen && (
              <div className="tf-adm-theme-menu" role="menu" aria-label="Admin Studio Themes">
                <div className="tf-adm-theme-menu-head">Select Workspace Theme</div>
                {ADMIN_THEMES.map((themeOpt) => {
                  const selected = themeOpt.id === adminTheme;
                  return (
                    <button
                      key={themeOpt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => selectAdminTheme(themeOpt.id)}
                      className={`tf-adm-theme-opt ${selected ? "is-selected" : ""}`}
                    >
                      <span className="tf-adm-theme-opt-left">
                        <span
                          className="tf-adm-theme-preview"
                          style={{ backgroundColor: themeOpt.surfaceColor }}
                        >
                          <span
                            className="tf-adm-theme-preview-accent"
                            style={{ backgroundColor: themeOpt.accentColor }}
                          />
                        </span>
                        <span>
                          <div className="tf-adm-theme-opt-title">{themeOpt.name}</div>
                          <div className="tf-adm-theme-opt-desc">{themeOpt.desc}</div>
                        </span>
                      </span>
                      {selected && (
                        <span className="tf-adm-theme-check" aria-hidden="true">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="tf-adm-rail-search">
            <div className="tf-adm-rail-search-wrap">
              <svg className="tf-adm-rail-search-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={railSearch}
                onChange={(e) => setRailSearch(e.target.value)}
                placeholder="Quick find section or tool..."
                aria-label="Quick find in studio sidebar"
                className="tf-adm-rail-search-input"
              />
            </div>
          </div>

          <nav className="tf-adm-rail-nav" aria-label="Studio Navigation">
            {activeTarget.kind !== "no-access" && (
              <button
                type="button"
                onClick={() => selectCmsTarget({ kind: "overview" })}
                className={`tf-adm-rail-btn ${activeTarget.kind === "overview" ? "is-active" : ""}`}
              >
                <span className="tf-adm-rail-btn-left">
                  <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="9" rx="1.5" />
                    <rect x="14" y="3" width="7" height="5" rx="1.5" />
                    <rect x="14" y="12" width="7" height="9" rx="1.5" />
                    <rect x="3" y="16" width="7" height="5" rx="1.5" />
                  </svg>
                  <span>Dashboard</span>
                </span>
              </button>
            )}

            {(can("navbar") || allowedHomeMenu.length > 0 || can("footer")) && (
              <>
                <div className="tf-adm-rail-label">Website Content</div>

                <button
                  type="button"
                  onClick={() => setHomeDropdownOpen((o) => !o)}
                  className={`tf-adm-rail-btn ${
                    activeTarget.kind === "home" ||
                    activeTarget.kind === "navbar" ||
                    activeTarget.kind === "footer"
                      ? "is-active"
                      : ""
                  }`}
                  aria-expanded={homeDropdownOpen}
                >
                  <span className="tf-adm-rail-btn-left">
                    <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
                    </svg>
                    <span>Site Pages &amp; Sections</span>
                  </span>
                  <svg
                    className={`tf-adm-chevron ${homeDropdownOpen || railSearch.trim() ? "is-open" : ""}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" />
                  </svg>
                </button>

                {(homeDropdownOpen || railSearch.trim().length > 0) && (
                  <div className="tf-adm-rail-sublist">
                    {can("navbar") &&
                      ("navbar header".includes(railSearch.trim().toLowerCase()) ||
                        !railSearch.trim()) && (
                        <button
                          type="button"
                          onClick={() => selectCmsTarget({ kind: "navbar" })}
                          className={`tf-adm-rail-subbtn ${
                            activeTarget.kind === "navbar" ? "is-active" : ""
                          }`}
                        >
                          <span className="tf-adm-subbtn-label">Navbar Header</span>
                          <span
                            className={`tf-adm-vis-dot ${!draftCms.navbar.visible ? "is-hidden" : ""}`}
                          />
                        </button>
                      )}

                    {allowedHomeMenu
                      .filter(
                        (sec) =>
                          !railSearch.trim() ||
                          `${sec.code} ${sec.label}`
                            .toLowerCase()
                            .includes(railSearch.trim().toLowerCase())
                      )
                      .map((sec) => {
                        const active =
                          activeTarget.kind === "home" && activeTarget.sectionKey === sec.key;
                        const vis = getCmsVisibility(draftCms, sec.key);
                        return (
                          <button
                            key={sec.key}
                            type="button"
                            onClick={() => selectCmsTarget({ kind: "home", sectionKey: sec.key })}
                            className={`tf-adm-rail-subbtn ${active ? "is-active" : ""}`}
                          >
                            <span className="tf-adm-subbtn-label">
                              {sec.code} · {sec.label}
                            </span>
                            <span className={`tf-adm-vis-dot ${!vis ? "is-hidden" : ""}`} />
                          </button>
                        );
                      })}

                    {can("footer") &&
                      ("footer legal".includes(railSearch.trim().toLowerCase()) ||
                        !railSearch.trim()) && (
                        <button
                          type="button"
                          onClick={() => selectCmsTarget({ kind: "footer" })}
                          className={`tf-adm-rail-subbtn ${
                            activeTarget.kind === "footer" ? "is-active" : ""
                          }`}
                        >
                          <span className="tf-adm-subbtn-label">Footer Section</span>
                          <span
                            className={`tf-adm-vis-dot ${!draftCms.footer.visible ? "is-hidden" : ""}`}
                          />
                        </button>
                      )}
                  </div>
                )}
              </>
            )}

            {(can("portfolio.manage") || can("blog.manage")) && (
              <div className="tf-adm-rail-label">Publishing Modules</div>
            )}

            {can("portfolio.manage") && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    selectCmsTarget({ kind: "portfolio-grid" });
                    setPortfolioDropdownOpen(true);
                  }}
                  className={`tf-adm-rail-btn ${
                    activeTarget.kind === "portfolio-grid" ||
                    activeTarget.kind === "portfolio-card"
                      ? "is-active"
                      : ""
                  }`}
                >
                  <span className="tf-adm-rail-btn-left">
                    <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <path d="M3 10h18M9 10v10" />
                    </svg>
                    <span>Portfolio</span>
                  </span>
                  <span className="tf-wp-count-pill">{items.length}</span>
                </button>

                {(portfolioDropdownOpen || railSearch.trim().length > 0) && (
                  <div className="tf-adm-rail-sublist">
                    <button
                      type="button"
                      onClick={() => selectCmsTarget({ kind: "portfolio-grid" })}
                      className={`tf-adm-rail-subbtn ${
                        activeTarget.kind === "portfolio-grid" ? "is-active" : ""
                      }`}
                    >
                      <span>All Brand Cards</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => selectPortfolioCard("new", "card")}
                      className={`tf-adm-rail-subbtn ${
                        activeTarget.kind === "portfolio-card" && activeTarget.cardId === "new"
                          ? "is-active"
                          : ""
                      }`}
                    >
                      <span>+ Add New Brand</span>
                    </button>
                    {railSearch.trim() &&
                      items
                        .filter((i) =>
                          i.brand.toLowerCase().includes(railSearch.trim().toLowerCase())
                        )
                        .map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectPortfolioCard(item.id, "card")}
                            className={`tf-adm-rail-subbtn ${
                              activeTarget.kind === "portfolio-card" &&
                              activeTarget.cardId === item.id
                                ? "is-active"
                                : ""
                            }`}
                          >
                            <span className="tf-adm-subbtn-label">{item.brand}</span>
                          </button>
                        ))}
                  </div>
                )}
              </>
            )}

            {can("blog.manage") && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    selectCmsTarget({ kind: "blog" });
                    blog.openDirectory();
                    setBlogDropdownOpen(true);
                  }}
                  className={`tf-adm-rail-btn ${activeTarget.kind === "blog" ? "is-active" : ""}`}
                >
                  <span className="tf-adm-rail-btn-left">
                    <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 6h16M4 12h16M4 18h10" />
                    </svg>
                    <span>Blog Studio</span>
                  </span>
                  <span className="tf-wp-count-pill">{blog.postStats.total}</span>
                </button>

                {(blogDropdownOpen || railSearch.trim().length > 0) && (
                  <div className="tf-adm-rail-sublist">
                    <button
                      type="button"
                      onClick={() => {
                        selectCmsTarget({ kind: "blog" });
                        blog.openDirectory();
                      }}
                      className={`tf-adm-rail-subbtn ${
                        activeTarget.kind === "blog" && blog.mode === "directory"
                          ? "is-active"
                          : ""
                      }`}
                    >
                      <span>All Blog Posts</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        selectCmsTarget({ kind: "blog" });
                        blog.openAutoGenerateWizard();
                      }}
                      className={`tf-adm-rail-subbtn ${
                        activeTarget.kind === "blog" && blog.mode === "auto-generate"
                          ? "is-active"
                          : ""
                      }`}
                    >
                      <span>✨ Auto Generate</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        selectCmsTarget({ kind: "blog" });
                        blog.openNewPostEditor();
                      }}
                      className={`tf-adm-rail-subbtn ${
                        activeTarget.kind === "blog" &&
                        blog.mode === "editor" &&
                        blog.editingOriginalSlug === null
                          ? "is-active"
                          : ""
                      }`}
                    >
                      <span>+ Write New Article</span>
                    </button>
                    {railSearch.trim() &&
                      blog.posts
                        .filter((p) =>
                          p.title.toLowerCase().includes(railSearch.trim().toLowerCase())
                        )
                        .map((post) => (
                          <button
                            key={post.slug}
                            type="button"
                            onClick={() => {
                              selectCmsTarget({ kind: "blog" });
                              blog.openExistingPostEditor(post);
                            }}
                            className={`tf-adm-rail-subbtn ${
                              activeTarget.kind === "blog" &&
                              blog.mode === "editor" &&
                              blog.editingOriginalSlug === post.slug
                                ? "is-active"
                                : ""
                            }`}
                          >
                            <span className="tf-adm-subbtn-label">{post.title}</span>
                          </button>
                        ))}
                  </div>
                )}
              </>
            )}

            {(can("portfolio.pdf") || session?.isMaster) && (
              <div className="tf-adm-rail-label">Settings &amp; Security</div>
            )}

            {can("portfolio.pdf") && (
              <button
                type="button"
                onClick={() => selectCmsTarget({ kind: "portfolio-pdf" })}
                className={`tf-adm-rail-btn ${activeTarget.kind === "portfolio-pdf" ? "is-active" : ""}`}
              >
                <span className="tf-adm-rail-btn-left">
                  <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  <span>Private PDF Vault</span>
                </span>
              </button>
            )}

            {session?.isMaster && (
              <button
                type="button"
                onClick={() => selectCmsTarget({ kind: "accounts" })}
                className={`tf-adm-rail-btn ${activeTarget.kind === "accounts" ? "is-active" : ""}`}
              >
                <span className="tf-adm-rail-btn-left">
                  <svg className="tf-adm-group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span>Accounts &amp; Roles</span>
                </span>
                <span className="tf-wp-count-pill">{teamUsers.length + 1}</span>
              </button>
            )}
          </nav>

          <div className="tf-adm-rail-footer">
            {session && (
              <div className="tf-adm-user-pill" title={`Signed in as ${session.email}`}>
                <div style={{ minWidth: 0 }}>
                  <div className="tf-adm-user-id">{session.displayName}</div>
                  <div className="tf-adm-user-sub">{session.email}</div>
                </div>
                <span className="tf-adm-role-pill">{getRoleDisplayLabel(session.role)}</span>
              </div>
            )}

            <div className="tf-adm-rail-foot-btns">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="tf-adm-btn-brass tf-adm-is-sm"
              >
                Live Site ↗
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="tf-adm-btn-secondary tf-adm-is-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* RIGHT FOCUSED CANVAS (Airy Light White & Blue Workspace) */}
        <main className="tf-adm-main">
          <header className="tf-adm-topbar">
            <div className="tf-adm-topbar-left">
              <button
                type="button"
                className="tf-adm-mobile-menu-btn"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open section navigation"
              >
                ☰
              </button>
              <div>
                <div className="tf-adm-crumb">{headerMeta.crumb}</div>
                <h1 className="tf-adm-page-title">{headerMeta.title}</h1>
              </div>
            </div>

            <div className="tf-adm-topbar-actions">
              {activeTarget.kind === "blog" ? (
                blog.mode === "directory" ? (
                  <>
                    <a
                      href="/blog"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tf-adm-btn-secondary"
                    >
                      Open Public /blog ↗
                    </a>
                    <button
                      type="button"
                      className="tf-adm-btn-secondary"
                      onClick={blog.openAutoGenerateWizard}
                    >
                      ✨ Auto Generate Post
                    </button>
                    <button
                      type="button"
                      className="tf-adm-btn-primary"
                      onClick={blog.openNewPostEditor}
                    >
                      + Write New Article
                    </button>
                  </>
                ) : blog.mode === "auto-generate" ? (
                  <button
                    type="button"
                    className="tf-adm-btn-ghost"
                    onClick={blog.openDirectory}
                  >
                    ← Back to All Posts
                  </button>
                ) : (
                  <>
                    <PublishTogglePill
                      visible={(blog.draft.status ?? "published") === "published"}
                      onChange={(pub) =>
                        blog.updateDraftField("status", pub ? "published" : "draft")
                      }
                      publishedLabel="Published Live"
                      hiddenLabel="Saved as Draft"
                    />

                    {blog.editingOriginalSlug && (
                      <a
                        href={
                          (blog.draft.status ?? "published") === "draft"
                            ? `/blog/${blog.editingOriginalSlug}?preview=1`
                            : `/blog/${blog.editingOriginalSlug}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tf-adm-btn-secondary"
                      >
                        {(blog.draft.status ?? "published") === "draft"
                          ? "Preview Draft ↗"
                          : "View Live ↗"}
                      </a>
                    )}

                    <button
                      type="button"
                      className="tf-adm-btn-ghost"
                      onClick={blog.handleDiscardEdits}
                      disabled={blog.saving}
                    >
                      {blog.editingOriginalSlug ? "Back to Posts" : "Cancel"}
                    </button>

                    {blog.editingOriginalSlug &&
                      (blog.confirmDeleteSlug === blog.editingOriginalSlug ? (
                        <div style={{ display: "inline-flex", gap: "6px" }}>
                          <button
                            type="button"
                            className="tf-adm-btn-danger"
                            disabled={blog.saving}
                            onClick={() => blog.handleDeletePost(blog.editingOriginalSlug!)}
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            className="tf-adm-btn-ghost"
                            onClick={() => blog.setConfirmDeleteSlug(null)}
                          >
                            Keep
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="tf-adm-btn-danger"
                          disabled={blog.saving}
                          onClick={() => blog.setConfirmDeleteSlug(blog.editingOriginalSlug)}
                        >
                          Delete
                        </button>
                      ))}

                    <button
                      type="button"
                      className="tf-adm-btn-primary"
                      disabled={blog.saving}
                      onClick={() => blog.handleSavePost()}
                    >
                      {blog.saving
                        ? "Saving…"
                        : (blog.draft.status ?? "published") === "draft"
                          ? "Save Draft"
                          : blog.editingOriginalSlug
                            ? "Update Live Article"
                            : "Publish Live Article"}
                    </button>
                  </>
                )
              ) : activeTarget.kind === "overview" ||
                activeTarget.kind === "accounts" ||
                activeTarget.kind === "no-access" ? (
                <Link
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tf-adm-btn-brass"
                >
                  Open Live Site ↗
                </Link>
              ) : activeTarget.kind === "portfolio-grid" ? (
                <>
                  <Link
                    href="/portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tf-adm-btn-secondary"
                  >
                    Live /portfolio ↗
                  </Link>
                  <button
                    type="button"
                    className="tf-adm-btn-primary"
                    onClick={() => selectPortfolioCard("new", "card")}
                  >
                    + Add New Brand Card
                  </button>
                </>
              ) : (
                <>
                  {activeTarget.kind === "portfolio-pdf" ? (
                    <span
                      style={{
                        fontSize: "11.5px",
                        fontWeight: 600,
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "var(--adm-blue-tint)",
                        color: "var(--adm-blue-strong)",
                        border: "1px solid var(--adm-border-blue)",
                      }}
                    >
                      Unlisted · noindex
                    </span>
                  ) : (
                    <PublishTogglePill
                      visible={headerMeta.visible}
                      onChange={headerMeta.setVisible}
                      publishedLabel="Published"
                      hiddenLabel="Hidden"
                    />
                  )}

                  {currentCmsSectionKey && (
                    confirmReset ? (
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          type="button"
                          onClick={handleResetCmsSection}
                          className="tf-adm-btn-danger tf-adm-is-sm"
                        >
                          Confirm Reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="tf-adm-btn-ghost tf-adm-is-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="tf-adm-btn-ghost tf-adm-is-sm"
                      >
                        Reset Default
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={saving}
                    onClick={
                      activeTarget.kind === "portfolio-card"
                        ? handleSavePortfolioCard
                        : activeTarget.kind === "portfolio-pdf"
                        ? handleSavePortfolioPdf
                        : handleSaveCmsSection
                    }
                    className="tf-adm-btn-primary"
                  >
                    {saving
                      ? "Saving..."
                      : activeTarget.kind === "portfolio-card"
                      ? activeTarget.cardId === "new"
                        ? "Create & Publish Card"
                        : "Save Card & Details"
                      : activeTarget.kind === "portfolio-pdf"
                      ? "Rotate PDF URL"
                      : "Save & Publish Live"}
                  </button>
                </>
              )}
            </div>
          </header>

          <div className="tf-adm-canvas">
            {activeTarget.kind === "overview" && (
              <AdminOverviewPanel
                session={session}
                cms={draftCms}
                portfolioItems={items}
                blogStats={blog.postStats}
                usersCount={teamUsers.length}
                dataSource={dataSource}
                databaseConfigured={databaseConfigured}
                searchQuery={railSearch}
                onSearchQueryChange={setRailSearch}
                onOpenSection={selectSiteSection}
                onOpenPortfolioGrid={() => selectCmsTarget({ kind: "portfolio-grid" })}
                onOpenPortfolioCard={(id) => selectPortfolioCard(id, "card")}
                onOpenBlog={(m) => {
                  selectCmsTarget({ kind: "blog" });
                  if (m === "auto-generate") blog.openAutoGenerateWizard();
                  else if (m === "editor") blog.openNewPostEditor();
                  else blog.openDirectory();
                }}
                onOpenPdfVault={() => selectCmsTarget({ kind: "portfolio-pdf" })}
                onOpenAccounts={() => selectCmsTarget({ kind: "accounts" })}
              />
            )}

            {activeTarget.kind === "portfolio-grid" && can("portfolio.manage") && (
              <AdminPortfolioGridPanel
                items={items}
                onSelectCard={(cardId, tab) => selectPortfolioCard(cardId, tab)}
              />
            )}

            {(activeTarget.kind === "navbar" ||
              activeTarget.kind === "home" ||
              activeTarget.kind === "footer") && (
              <div className="tf-adm-section-strip" role="navigation" aria-label="Quick section switcher">
                {can("navbar") && (
                  <button
                    type="button"
                    onClick={() => selectSiteSection("navbar")}
                    className={`tf-adm-strip-pill ${activeTarget.kind === "navbar" ? "is-active" : ""}`}
                  >
                    <span>Navbar</span>
                    <span className={`tf-adm-vis-dot ${!draftCms.navbar.visible ? "is-hidden" : ""}`} />
                  </button>
                )}
                {allowedHomeMenu.map((sec) => {
                  const active =
                    activeTarget.kind === "home" && activeTarget.sectionKey === sec.key;
                  const vis = getCmsVisibility(draftCms, sec.key);
                  return (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => selectSiteSection(sec.key)}
                      className={`tf-adm-strip-pill ${active ? "is-active" : ""}`}
                    >
                      <span>{sec.code} · {sec.label}</span>
                      <span className={`tf-adm-vis-dot ${!vis ? "is-hidden" : ""}`} />
                    </button>
                  );
                })}
                {can("footer") && (
                  <button
                    type="button"
                    onClick={() => selectSiteSection("footer")}
                    className={`tf-adm-strip-pill ${activeTarget.kind === "footer" ? "is-active" : ""}`}
                  >
                    <span>Footer</span>
                    <span className={`tf-adm-vis-dot ${!draftCms.footer.visible ? "is-hidden" : ""}`} />
                  </button>
                )}
              </div>
            )}

            {activeTarget.kind === "accounts" && session?.isMaster && (
              <AdminAccountsPanel
                masterEmail={masterEmail}
                users={teamUsers}
                onUsersUpdated={(nextUsers, nextSource) => {
                  setTeamUsers(nextUsers);
                  if (nextSource) setDataSource(nextSource);
                }}
                onToast={showToast}
              />
            )}

            {activeTarget.kind === "blog" && can("blog.manage") && (
              <AdminBlogStudioPanel blog={blog} />
            )}

            {activeTarget.kind === "no-access" && (
              <AdminCard
                title="No Sections Assigned Yet"
                subtitle="Your account is active, but no sections or modules have been assigned to your role yet."
              >
                <p className="tf-adm-hint" style={{ margin: 0 }}>
                  Ask the Master Administrator (<strong>{masterEmail}</strong>) to enable page or
                  section permissions under <strong>Accounts &amp; Roles</strong> for{" "}
                  <strong>{session?.email}</strong>.
                </p>
              </AdminCard>
            )}

            {activeTarget.kind === "navbar" && (
              <NavbarEditor
                value={draftCms.navbar}
                onChange={(navbar) => setDraftCms((prev) => ({ ...prev, navbar }))}
                uploadingKey={uploadingField}
                onUploadAsset={uploadMediaAsset}
              />
            )}

            {activeTarget.kind === "footer" && (
              <FooterEditor
                value={draftCms.footer}
                onChange={(footer) => setDraftCms((prev) => ({ ...prev, footer }))}
                uploadingKey={uploadingField}
                onUploadAsset={uploadMediaAsset}
              />
            )}

            {activeTarget.kind === "portfolio-pdf" && (
              <PortfolioPdfEditor
                savedConfig={savedPdf}
                draftSlug={draftPdfSlug}
                draftDisplayName={draftPdfName}
                saving={saving}
                onChangeSlug={setDraftPdfSlug}
                onChangeDisplayName={setDraftPdfName}
                onSave={handleSavePortfolioPdf}
              />
            )}

            {activeTarget.kind === "home" && (
              <HomeSectionEditors
                sectionKey={activeTarget.sectionKey}
                home={draftCms.home}
                onChange={(home) => setDraftCms((prev) => ({ ...prev, home }))}
                uploadingKey={uploadingField}
                onUploadAsset={uploadMediaAsset}
                onJumpToPortfolio={() => {
                  setPortfolioDropdownOpen(true);
                  if (items[0]) {
                    selectPortfolioCard(items[0].id);
                  } else {
                    selectPortfolioCard("new");
                  }
                }}
              />
            )}

            {activeTarget.kind === "portfolio-card" && (
              <div className="tf-admin-stack">
                <div className="tf-adm-tabs-row">
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="tf-adm-btn-ghost tf-adm-is-sm"
                      onClick={() => selectCmsTarget({ kind: "portfolio-grid" })}
                    >
                      ← All Portfolio Brands
                    </button>

                    <div className="tf-adm-tabs-pills" role="tablist" aria-label="Portfolio Editor Sections">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={portfolioTab === "card"}
                        className={`tf-adm-tab-btn ${portfolioTab === "card" ? "is-active" : ""}`}
                        onClick={() => setPortfolioTab("card")}
                      >
                        1. Showcase Card Details
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={portfolioTab === "details"}
                        className={`tf-adm-tab-btn ${portfolioTab === "details" ? "is-active" : ""}`}
                        onClick={() => setPortfolioTab("details")}
                      >
                        2. More Details Case Study
                      </button>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                    {activeTarget.cardId !== "new" && cardDraft.id && (
                      <Link
                        href={`/portfolio/${cardDraft.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tf-adm-btn-brass tf-adm-is-sm"
                      >
                        Preview Case Study ↗
                      </Link>
                    )}
                    {activeTarget.cardId !== "new" &&
                      cardDraft.id &&
                      (confirmDeleteId === cardDraft.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDeletePortfolioCard(cardDraft.id!)}
                            className="tf-adm-btn-danger tf-adm-is-sm"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="tf-adm-btn-ghost tf-adm-is-sm"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(cardDraft.id!)}
                          className="tf-adm-btn-danger tf-adm-is-sm"
                        >
                          Delete Card
                        </button>
                      ))}
                  </div>
                </div>

                {portfolioTab === "card" && (
                  <AdminCard
                    title="Portfolio Card Core Info & Media"
                    subtitle="Drives both the Homepage Portfolio showcase slide and the /portfolio brand index grid."
                    rightAction={
                      <PublishTogglePill
                        visible={cardDraft.visible}
                        onChange={(visible) =>
                          setCardDraft((prev) => ({ ...prev, visible }))
                        }
                      />
                    }
                  >
                  <div className="tf-adm-grid-2">
                    <AdminField
                      id="pf-card-brand"
                      label="Brand Name *"
                      value={cardDraft.brand}
                      onChange={(brand) =>
                        setCardDraft((prev) => ({ ...prev, brand }))
                      }
                      placeholder="e.g. ALLMAX Nutrition"
                      maxLength={120}
                    />
                    <AdminField
                      id="pf-card-title"
                      label="Card Headline Title *"
                      value={cardDraft.title}
                      onChange={(title) =>
                        setCardDraft((prev) => ({ ...prev, title }))
                      }
                      placeholder="e.g. High-Performance Sports Nutrition"
                      maxLength={180}
                    />
                    <div className="tf-adm-field">
                      <label className="tf-adm-label" htmlFor="pf-card-cat">
                        Category *
                      </label>
                      <select
                        id="pf-card-cat"
                        value={cardDraft.category}
                        onChange={(e) =>
                          setCardDraft((prev) => ({
                            ...prev,
                            category: e.target.value as PortfolioShowcaseCategory,
                          }))
                        }
                        className="tf-adm-select"
                      >
                        {CATEGORY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <AdminField
                      id="pf-card-ind"
                      label="Industry Label *"
                      value={cardDraft.industry}
                      onChange={(industry) =>
                        setCardDraft((prev) => ({ ...prev, industry }))
                      }
                      placeholder="e.g. Sports Nutrition"
                      maxLength={100}
                    />
                    <AdminField
                      id="pf-card-deliv"
                      label="Deliverable Highlight *"
                      value={cardDraft.deliverable}
                      onChange={(deliverable) =>
                        setCardDraft((prev) => ({ ...prev, deliverable }))
                      }
                      placeholder="e.g. Shopify Plus Scale Architecture"
                      maxLength={120}
                    />
                    <div className="tf-adm-field">
                      <label className="tf-adm-label" htmlFor="pf-card-bghex">
                        Card Surface Accent Color
                      </label>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <input
                          type="color"
                          value={cardDraft.bgColor}
                          onChange={(e) =>
                            setCardDraft((prev) => ({ ...prev, bgColor: e.target.value }))
                          }
                          aria-label="Pick accent background color"
                          style={{
                            width: "42px",
                            height: "38px",
                            padding: "2px",
                            borderRadius: "8px",
                            border: "1px solid #CBD5E1",
                            background: "#FFFFFF",
                            cursor: "pointer",
                          }}
                        />
                        <input
                          id="pf-card-bghex"
                          type="text"
                          value={cardDraft.bgColor}
                          onChange={(e) =>
                            setCardDraft((prev) => ({ ...prev, bgColor: e.target.value }))
                          }
                          className="tf-adm-input"
                          placeholder="#13141f"
                        />
                      </div>
                    </div>
                  </div>

                  <AdminTextArea
                    id="pf-card-desc"
                    label="Showcase Card Summary Description *"
                    value={cardDraft.description}
                    onChange={(description) =>
                      setCardDraft((prev) => ({ ...prev, description }))
                    }
                    rows={3}
                    maxLength={600}
                  />

                  <div className="tf-adm-grid-2">
                    <AdminImageField
                      id="pf-card-image"
                      label="Showcase Card Visual Image *"
                      value={cardDraft.image}
                      uploadKey="pf-card-image"
                      uploadingKey={uploadingField}
                      onUploadAsset={uploadMediaAsset}
                      onChange={(url) => {
                        setCardDraft((prev) => ({ ...prev, image: url }));
                        if (activeTarget.cardId === "new") {
                          setStudyDraft((prev) => ({
                            ...prev,
                            heroImage: url,
                            challengeImage: url,
                            implementationImage: url,
                            galleryImages: [url, url],
                          }));
                        }
                      }}
                    />
                    <AdminImageField
                      id="pf-card-logo"
                      label="Brand Logo Image *"
                      value={cardDraft.logoSrc}
                      uploadKey="pf-card-logo"
                      uploadingKey={uploadingField}
                      onUploadAsset={uploadMediaAsset}
                      onChange={(url) =>
                        setCardDraft((prev) => ({
                          ...prev,
                          logoSrc: url,
                          logoMode: "original",
                        }))
                      }
                    />
                  </div>

                  <div className="tf-adm-grid-2">
                    <div className="tf-adm-field">
                      <label className="tf-adm-label" htmlFor="pf-card-logomode">
                        Logo Rendering Style
                      </label>
                      <select
                        id="pf-card-logomode"
                        value={cardDraft.logoMode}
                        onChange={(e) =>
                          setCardDraft((prev) => ({
                            ...prev,
                            logoMode: e.target.value as "white-filter" | "original",
                          }))
                        }
                        className="tf-adm-select"
                      >
                        <option value="white-filter">White Filter Overlay (Lighten)</option>
                        <option value="original">Original Full-Color Logo</option>
                      </select>
                    </div>
                    <AdminField
                      id="pf-card-logoalt"
                      label="Brand Logo Alt Text"
                      value={cardDraft.logoAlt}
                      onChange={(logoAlt) =>
                        setCardDraft((prev) => ({ ...prev, logoAlt }))
                      }
                      placeholder={cardDraft.brand || "Brand logo"}
                    />
                  </div>

                  <AdminStringChips
                    id="pf-card-tags"
                    label="Showcase Capsule Tags *"
                    values={cardDraft.tags}
                    onChange={(tags) =>
                      setCardDraft((prev) => ({ ...prev, tags }))
                    }
                    placeholder="Add tag (e.g. Shopify Plus)"
                    maxItems={12}
                  />
                  </AdminCard>
                )}

                {portfolioTab === "details" && (
                  <>
                    <AdminBandHeader
                      id="more-details-page-change"
                      eyebrow={
                        cardDraft.id
                          ? `Route: /portfolio/${cardDraft.id}`
                          : "Route: /portfolio/[new-slug]"
                      }
                      title="Case Study More Details Page"
                      rightSlot={
                        <span className="tf-adm-hint">
                          Sections &amp; photography for this brand&apos;s deep-dive case study page
                        </span>
                      }
                    />

                    <CaseStudyDetailsEditor
                      study={studyDraft}
                      onChange={setStudyDraft}
                      uploadingKey={uploadingField}
                      onUploadAsset={uploadMediaAsset}
                    />
                  </>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", paddingTop: "6px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="tf-adm-btn-secondary"
                    onClick={() => setPortfolioTab(portfolioTab === "card" ? "details" : "card")}
                  >
                    {portfolioTab === "card"
                      ? "Next: Edit More Details Page →"
                      : "← Back to Showcase Card"}
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSavePortfolioCard}
                    className="tf-adm-btn-primary"
                  >
                    {saving ? "Saving..." : "Save Card & More Details Page"}
                  </button>
                </div>
              </div>
            )}

            {isDirty &&
              (currentCmsSectionKey !== null ||
                activeTarget.kind === "portfolio-card" ||
                activeTarget.kind === "portfolio-pdf") && (
                <div className="tf-adm-savebar-float" role="region" aria-label="Unsaved Changes Bar">
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span className="tf-adm-db-dot" />
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--adm-ink)" }}>
                      Unsaved changes in {headerMeta.title}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button
                      type="button"
                      onClick={handleDiscardChanges}
                      className="tf-adm-btn-secondary tf-adm-is-sm"
                    >
                      Discard
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={
                        activeTarget.kind === "portfolio-card"
                          ? handleSavePortfolioCard
                          : activeTarget.kind === "portfolio-pdf"
                            ? handleSavePortfolioPdf
                            : handleSaveCmsSection
                      }
                      className="tf-adm-btn-primary tf-adm-is-sm"
                    >
                      {saving
                        ? "Saving..."
                        : activeTarget.kind === "portfolio-card"
                          ? "Save Card & Details"
                          : activeTarget.kind === "portfolio-pdf"
                            ? "Rotate PDF URL"
                            : "Save & Publish Live"}
                    </button>
                  </div>
                </div>
              )}
          </div>
        </main>
      </div>

      {statusBanner && (
        <div
          role="status"
          className={`tf-adm-toast-floating ${statusBanner.type === "error" ? "is-error" : ""}`}
        >
          <span>{statusBanner.text}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            className="tf-adm-toast-close"
            onClick={() => setStatusBanner(null)}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
