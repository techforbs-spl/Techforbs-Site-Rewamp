import type { SyntheticEvent } from "react";

/**
 * Swaps a broken `<img>` element cleanly to a curated local fallback path at most once
 * so browsers (including Safari) never render a `[?]` broken image placeholder.
 */
export function handleImageFallback(
  event: SyntheticEvent<HTMLImageElement>,
  fallbackSrc: string
): void {
  const img = event.currentTarget;
  if (!fallbackSrc || img.dataset.fallbackApplied === "1") {
    return;
  }
  img.dataset.fallbackApplied = "1";
  img.src = fallbackSrc;
}
