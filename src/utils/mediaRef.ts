export const MEDIA_REF_PREFIX = "db://media/";
export const MAX_MEDIA_DATA_URL_LENGTH = 880_000;
export const MAX_RAW_VIDEO_BYTES = 680_000;

export function isMediaDbRef(src: string | undefined | null): boolean {
  return typeof src === "string" && src.startsWith(MEDIA_REF_PREFIX);
}

export function extractMediaAssetId(src: string): string | null {
  if (!isMediaDbRef(src)) return null;
  const rawId = src.slice(MEDIA_REF_PREFIX.length).trim();
  if (!rawId || !/^[a-zA-Z0-9_-]{1,120}$/.test(rawId)) return null;
  return rawId;
}

export function buildMediaDbRef(assetId: string): string {
  const clean = assetId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 120);
  if (!clean) {
    throw new Error("Invalid media asset ID.");
  }
  return `${MEDIA_REF_PREFIX}${clean}`;
}

export function validateDataUrlForFirestore(
  dataUrl: string
): { ok: true; kind: "image" | "video" } | { ok: false; reason: string } {
  if (typeof dataUrl !== "string" || dataUrl.length < 16) {
    return { ok: false, reason: "Invalid media payload." };
  }
  const isImage = dataUrl.startsWith("data:image/");
  const isVideo = dataUrl.startsWith("data:video/");
  if (!isImage && !isVideo) {
    return {
      ok: false,
      reason: "Only image and video files can be uploaded directly.",
    };
  }
  if (dataUrl.length > 940_000) {
    return {
      ok: false,
      reason:
        "File is too large for Firestore's 1 MB document limit. Please choose a smaller or shorter clip.",
    };
  }
  return { ok: true, kind: isImage ? "image" : "video" };
}
