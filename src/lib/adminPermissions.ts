export const MASTER_ADMIN_EMAIL = "admin@techforbs.com";

export type AdminPermissionKey =
  | "navbar"
  | "home.hero"
  | "home.buildFor"
  | "home.brandLogos"
  | "home.customers"
  | "home.solutions"
  | "home.portfolio"
  | "home.testimonials"
  | "home.team"
  | "home.faq"
  | "home.contact"
  | "portfolio.manage"
  | "portfolio.pdf"
  | "blog.manage"
  | "footer";

export type AdminRoleId =
  | "super_admin"
  | "employee"
  | "blog_manager"
  | "portfolio_manager"
  | "site_editor"
  | "custom";

export interface AdminSessionSummary {
  id: string;
  email: string;
  displayName: string;
  role: AdminRoleId;
  isMaster: boolean;
  permissions: AdminPermissionKey[];
}

export interface PermissionItemMeta {
  key: AdminPermissionKey;
  label: string;
  description: string;
}

export interface PermissionGroupMeta {
  id: string;
  title: string;
  subtitle: string;
  items: PermissionItemMeta[];
}

export const PERMISSION_GROUPS: PermissionGroupMeta[] = [
  {
    id: "global-chrome",
    title: "Site Navigation & Footer",
    subtitle: "Global header links, CTAs, and footer columns",
    items: [
      {
        key: "navbar",
        label: "Navbar Header",
        description: "Top navigation items, dropdowns, logo, and CTA button",
      },
      {
        key: "footer",
        label: "Footer Section",
        description: "Footer columns, legal links, HQ copy, and social URLs",
      },
    ],
  },
  {
    id: "home-sections",
    title: "Home Page Sections",
    subtitle: "Select exact sections this user can edit or toggle live",
    items: [
      { key: "home.hero", label: "01 · Hero Stage", description: "Main hero headline, subtitle & CTA" },
      { key: "home.buildFor", label: "02 · Who We Build For", description: "Audience cards & descriptions" },
      { key: "home.brandLogos", label: "03 · Brand Logos", description: "10 partner logos grid" },
      { key: "home.customers", label: "04 · Our Customers", description: "Customer showcase cards" },
      { key: "home.solutions", label: "05 · What We Do", description: "Services stack & descriptions" },
      { key: "home.portfolio", label: "06 · Portfolio Header", description: "Home portfolio heading & intro" },
      { key: "home.testimonials", label: "07 · Testimonials", description: "Client testimonial deck" },
      { key: "home.team", label: "08 · Our Team", description: "Team members, roles & photos" },
      { key: "home.faq", label: "09 · FAQ Section", description: "Questions & answers list" },
      { key: "home.contact", label: "10 · Contact Us", description: "Direct phone, email & HQ details" },
    ],
  },
  {
    id: "portfolio-module",
    title: "Portfolio & Private Deck",
    subtitle: "Portfolio cards, case study pages, and unlisted PDF slug",
    items: [
      {
        key: "portfolio.manage",
        label: "Portfolio Cards & Details",
        description: "Add, edit, or delete portfolio cards & case studies",
      },
      {
        key: "portfolio.pdf",
        label: "Private Portfolio PDF Link",
        description: "View and rotate the private company profile PDF slug",
      },
    ],
  },
  {
    id: "blog-module",
    title: "Blog Studio",
    subtitle: "WordPress-style article manager, auto-generator & SEO",
    items: [
      {
        key: "blog.manage",
        label: "Blog Posts & Auto-Generator",
        description: "Create, auto-generate, edit, publish/draft, and delete articles",
      },
    ],
  },
];

export const ALL_PERMISSION_KEYS: AdminPermissionKey[] = PERMISSION_GROUPS.flatMap((g) =>
  g.items.map((item) => item.key)
);

const VALID_PERMISSION_SET = new Set<string>(ALL_PERMISSION_KEYS);

export interface AdminRolePreset {
  id: Exclude<AdminRoleId, "super_admin">;
  label: string;
  badge: string;
  summary: string;
  defaultPermissions: AdminPermissionKey[];
}

export const ADMIN_ROLE_PRESETS: AdminRolePreset[] = [
  {
    id: "employee",
    label: "Employee",
    badge: "Section Access",
    summary: "Customize exact home sections or pages assigned to this employee",
    defaultPermissions: ["home.hero", "home.testimonials", "home.faq"],
  },
  {
    id: "blog_manager",
    label: "Blog Post Manager",
    badge: "Blog Access",
    summary: "Write, auto-generate, edit, and publish TechForbs blog posts",
    defaultPermissions: ["blog.manage"],
  },
  {
    id: "portfolio_manager",
    label: "Portfolio Manager",
    badge: "Portfolio Access",
    summary: "Manage portfolio showcase cards, case studies & portfolio header",
    defaultPermissions: ["portfolio.manage", "home.portfolio"],
  },
  {
    id: "site_editor",
    label: "Full Site Content Editor",
    badge: "Broad CMS",
    summary: "Manage site pages, portfolio, and blog posts (excludes accounts)",
    defaultPermissions: ALL_PERMISSION_KEYS.filter((k) => k !== "portfolio.pdf"),
  },
  {
    id: "custom",
    label: "Custom Role",
    badge: "Manual Pick",
    summary: "Start empty and check specific pages/sections individually",
    defaultPermissions: [],
  },
];

export const VALID_ROLE_IDS = new Set<AdminRoleId>([
  "super_admin",
  "employee",
  "blog_manager",
  "portfolio_manager",
  "site_editor",
  "custom",
]);

export function sanitizePermissions(raw: unknown): AdminPermissionKey[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<AdminPermissionKey>();
  for (const item of raw) {
    if (typeof item === "string" && VALID_PERMISSION_SET.has(item)) {
      seen.add(item as AdminPermissionKey);
    }
  }
  return Array.from(seen);
}

export function normalizeRoleId(raw: unknown): Exclude<AdminRoleId, "super_admin"> {
  if (typeof raw === "string") {
    const found = ADMIN_ROLE_PRESETS.find((r) => r.id === raw);
    if (found) return found.id;
  }
  return "employee";
}

export function getRoleDisplayLabel(role: AdminRoleId): string {
  if (role === "super_admin") return "Super Admin";
  return ADMIN_ROLE_PRESETS.find((r) => r.id === role)?.label ?? "Employee";
}

export function hasAdminPermission(
  session: AdminSessionSummary | null | undefined,
  permission: AdminPermissionKey
): boolean {
  if (!session) return false;
  if (session.isMaster) return true;
  return session.permissions.includes(permission);
}

export function hasAnyCmsSectionPermission(
  session: AdminSessionSummary | null | undefined
): boolean {
  if (!session) return false;
  if (session.isMaster) return true;
  return session.permissions.some(
    (p) => p === "navbar" || p === "footer" || p.startsWith("home.")
  );
}
