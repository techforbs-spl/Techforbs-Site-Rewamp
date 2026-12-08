import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const STAGE_DIR = path.join(ROOT, ".static-export-stage");
const TARGET_OUT_DIR = path.join(ROOT, "out");

const FILES_TO_COPY = [
  "package.json",
  "tsconfig.json",
  "next.config.ts",
  "next-env.d.ts",
  "eslint.config.mjs",
];

const DIRS_TO_COPY = ["src", "public"];

const STATIC_PORTFOLIO_PAGE = `import type { Metadata } from "next";
import { PortfolioPageView } from "@/components";
import { PORTFOLIO_SHOWCASE_DATA } from "@/data/siteData";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildPageMetadata({
  title: "Client Portfolio | TechForbs",
  description:
    "Explore flagship digital commerce, healthcare, fintech, and enterprise engineering engagements built by TechForbs.",
  path: "/portfolio",
  noIndex: true,
});

export default function PortfolioPage() {
  return <PortfolioPageView items={PORTFOLIO_SHOWCASE_DATA} />;
}
`;

function main() {
  fs.mkdirSync(STAGE_DIR, { recursive: true });

  // Refresh source/config/public inside staging while keeping `.next` cache between static builds.
  for (const dir of [...DIRS_TO_COPY, "out"]) {
    fs.rmSync(path.join(STAGE_DIR, dir), { recursive: true, force: true });
  }

  for (const file of FILES_TO_COPY) {
    const srcPath = path.join(ROOT, file);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.join(STAGE_DIR, file));
    }
  }

  for (const dir of DIRS_TO_COPY) {
    const srcDir = path.join(ROOT, dir);
    if (fs.existsSync(srcDir)) {
      fs.cpSync(srcDir, path.join(STAGE_DIR, dir), { recursive: true });
    }
  }

  // Remove server-only routes unsupported by Next.js `output: "export"` inside staging copy only.
  fs.rmSync(path.join(STAGE_DIR, "src", "app", "api"), { recursive: true, force: true });
  fs.rmSync(path.join(STAGE_DIR, "src", "app", "admin"), { recursive: true, force: true });

  // Switch staged /portfolio page to static fallback + runtime Vercel API sync.
  fs.writeFileSync(
    path.join(STAGE_DIR, "src", "app", "portfolio", "page.tsx"),
    STATIC_PORTFOLIO_PAGE,
    "utf8"
  );

  const nmTarget = path.join(ROOT, "node_modules");
  const nmLink = path.join(STAGE_DIR, "node_modules");
  if (!fs.existsSync(nmLink)) {
    fs.symlinkSync(nmTarget, nmLink, process.platform === "win32" ? "junction" : "dir");
  }

  const env = {
    ...process.env,
    BUILD_STATIC: "1",
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://techforbs.com",
    NEXT_PUBLIC_CONTACT_API_URL:
      process.env.NEXT_PUBLIC_CONTACT_API_URL || "https://techforbs.vercel.app/api/contact",
    NEXT_PUBLIC_PORTFOLIO_API_URL:
      process.env.NEXT_PUBLIC_PORTFOLIO_API_URL || "https://techforbs.vercel.app/api/portfolio",
  };

  const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
  const result = spawnSync(process.execPath, [nextBin, "build"], {
    cwd: STAGE_DIR,
    env,
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    return;
  }

  const stagedOut = path.join(STAGE_DIR, "out");
  if (!fs.existsSync(stagedOut)) {
    throw new Error("Static export finished without generating staged out/ directory.");
  }

  fs.rmSync(TARGET_OUT_DIR, { recursive: true, force: true });
  fs.cpSync(stagedOut, TARGET_OUT_DIR, { recursive: true });
  console.log(`\nStatic export created cleanly at: ${TARGET_OUT_DIR}`);
}

main();
