"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  getDefaultSiteCmsConfig,
  type SiteCmsConfig,
} from "@/data/siteCmsDefaults";
import {
  PORTFOLIO_SHOWCASE_DATA,
  type PortfolioShowcaseItem,
} from "@/data/siteData";
import { expandPortfolioFromSsr, expandSiteCmsFromSsr } from "@/lib/cmsCompact";

const CMS_CHANNEL_NAME = "techforbs-cms-sync";
const CMS_PING_STORAGE_KEY = "techforbs_cms_last_update";

interface SiteCmsContextValue {
  cms: SiteCmsConfig;
  portfolioItems: PortfolioShowcaseItem[];
  publishedPortfolioItems: PortfolioShowcaseItem[];
  notifyCmsUpdated: (nextCms?: SiteCmsConfig, nextPortfolio?: PortfolioShowcaseItem[]) => void;
}

const DEFAULT_CONTEXT_VALUE: SiteCmsContextValue = {
  cms: getDefaultSiteCmsConfig(),
  portfolioItems: PORTFOLIO_SHOWCASE_DATA,
  publishedPortfolioItems: PORTFOLIO_SHOWCASE_DATA,
  notifyCmsUpdated: () => undefined,
};

const SiteCmsContext = createContext<SiteCmsContextValue>(DEFAULT_CONTEXT_VALUE);

export function broadcastCmsUpdate() {
  if (typeof window === "undefined") return;
  try {
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel(CMS_CHANNEL_NAME);
      ch.postMessage({ type: "cms-updated", ts: Date.now() });
      window.setTimeout(() => ch.close(), 250);
    }
  } catch {
    // Ignore BroadcastChannel unavailability
  }
  try {
    window.localStorage.setItem(CMS_PING_STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage quota / private mode
  }
}

export function SiteCmsProvider({
  initialCms,
  initialPortfolio,
  children,
}: {
  initialCms: Partial<SiteCmsConfig> | SiteCmsConfig | null;
  initialPortfolio: PortfolioShowcaseItem[] | null;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [liveCms, setLiveCms] = useState<SiteCmsConfig | null>(null);
  const [livePortfolio, setLivePortfolio] = useState<PortfolioShowcaseItem[] | null>(null);
  const lastSyncRef = useRef<string>("");

  const expandedInitialCms = useMemo(() => expandSiteCmsFromSsr(initialCms), [initialCms]);
  const expandedInitialPortfolio = useMemo(
    () => expandPortfolioFromSsr(initialPortfolio),
    [initialPortfolio]
  );

  const cms = liveCms ?? expandedInitialCms;
  const portfolioItems = livePortfolio ?? expandedInitialPortfolio;

  const pullFreshFromServer = useCallback(async () => {
    try {
      const [cmsRes, pfRes] = await Promise.all([
        fetch("/api/cms", { cache: "no-store" }),
        fetch("/api/portfolio", { cache: "no-store" }),
      ]);
      if (cmsRes.ok) {
        const cmsJson = (await cmsRes.json()) as { ok?: boolean; config?: SiteCmsConfig };
        if (cmsJson.ok && cmsJson.config) setLiveCms(cmsJson.config);
      }
      if (pfRes.ok) {
        const pfJson = (await pfRes.json()) as {
          ok?: boolean;
          items?: PortfolioShowcaseItem[];
        };
        if (pfJson.ok && Array.isArray(pfJson.items)) {
          setLivePortfolio(pfJson.items);
        }
      }
      router.refresh();
    } catch {
      // Non-fatal network interruption during live sync
    }
  }, [router]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      lastSyncRef.current = window.localStorage.getItem(CMS_PING_STORAGE_KEY) || "";
    } catch {
      // Ignore storage access error
    }

    let channel: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      try {
        channel = new BroadcastChannel(CMS_CHANNEL_NAME);
        channel.onmessage = (ev) => {
          if (ev?.data?.type === "cms-updated") {
            void pullFreshFromServer();
          }
        };
      } catch {
        channel = null;
      }
    }

    const onStorage = (ev: StorageEvent) => {
      if (ev.key === CMS_PING_STORAGE_KEY && ev.newValue && ev.newValue !== lastSyncRef.current) {
        lastSyncRef.current = ev.newValue;
        void pullFreshFromServer();
      }
    };

    const onFocus = () => {
      try {
        const latest = window.localStorage.getItem(CMS_PING_STORAGE_KEY) || "";
        if (latest && latest !== lastSyncRef.current) {
          lastSyncRef.current = latest;
          void pullFreshFromServer();
        }
      } catch {
        // Ignore
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);

    return () => {
      channel?.close();
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
    };
  }, [pullFreshFromServer]);

  const notifyCmsUpdated = useCallback(
    (nextCms?: SiteCmsConfig, nextPortfolio?: PortfolioShowcaseItem[]) => {
      if (nextCms) setLiveCms(nextCms);
      if (nextPortfolio) setLivePortfolio(nextPortfolio);
      broadcastCmsUpdate();
    },
    []
  );

  const publishedPortfolioItems = portfolioItems.filter((item) => item.visible !== false);

  return (
    <SiteCmsContext.Provider
      value={{
        cms,
        portfolioItems,
        publishedPortfolioItems,
        notifyCmsUpdated,
      }}
    >
      {children}
    </SiteCmsContext.Provider>
  );
}

export function useSiteCms(): SiteCmsContextValue {
  return useContext(SiteCmsContext);
}
