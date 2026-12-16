"use client";

import React, { useEffect, useState } from "react";
import "@/styles/inner-pages.css";

interface PrivatePdfViewerProps {
  slug: string;
  displayName: string;
}

interface PdfMetaPayload {
  ok?: boolean;
  displayName?: string;
  size?: number;
  chunkSize?: number;
  totalChunks?: number;
  filename?: string;
  error?: string;
}

function formatMb(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(1);
}

/**
 * Loads the private Portfolio PDF via chunked requests (<=2 MB per call so Vercel
 * Serverless Limits are never exceeded) and renders it natively in the browser.
 */
export default function PrivatePdfViewer({ slug, displayName }: PrivatePdfViewerProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadedBytes, setLoadedBytes] = useState(0);
  const [totalBytes, setTotalBytes] = useState(0);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [downloadFilename, setDownloadFilename] = useState("TechForbs-Company-Profile.pdf");

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;
    const controller = new AbortController();

    async function loadPdfDocument() {
      try {
        const metaRes = await fetch(
          `/api/portfolio-pdf?slug=${encodeURIComponent(slug)}&meta=1`,
          { cache: "no-store", signal: controller.signal }
        );
        const meta = (await metaRes.json().catch(() => ({}))) as PdfMetaPayload;
        if (!metaRes.ok || !meta.ok || !meta.totalChunks || !meta.size) {
          throw new Error(meta.error || "This private portfolio link is no longer active.");
        }

        if (cancelled) return;
        setTotalBytes(meta.size);
        if (meta.filename) setDownloadFilename(meta.filename);

        const totalChunks = meta.totalChunks;
        const parts: Uint8Array[] = new Array(totalChunks);
        let received = 0;

        // Fetch 4 chunks concurrently for fast initial display
        const concurrency = 4;
        let nextIndex = 0;

        async function worker() {
          while (!cancelled) {
            const idx = nextIndex;
            nextIndex += 1;
            if (idx >= totalChunks) return;

            const chunkRes = await fetch(
              `/api/portfolio-pdf?slug=${encodeURIComponent(slug)}&part=${idx}`,
              { cache: "no-store", signal: controller.signal }
            );
            if (!chunkRes.ok) {
              throw new Error(
                chunkRes.status === 404
                  ? "This private portfolio link has expired."
                  : "Unable to load portfolio document chunk."
              );
            }

            const arr = new Uint8Array(await chunkRes.arrayBuffer());
            parts[idx] = arr;
            received += arr.byteLength;
            if (!cancelled) {
              setLoadedBytes(received);
            }
          }
        }

        await Promise.all(
          Array.from({ length: Math.min(concurrency, totalChunks) }, () => worker())
        );

        if (cancelled) return;

        const merged = new Uint8Array(received);
        let offset = 0;
        for (const chunk of parts) {
          merged.set(chunk, offset);
          offset += chunk.byteLength;
        }

        const pdfBlob = new Blob([merged], { type: "application/pdf" });
        objectUrl = URL.createObjectURL(pdfBlob);
        setBlobUrl(objectUrl);
        setStatus("ready");
      } catch (err) {
        if (cancelled || controller.signal.aborted) return;
        setErrorMsg(
          err instanceof Error ? err.message : "Unable to open this private portfolio deck."
        );
        setStatus("error");
      }
    }

    void loadPdfDocument();

    return () => {
      cancelled = true;
      controller.abort();
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [slug]);

  const pct =
    totalBytes > 0 ? Math.min(100, Math.round((loadedBytes / totalBytes) * 100)) : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#0a0c10",
        color: "#ffffff",
      }}
    >
      {/* Top Confidential Viewer Bar */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "12px 20px",
          backgroundColor: "#111520",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          flexWrap: "wrap",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img
            src="/images/brand/techforbs-emblem.webp"
            alt="TechForbs brand mark"
            title="TechForbs"
            width={32}
            height={21}
            style={{ width: "32px", height: "auto", display: "block" }}
          />
          <div>
            <div style={{ fontSize: "15px", fontWeight: 700, color: "#f8fafc" }}>
              {displayName}
            </div>
            <div style={{ fontSize: "12px", color: "#94a3b8" }}>
              Private Client Portfolio Deck · TechForbs
            </div>
          </div>
        </div>

        {status === "ready" && blobUrl && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <a
              href={blobUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "8px 14px",
                borderRadius: "8px",
                border: "1px solid rgba(0, 190, 255, 0.45)",
                color: "#00beff",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Open Fullscreen ↗
            </a>
            <a
              href={blobUrl}
              download={downloadFilename}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #0077ff 0%, #00beff 100%)",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Download PDF ({totalBytes ? `${formatMb(totalBytes)} MB` : "PDF"})
            </a>
          </div>
        )}
      </header>

      {/* Main Content Stage */}
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column" }}>
        {status === "loading" && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "32px 20px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "440px",
                padding: "28px",
                borderRadius: "16px",
                backgroundColor: "#121622",
                border: "1px solid rgba(0, 190, 255, 0.22)",
              }}
            >
              <div style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>
                Loading {displayName}...
              </div>
              <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "18px" }}>
                Preparing private PDF deck ({pct}%{" "}
                {totalBytes > 0 ? `· ${formatMb(loadedBytes)} / ${formatMb(totalBytes)} MB` : ""})
              </p>
              <div
                style={{
                  width: "100%",
                  height: "8px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: "100%",
                    borderRadius: "999px",
                    background: "linear-gradient(90deg, #0077ff 0%, #00beff 100%)",
                    transition: "width 0.18s ease-out",
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {status === "error" && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "32px 20px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                maxWidth: "440px",
                padding: "28px",
                borderRadius: "16px",
                backgroundColor: "#141824",
                border: "1px solid rgba(248, 113, 113, 0.35)",
              }}
            >
              <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                Private Link Unavailable
              </div>
              <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6 }}>
                {errorMsg || "This private portfolio deck link is inactive or has been rotated."}
              </p>
            </div>
          </div>
        )}

        {status === "ready" && blobUrl && (
          <>
            <iframe
              src={`${blobUrl}#view=FitH&toolbar=1`}
              title={displayName}
              style={{
                flex: 1,
                width: "100%",
                height: "100%",
                border: "none",
                backgroundColor: "#1a1d24",
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}
