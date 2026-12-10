import { useEffect, useState } from "react";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import {
  db,
  handleFirestoreError,
  OperationType,
  requireVerifiedAdminUser,
  withAdminWriteRetry,
} from "../firebase";
import {
  buildMediaDbRef,
  extractMediaAssetId,
  isMediaDbRef,
  MAX_MEDIA_DATA_URL_LENGTH,
  MAX_RAW_VIDEO_BYTES,
  validateDataUrlForFirestore,
} from "./mediaRef";

export interface UploadedMediaResult {
  ref: string;
  assetId: string;
  type: "image" | "video";
  mimeType: string;
  fileName: string;
  byteSize: number;
  width?: number;
  height?: number;
}

const resolvedCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string | null>>();

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read file contents."));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read selected file."));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not decode image file."));
    img.src = src;
  });
}

async function prepareImagePayload(file: File): Promise<{
  dataUrl: string;
  mimeType: string;
  width?: number;
  height?: number;
}> {
  const rawDataUrl = await readFileAsDataUrl(file);
  const lowerType = (file.type || "").toLowerCase();

  // Preserve SVGs, animated GIFs, or already compact PNG/WebP/JPEG directly
  if (lowerType === "image/svg+xml" || lowerType === "image/gif") {
    if (rawDataUrl.length <= 920_000) {
      try {
        const img = await loadImageElement(rawDataUrl);
        return {
          dataUrl: rawDataUrl,
          mimeType: file.type || "image/png",
          width: img.naturalWidth || undefined,
          height: img.naturalHeight || undefined,
        };
      } catch {
        return { dataUrl: rawDataUrl, mimeType: file.type || "image/svg+xml" };
      }
    }
  }

  const img = await loadImageElement(rawDataUrl);
  const origW = img.naturalWidth || 1200;
  const origH = img.naturalHeight || 900;

  // Keep transparent/small images intact if already comfortably within Firestore limits
  if (rawDataUrl.length <= 600_000) {
    return {
      dataUrl: rawDataUrl,
      mimeType: file.type || "image/jpeg",
      width: origW,
      height: origH,
    };
  }

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas image processing unavailable in this browser.");
  }

  const maxDims = [2000, 1600, 1280, 960, 720];
  const qualities = [0.86, 0.78, 0.68, 0.56];
  const preserveAlpha = lowerType === "image/png" || lowerType === "image/webp";

  for (const maxDim of maxDims) {
    const scale = Math.min(1, maxDim / Math.max(origW, origH));
    const targetW = Math.max(1, Math.round(origW * scale));
    const targetH = Math.max(1, Math.round(origH * scale));
    canvas.width = targetW;
    canvas.height = targetH;
    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const candidateFormats = preserveAlpha
      ? ["image/webp", "image/jpeg"]
      : ["image/webp", "image/jpeg"];

    for (const mime of candidateFormats) {
      for (const q of qualities) {
        const out = canvas.toDataURL(mime, q);
        if (out.startsWith(`data:${mime}`) && out.length <= MAX_MEDIA_DATA_URL_LENGTH) {
          return {
            dataUrl: out,
            mimeType: mime,
            width: targetW,
            height: targetH,
          };
        }
      }
    }
  }

  throw new Error(
    "Image could not be compressed below Firestore's 1 MB document limit. Please use a smaller image."
  );
}

async function prepareVideoPayload(file: File): Promise<{
  dataUrl: string;
  mimeType: string;
}> {
  if (file.size > MAX_RAW_VIDEO_BYTES) {
    throw new Error(
      `Video file is ${(file.size / 1024).toFixed(0)} KB. Direct database storage supports clips up to ${Math.floor(MAX_RAW_VIDEO_BYTES / 1024)} KB.`
    );
  }
  const dataUrl = await readFileAsDataUrl(file);
  if (dataUrl.length > 940_000) {
    throw new Error(
      "Encoded video exceeds Firestore's 1 MB document limit. Please upload a shorter/compressed MP4 or WebM clip."
    );
  }
  return {
    dataUrl,
    mimeType: file.type || "video/mp4",
  };
}

export async function uploadMediaFileToFirestore(
  file: File,
  acceptKind: "image" | "video" | "any" = "any"
): Promise<UploadedMediaResult> {
  await requireVerifiedAdminUser(false);

  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");

  if (acceptKind === "image" && !isImage) {
    throw new Error("Please select an image file (PNG, JPG, WebP, GIF, or SVG).");
  }
  if (acceptKind === "video" && !isVideo) {
    throw new Error("Please select a video file (MP4 or WebM).");
  }
  if (!isImage && !isVideo) {
    throw new Error("Unsupported file type. Please upload an image or video.");
  }

  let dataUrl: string;
  let mimeType: string;
  let width: number | undefined;
  let height: number | undefined;

  if (isImage) {
    const prepared = await prepareImagePayload(file);
    dataUrl = prepared.dataUrl;
    mimeType = prepared.mimeType;
    width = prepared.width;
    height = prepared.height;
  } else {
    const prepared = await prepareVideoPayload(file);
    dataUrl = prepared.dataUrl;
    mimeType = prepared.mimeType;
  }

  const validation = validateDataUrlForFirestore(dataUrl);
  if (!validation.ok) {
    throw new Error(validation.reason);
  }

  const rand = Math.random().toString(36).slice(2, 8);
  const assetId = `m_${Date.now()}_${rand}`;
  const refStr = buildMediaDbRef(assetId);
  const cleanFileName = (file.name || "upload").slice(0, 200);

  try {
    await withAdminWriteRetry(async (uid) => {
      const payload: Record<string, unknown> = {
        id: assetId,
        dataUrl,
        mimeType: mimeType.slice(0, 100),
        fileName: cleanFileName,
        byteSize: dataUrl.length,
        uploadedBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (typeof width === "number" && width > 0 && width <= 20000) {
        payload.width = Math.round(width);
      }
      if (typeof height === "number" && height > 0 && height <= 20000) {
        payload.height = Math.round(height);
      }

      await setDoc(doc(db, "mediaAssets", assetId), payload);
    });
  } catch (err) {
    if (
      err instanceof Error &&
      (err.message.includes("Not authenticated") ||
        err.message.includes("email is not verified"))
    ) {
      throw err;
    }
    handleFirestoreError(err, OperationType.CREATE, `mediaAssets/${assetId}`);
  }

  resolvedCache.set(refStr, dataUrl);

  return {
    ref: refStr,
    assetId,
    type: validation.kind,
    mimeType,
    fileName: cleanFileName,
    byteSize: dataUrl.length,
    width,
    height,
  };
}

export async function resolveMediaRef(src: string): Promise<string | null> {
  if (!src) return null;
  if (!isMediaDbRef(src)) return src;

  const cached = resolvedCache.get(src);
  if (cached) return cached;

  const existingPromise = inflightRequests.get(src);
  if (existingPromise) return existingPromise;

  const assetId = extractMediaAssetId(src);
  if (!assetId) return null;

  const promise = (async () => {
    try {
      const snap = await getDoc(doc(db, "mediaAssets", assetId));
      if (!snap.exists()) return null;
      const dataUrl = snap.data()?.dataUrl;
      if (typeof dataUrl === "string" && dataUrl.length > 0) {
        resolvedCache.set(src, dataUrl);
        return dataUrl;
      }
      return null;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(src);
    }
  })();

  inflightRequests.set(src, promise);
  return promise;
}

export function useResolvedMediaSrc(src: string | undefined): {
  resolvedSrc: string | null;
  loading: boolean;
} {
  const cleanSrc = src ?? "";
  const needsDbLookup = isMediaDbRef(cleanSrc);

  const [state, setState] = useState<{ src: string; resolved: string | null }>(() => ({
    src: cleanSrc,
    resolved: needsDbLookup ? resolvedCache.get(cleanSrc) ?? null : cleanSrc || null,
  }));

  useEffect(() => {
    if (!cleanSrc) {
      setState({ src: "", resolved: null });
      return;
    }
    if (!isMediaDbRef(cleanSrc)) {
      setState({ src: cleanSrc, resolved: cleanSrc });
      return;
    }

    const hit = resolvedCache.get(cleanSrc);
    if (hit) {
      setState({ src: cleanSrc, resolved: hit });
      return;
    }

    let cancelled = false;
    setState({ src: cleanSrc, resolved: null });
    void resolveMediaRef(cleanSrc).then((dataUrl) => {
      if (!cancelled) {
        setState({ src: cleanSrc, resolved: dataUrl });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [cleanSrc]);

  if (!cleanSrc) {
    return { resolvedSrc: null, loading: false };
  }
  if (!needsDbLookup) {
    return { resolvedSrc: cleanSrc, loading: false };
  }
  if (state.src === cleanSrc && state.resolved) {
    return { resolvedSrc: state.resolved, loading: false };
  }
  const hitNow = resolvedCache.get(cleanSrc);
  if (hitNow) {
    return { resolvedSrc: hitNow, loading: false };
  }
  return { resolvedSrc: null, loading: state.src !== cleanSrc || state.resolved === null };
}
