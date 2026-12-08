import crypto from "node:crypto";

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  folder: string;
}

export class CloudinaryError extends Error {
  readonly statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "CloudinaryError";
    this.statusCode = statusCode;
  }
}

export function getCloudinaryConfig(): CloudinaryConfig | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim() || "";
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() || "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() || "";
  const folder = process.env.CLOUDINARY_UPLOAD_FOLDER?.trim() || "techforbs/portfolio";

  if (!cloudName || !apiKey || !apiSecret) {
    return null;
  }

  return {
    cloudName,
    apiKey,
    apiSecret,
    folder,
  };
}

export function isCloudinaryConfigured(): boolean {
  return getCloudinaryConfig() !== null;
}

/**
 * Generates an official Cloudinary SHA-1 signature over sorted request parameters.
 */
export function signCloudinaryParams(
  params: Record<string, string | number | boolean | undefined>,
  apiSecret: string
): string {
  const serialized = Object.keys(params)
    .filter((key) => {
      if (key === "file" || key === "api_key" || key === "resource_type" || key === "signature") {
        return false;
      }
      const value = params[key];
      return value !== undefined && value !== null && String(value) !== "";
    })
    .sort()
    .map((key) => `${key}=${String(params[key])}`)
    .join("&");

  return crypto
    .createHash("sha1")
    .update(`${serialized}${apiSecret}`, "utf8")
    .digest("hex");
}

export interface CloudinaryUploadResult {
  secureUrl: string;
  publicId: string;
  width?: number;
  height?: number;
  format?: string;
}

function sanitizePublicIdSegment(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

/**
 * Performs a server-signed upload directly to Cloudinary's Upload API.
 * Credentials never leave the server environment.
 */
export async function uploadImageToCloudinary(
  buffer: Buffer,
  options: {
    filename: string;
    mimeType: string;
    folder?: string;
  },
  fetchImpl: typeof fetch = fetch
): Promise<CloudinaryUploadResult> {
  const config = getCloudinaryConfig();
  if (!config) {
    throw new CloudinaryError(
      "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET on the server.",
      503
    );
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = (options.folder || config.folder).replace(/^\/+|\/+$/g, "");
  const baseSlug =
    sanitizePublicIdSegment(options.filename.replace(/\.[^.]+$/, "")) || "asset";
  const publicId = `${Date.now()}-${baseSlug}`;

  const signature = signCloudinaryParams(
    {
      folder,
      public_id: publicId,
      timestamp,
    },
    config.apiSecret
  );

  const formData = new FormData();
  formData.append(
    "file",
    new Blob([new Uint8Array(buffer)], { type: options.mimeType || "application/octet-stream" }),
    options.filename || `${publicId}.png`
  );
  formData.append("api_key", config.apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("folder", folder);
  formData.append("public_id", publicId);
  formData.append("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    config.cloudName
  )}/image/upload`;

  let res: Response;
  try {
    res = await fetchImpl(endpoint, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(25000),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error reaching Cloudinary.";
    throw new CloudinaryError(`Cloudinary upload failed: ${message}`, 502);
  }

  const data = (await res.json().catch(() => ({}))) as {
    secure_url?: string;
    public_id?: string;
    width?: number;
    height?: number;
    format?: string;
    error?: { message?: string };
  };

  if (!res.ok || !data.secure_url || !data.public_id) {
    if (res.status === 401 || res.status === 403) {
      throw new CloudinaryError(
        "Cloudinary rejected upload credentials. Verify CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
        401
      );
    }
    const reason = data.error?.message || `Cloudinary returned status ${res.status}.`;
    throw new CloudinaryError(`Cloudinary upload failed: ${reason}`, 502);
  }

  return {
    secureUrl: data.secure_url,
    publicId: data.public_id,
    width: typeof data.width === "number" ? data.width : undefined,
    height: typeof data.height === "number" ? data.height : undefined,
    format: typeof data.format === "string" ? data.format : undefined,
  };
}

/**
 * Best-effort signed deletion of an orphaned Cloudinary asset when no portfolio card uses it.
 */
export async function destroyCloudinaryAsset(
  publicId: string,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> {
  const trimmedId = publicId.trim();
  const config = getCloudinaryConfig();
  if (!config || !trimmedId) {
    return false;
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = signCloudinaryParams(
    {
      invalidate: "true",
      public_id: trimmedId,
      timestamp,
    },
    config.apiSecret
  );

  const formData = new FormData();
  formData.append("public_id", trimmedId);
  formData.append("invalidate", "true");
  formData.append("api_key", config.apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    config.cloudName
  )}/image/destroy`;

  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(12000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function getPortfolioStorePublicId(config: CloudinaryConfig): string {
  const cleanFolder = config.folder.replace(/^\/+|\/+$/g, "");
  return `${cleanFolder}/portfolio-projects.json`;
}

/**
 * Persists the full portfolio showcase JSON catalog as a versioned Cloudinary raw asset
 * so /admin edits survive deploys and work on read-only serverless hosts like Vercel.
 */
export async function uploadJsonStoreToCloudinary(
  payload: unknown,
  fetchImpl: typeof fetch = fetch
): Promise<{ secureUrl: string; publicId: string; version?: number }> {
  const config = getCloudinaryConfig();
  if (!config) {
    throw new CloudinaryError("Cloudinary is not configured.", 503);
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const publicId = getPortfolioStorePublicId(config);
  const signature = signCloudinaryParams(
    {
      invalidate: "true",
      overwrite: "true",
      public_id: publicId,
      timestamp,
    },
    config.apiSecret
  );

  const jsonBytes = Buffer.from(`${JSON.stringify(payload, null, 2)}\n`, "utf8");
  const formData = new FormData();
  formData.append(
    "file",
    new Blob([new Uint8Array(jsonBytes)], { type: "application/json" }),
    "portfolio-projects.json"
  );
  formData.append("api_key", config.apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("public_id", publicId);
  formData.append("overwrite", "true");
  formData.append("invalidate", "true");
  formData.append("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    config.cloudName
  )}/raw/upload`;

  let res: Response;
  try {
    res = await fetchImpl(endpoint, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(20000),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error reaching Cloudinary.";
    throw new CloudinaryError(`Failed to save portfolio catalog to Cloudinary: ${message}`, 502);
  }

  const data = (await res.json().catch(() => ({}))) as {
    secure_url?: string;
    public_id?: string;
    version?: number;
    error?: { message?: string };
  };

  if (!res.ok || !data.secure_url || !data.public_id) {
    if (res.status === 401 || res.status === 403) {
      throw new CloudinaryError(
        "Cloudinary rejected store credentials. Verify CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
        401
      );
    }
    const reason = data.error?.message || `Cloudinary returned status ${res.status}.`;
    throw new CloudinaryError(`Failed to save portfolio catalog to Cloudinary: ${reason}`, 502);
  }

  return {
    secureUrl: data.secure_url,
    publicId: data.public_id,
    version: typeof data.version === "number" ? data.version : undefined,
  };
}

/**
 * Fetches the persisted portfolio showcase JSON catalog from Cloudinary when present.
 * Uses Admin resource metadata so each new write version immediately bypasses CDN staleness.
 */
export async function readJsonStoreFromCloudinary(
  options: { fresh?: boolean } = {},
  fetchImpl: typeof fetch = fetch
): Promise<unknown | null> {
  const config = getCloudinaryConfig();
  if (!config) {
    return null;
  }

  const publicId = getPortfolioStorePublicId(config);
  const encodedPublicId = publicId
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");

  const metaEndpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    config.cloudName
  )}/resources/raw/upload/${encodedPublicId}`;

  const authHeader = `Basic ${Buffer.from(`${config.apiKey}:${config.apiSecret}`).toString("base64")}`;

  try {
    const fetchOpts: RequestInit & { next?: { revalidate?: number; tags?: string[] } } = {
      method: "GET",
      headers: { Authorization: authHeader },
      signal: AbortSignal.timeout(12000),
    };

    if (options.fresh) {
      fetchOpts.cache = "no-store";
    } else {
      fetchOpts.next = { revalidate: 20, tags: ["portfolio-showcase"] };
    }

    const metaRes = await fetchImpl(metaEndpoint, fetchOpts);
    if (metaRes.status === 404) {
      return null;
    }
    if (!metaRes.ok) {
      return null;
    }

    const meta = (await metaRes.json().catch(() => ({}))) as {
      secure_url?: string;
    };
    if (!meta.secure_url) {
      return null;
    }

    const dataRes = await fetchImpl(meta.secure_url, {
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    if (!dataRes.ok) {
      return null;
    }

    return (await dataRes.json()) as unknown;
  } catch {
    return null;
  }
}
