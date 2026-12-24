"use client";

import { useCallback, useMemo, useState } from "react";
import type {
  BlogIndexTemplateId,
  BlogPageSettings,
  BlogPost,
  BlogPostStatus,
} from "@/data/blogPosts";
import { BLOG_INDEX_TEMPLATES } from "@/data/blogTemplates";
import type { BlogStoreSource } from "@/lib/blogStore";
import {
  estimateReadMinutes,
  formatBlogDate,
  getTodayIsoDate,
  normalizeBlogSlug,
} from "@/lib/blogHelpers";

export const SUGGESTED_BLOG_CATEGORIES = [
  "AI & Automation",
  "Shopify Plus",
  "E-Commerce",
  "Web Engineering",
  "WordPress",
  "Performance SEO",
  "Technology",
];

export type BlogWorkspaceMode = "directory" | "editor" | "auto-generate";

export function createBlankPostDraft(
  defaultCover = "/images/blog/v2/cover-ai-vr.jpg"
): BlogPost {
  const today = getTodayIsoDate();
  return {
    slug: "",
    date: today,
    formattedDate: formatBlogDate(today),
    category: "Web Engineering",
    author: "TechForbs Editorial",
    readMinutes: 3,
    title: "",
    metaTitle: "",
    metaDescription: "",
    coverImage: defaultCover,
    coverImageAlt: "",
    coverImageTitle: "",
    excerpt: "",
    contentHtml:
      "<h2>Overview</h2><p>Start writing your TechForbs engineering insight or case guide here.</p>",
    status: "published",
    tags: [],
    templateId: "classic",
    faqTitle: "",
    faqs: [],
  };
}

export interface UseBlogStudioControllerOptions {
  initialPosts: BlogPost[];
  initialPageSettings: BlogPageSettings;
  onToast: (type: "success" | "error", text: string) => void;
  onSourceSync?: (source: BlogStoreSource) => void;
}

export function useBlogStudioController({
  initialPosts,
  initialPageSettings,
  onToast,
  onSourceSync,
}: UseBlogStudioControllerOptions) {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [pageSettings, setPageSettings] =
    useState<BlogPageSettings>(initialPageSettings);
  const [savingLayout, setSavingLayout] = useState(false);
  const [mode, setMode] = useState<BlogWorkspaceMode>("directory");
  const [editingOriginalSlug, setEditingOriginalSlug] = useState<string | null>(null);
  const [draft, setDraft] = useState<BlogPost>(() =>
    createBlankPostDraft(initialPosts[0]?.coverImage)
  );
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [readMinutesManuallyEdited, setReadMinutesManuallyEdited] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BlogPostStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  const reloadPosts = useCallback(async () => {
    const [postsRes, settingsRes] = await Promise.all([
      fetch("/api/blog", { cache: "no-store" }),
      fetch("/api/blog/settings", { cache: "no-store" }),
    ]);
    if (postsRes.ok) {
      const data = (await postsRes.json()) as {
        posts?: BlogPost[];
        source?: BlogStoreSource;
      };
      if (Array.isArray(data.posts)) setPosts(data.posts);
      if (data.source && onSourceSync) onSourceSync(data.source);
    }
    if (settingsRes.ok) {
      const sData = (await settingsRes.json()) as { settings?: BlogPageSettings };
      if (sData.settings) setPageSettings(sData.settings);
    }
  }, [onSourceSync]);

  const postBlogUploadFile = useCallback(
    async (file: File, uploadKey: string): Promise<string | null> => {
      setUploadingKey(uploadKey);
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("kind", uploadKey);
        const res = await fetch("/api/blog/upload", {
          method: "POST",
          body: formData,
        });
        const data = (await res.json().catch(() => ({}))) as {
          url?: string;
          error?: string;
        };
        if (!res.ok || !data.url) {
          onToast("error", data.error || "Failed to upload blog image.");
          return null;
        }
        onToast("success", "Image uploaded cleanly to Hostinger MySQL / media store.");
        return data.url;
      } catch {
        onToast("error", "Upload failed due to network error.");
        return null;
      } finally {
        setUploadingKey(null);
      }
    },
    [onToast]
  );

  const uploadBlogAsset = useCallback(
    async (
      file: File | undefined,
      uploadKey: string,
      onUrl: (url: string) => void
    ): Promise<void> => {
      if (!file) return;
      const url = await postBlogUploadFile(file, uploadKey);
      if (url) onUrl(url);
    },
    [postBlogUploadFile]
  );

  const openDirectory = useCallback(() => {
    setConfirmDeleteSlug(null);
    setMode("directory");
  }, []);

  const openAutoGenerateWizard = useCallback(() => {
    setConfirmDeleteSlug(null);
    setMode("auto-generate");
  }, []);

  const openNewPostEditor = useCallback(() => {
    const defaultCover = posts[0]?.coverImage || "/images/blog/v2/cover-ai-vr.jpg";
    setDraft(createBlankPostDraft(defaultCover));
    setEditingOriginalSlug(null);
    setSlugManuallyEdited(false);
    setReadMinutesManuallyEdited(false);
    setConfirmDeleteSlug(null);
    setMode("editor");
  }, [posts]);

  const openExistingPostEditor = useCallback((post: BlogPost) => {
    setDraft({
      ...post,
      coverImageAlt: post.coverImageAlt || "",
      coverImageTitle: post.coverImageTitle || "",
      status: post.status === "draft" ? "draft" : "published",
      tags: Array.isArray(post.tags) ? [...post.tags] : [],
      faqTitle: post.faqTitle || "",
      faqs: Array.isArray(post.faqs) ? post.faqs.map((item) => ({ ...item })) : [],
    });
    setEditingOriginalSlug(post.slug);
    setSlugManuallyEdited(true);
    setReadMinutesManuallyEdited(true);
    setConfirmDeleteSlug(null);
    setMode("editor");
  }, []);

  const openDuplicatePost = useCallback((post: BlogPost) => {
    const today = getTodayIsoDate();
    setDraft({
      ...post,
      title: `${post.title} (Copy)`,
      slug: normalizeBlogSlug(`${post.slug}-copy`),
      date: today,
      formattedDate: formatBlogDate(today),
      coverImageAlt: post.coverImageAlt || "",
      coverImageTitle: post.coverImageTitle || "",
      status: "draft",
      tags: Array.isArray(post.tags) ? [...post.tags] : [],
      faqTitle: post.faqTitle || "",
      faqs: Array.isArray(post.faqs) ? post.faqs.map((item) => ({ ...item })) : [],
    });
    setEditingOriginalSlug(null);
    setSlugManuallyEdited(false);
    setReadMinutesManuallyEdited(false);
    setConfirmDeleteSlug(null);
    setMode("editor");
  }, []);

  const updateDraftField = useCallback(
    <K extends keyof BlogPost>(key: K, value: BlogPost[K]) => {
      setDraft((prev) => {
        const next = { ...prev, [key]: value };
        if (key === "title" && !slugManuallyEdited) {
          next.slug = normalizeBlogSlug(String(value));
        }
        if (key === "date") {
          next.formattedDate = formatBlogDate(String(value));
        }
        if (key === "contentHtml" && !readMinutesManuallyEdited) {
          next.readMinutes = estimateReadMinutes(String(value));
        }
        return next;
      });
    },
    [readMinutesManuallyEdited, slugManuallyEdited]
  );

  const handleUpdateBlogIndexTemplate = useCallback(
    async (nextTemplate: BlogIndexTemplateId) => {
      setSavingLayout(true);
      try {
        const res = await fetch("/api/blog/settings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ indexTemplate: nextTemplate }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          settings?: BlogPageSettings;
          source?: BlogStoreSource;
          error?: string;
        };
        if (!res.ok || !data.settings) {
          onToast("error", data.error || "Could not update /blog page template.");
          return;
        }
        setPageSettings(data.settings);
        if (data.source && onSourceSync) onSourceSync(data.source);
        const meta = BLOG_INDEX_TEMPLATES.find((t) => t.id === nextTemplate);
        onToast(
          "success",
          `Applied "${meta?.name ?? nextTemplate}" layout to public /blog page.`
        );
      } catch {
        onToast("error", "Network error while saving /blog layout.");
      } finally {
        setSavingLayout(false);
      }
    },
    [onSourceSync, onToast]
  );

  const handleSavePost = useCallback(
    async (overrideStatus?: BlogPostStatus) => {
      setSaving(true);
      const payload: BlogPost = {
        ...draft,
        status: overrideStatus ?? draft.status ?? "published",
        slug: normalizeBlogSlug(draft.slug || draft.title),
      };

      try {
        const isUpdate = editingOriginalSlug !== null;
        const endpoint = isUpdate
          ? `/api/blog/${encodeURIComponent(editingOriginalSlug)}`
          : "/api/blog";
        const method = isUpdate ? "PATCH" : "POST";

        const res = await fetch(endpoint, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await res.json().catch(() => ({}))) as {
          post?: BlogPost;
          posts?: BlogPost[];
          source?: BlogStoreSource;
          error?: string;
        };

        if (!res.ok || !data.post) {
          onToast("error", data.error || "Could not save blog post.");
          return;
        }

        if (Array.isArray(data.posts)) setPosts(data.posts);
        if (data.source && onSourceSync) onSourceSync(data.source);
        setDraft({
          ...data.post,
          coverImageAlt: data.post.coverImageAlt || "",
          coverImageTitle: data.post.coverImageTitle || "",
          tags: data.post.tags ?? [],
          faqTitle: data.post.faqTitle || "",
          faqs: Array.isArray(data.post.faqs)
            ? data.post.faqs.map((item) => ({ ...item }))
            : [],
        });
        setEditingOriginalSlug(data.post.slug);
        setSlugManuallyEdited(true);
        onToast(
          "success",
          data.post.status === "draft"
            ? `Saved draft "${data.post.title}". Hidden from public /blog until published.`
            : `Published "${data.post.title}" live at /blog/${data.post.slug}.`
        );
      } catch {
        onToast("error", "Network error while saving post.");
      } finally {
        setSaving(false);
      }
    },
    [draft, editingOriginalSlug, onSourceSync, onToast]
  );

  const handleQuickStatusToggle = useCallback(
    async (post: BlogPost) => {
      const nextStatus: BlogPostStatus = post.status === "draft" ? "published" : "draft";
      setSaving(true);
      try {
        const res = await fetch(`/api/blog/${encodeURIComponent(post.slug)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          posts?: BlogPost[];
          source?: BlogStoreSource;
          error?: string;
        };
        if (!res.ok) {
          onToast("error", data.error || "Failed to update status.");
          return;
        }
        if (Array.isArray(data.posts)) setPosts(data.posts);
        if (data.source && onSourceSync) onSourceSync(data.source);
        if (editingOriginalSlug === post.slug) {
          setDraft((prev) => ({ ...prev, status: nextStatus }));
        }
        onToast(
          "success",
          nextStatus === "published"
            ? `"${post.title}" is now published on /blog.`
            : `"${post.title}" moved to Drafts.`
        );
      } finally {
        setSaving(false);
      }
    },
    [editingOriginalSlug, onSourceSync, onToast]
  );

  const handleReorderPosts = useCallback(
    async (nextPosts: BlogPost[], successMsg = "Blog article order updated live!") => {
      if (saving) return;
      const previousPosts = posts;
      setPosts(nextPosts);
      setSaving(true);
      try {
        const res = await fetch("/api/blog", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slugs: nextPosts.map((p) => p.slug),
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          posts?: BlogPost[];
          source?: BlogStoreSource;
          error?: string;
        };
        if (!res.ok) {
          setPosts(previousPosts);
          onToast("error", data.error || "Failed to save blog order.");
          return;
        }
        if (Array.isArray(data.posts)) setPosts(data.posts);
        if (data.source && onSourceSync) onSourceSync(data.source);
        onToast("success", successMsg);
      } catch {
        setPosts(previousPosts);
        onToast("error", "Network error while saving blog order.");
      } finally {
        setSaving(false);
      }
    },
    [onSourceSync, onToast, posts, saving]
  );

  const handleDeletePost = useCallback(
    async (slugToDelete: string) => {
      setSaving(true);
      setConfirmDeleteSlug(null);
      try {
        const res = await fetch(`/api/blog/${encodeURIComponent(slugToDelete)}`, {
          method: "DELETE",
        });
        const data = (await res.json().catch(() => ({}))) as {
          posts?: BlogPost[];
          source?: BlogStoreSource;
          error?: string;
        };
        if (!res.ok) {
          onToast("error", data.error || "Failed to delete post.");
          return;
        }
        if (Array.isArray(data.posts)) setPosts(data.posts);
        if (data.source && onSourceSync) onSourceSync(data.source);
        if (editingOriginalSlug === slugToDelete) {
          setEditingOriginalSlug(null);
          setMode("directory");
        }
        onToast("success", `Deleted post "${slugToDelete}" and cleaned up orphaned media.`);
      } finally {
        setSaving(false);
      }
    },
    [editingOriginalSlug, onSourceSync, onToast]
  );

  const handleResetDefaults = useCallback(async () => {
    setSaving(true);
    setConfirmReset(false);
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        posts?: BlogPost[];
        source?: BlogStoreSource;
        error?: string;
      };
      if (!res.ok || !Array.isArray(data.posts)) {
        onToast("error", data.error || "Reset failed.");
        return;
      }
      setPosts(data.posts);
      if (data.source && onSourceSync) onSourceSync(data.source);
      setEditingOriginalSlug(null);
      setMode("directory");
      onToast("success", "Restored default TechForbs articles.");
    } finally {
      setSaving(false);
    }
  }, [onSourceSync, onToast]);

  const handleDiscardEdits = useCallback(() => {
    if (editingOriginalSlug) {
      const existing = posts.find((p) => p.slug === editingOriginalSlug);
      if (existing) {
        openExistingPostEditor(existing);
        return;
      }
    }
    setMode("directory");
  }, [editingOriginalSlug, openExistingPostEditor, posts]);

  const allCategories = useMemo(() => {
    const set = new Set<string>(SUGGESTED_BLOG_CATEGORIES);
    for (const p of posts) {
      if (p.category) set.add(p.category);
    }
    return Array.from(set).sort();
  }, [posts]);

  const postStats = useMemo(() => {
    const published = posts.filter((p) => (p.status ?? "published") === "published").length;
    const drafts = posts.length - published;
    const categories = new Set(posts.map((p) => p.category)).size;
    return { total: posts.length, published, drafts, categories };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const status: BlogPostStatus = post.status === "draft" ? "draft" : "published";
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (categoryFilter !== "all" && post.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      );
    });
  }, [posts, searchQuery, statusFilter, categoryFilter]);

  return {
    posts,
    setPosts,
    pageSettings,
    savingLayout,
    mode,
    setMode,
    editingOriginalSlug,
    setEditingOriginalSlug,
    draft,
    setDraft,
    setSlugManuallyEdited,
    setReadMinutesManuallyEdited,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    saving,
    uploadingKey,
    confirmDeleteSlug,
    setConfirmDeleteSlug,
    confirmReset,
    setConfirmReset,
    showGuide,
    setShowGuide,
    allCategories,
    postStats,
    filteredPosts,
    reloadPosts,
    postBlogUploadFile,
    uploadBlogAsset,
    openDirectory,
    openAutoGenerateWizard,
    openNewPostEditor,
    openExistingPostEditor,
    openDuplicatePost,
    updateDraftField,
    handleUpdateBlogIndexTemplate,
    handleSavePost,
    handleQuickStatusToggle,
    handleReorderPosts,
    handleDeletePost,
    handleResetDefaults,
    handleDiscardEdits,
    onToast,
    onSourceSync,
  };
}

export type BlogStudioController = ReturnType<typeof useBlogStudioController>;
