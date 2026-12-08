/**
 * Client-safe helpers for optimizing Cloudinary delivery URLs without touching secrets
 * or altering non-Cloudinary local static assets.
 */

const CLOUDINARY_UPLOAD_MARKER = "/image/upload/";

export function isCloudinaryUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    return (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      parsed.hostname.toLowerCase() === "res.cloudinary.com" &&
      parsed.pathname.includes(CLOUDINARY_UPLOAD_MARKER)
    );
  } catch {
    return false;
  }
}

export interface CloudinaryOptimizeOptions {
  width?: number;
  crop?: "limit" | "fill" | "fit" | "scale";
  quality?: "auto" | "auto:good" | "auto:best" | "auto:eco";
}

function isSvgAssetUrl(url: string): boolean {
  return /\.svg(?:[?#]|$)/i.test(url.trim());
}

/**
 * Inserts responsive Cloudinary transforms (`f_auto,q_auto`, optional width/crop)
 * cleanly after `/image/upload/`, upgrading `http://` to `https://` for Cloudinary assets.
 * Non-Cloudinary URLs (such as `/images/portfolio/...`) are returned unchanged.
 */
export function buildOptimizedImageUrl(
  url: string,
  options: CloudinaryOptimizeOptions = {}
): string {
  const trimmed = url.trim();
  if (!trimmed || !isCloudinaryUrl(trimmed)) {
    return trimmed;
  }

  const httpsUrl = trimmed.replace(/^http:\/\//i, "https://");
  const markerIdx = httpsUrl.indexOf(CLOUDINARY_UPLOAD_MARKER);
  if (markerIdx === -1) return httpsUrl;

  const prefix = httpsUrl.slice(0, markerIdx + CLOUDINARY_UPLOAD_MARKER.length);
  const suffix = httpsUrl.slice(markerIdx + CLOUDINARY_UPLOAD_MARKER.length);
  const firstSegment = suffix.split("/")[0] || "";

  // Preserve URLs that already explicitly specify custom Cloudinary delivery directives.
  const hasExistingTransforms =
    firstSegment.length > 0 &&
    !/^v\d+$/.test(firstSegment) &&
    /(?:^|,)(?:f_|q_|w_|h_|c_|ar_|dpr_|g_)/.test(firstSegment);

  if (hasExistingTransforms) {
    return httpsUrl;
  }

  const directives = [`f_auto`, `q_${options.quality ?? "auto"}`];
  if (options.width && !isSvgAssetUrl(httpsUrl)) {
    directives.push(`c_${options.crop ?? "limit"}`, `w_${Math.round(options.width)}`);
  }

  return `${prefix}${directives.join(",")}/${suffix}`;
}

/**
 * Builds responsive `src`, `srcSet`, and `sizes` attributes for Cloudinary URLs.
 * Local/non-Cloudinary assets receive `{ src }` directly with no `srcSet` rewrite.
 */
export function buildResponsiveImageProps(
  url: string,
  options: {
    widths: number[];
    defaultWidth: number;
    sizes: string;
    crop?: "limit" | "fill" | "fit" | "scale";
  }
): {
  src: string;
  srcSet?: string;
  sizes?: string;
} {
  const trimmed = url.trim();
  if (!trimmed || !isCloudinaryUrl(trimmed)) {
    return { src: trimmed };
  }

  if (isSvgAssetUrl(trimmed)) {
    return {
      src: buildOptimizedImageUrl(trimmed, { quality: "auto" }),
    };
  }

  const src = buildOptimizedImageUrl(trimmed, {
    width: options.defaultWidth,
    crop: options.crop ?? "limit",
  });
  const srcSet = options.widths
    .map(
      (width) =>
        `${buildOptimizedImageUrl(trimmed, {
          width,
          crop: options.crop ?? "limit",
        })} ${width}w`
    )
    .join(", ");

  return {
    src,
    srcSet,
    sizes: options.sizes,
  };
}
