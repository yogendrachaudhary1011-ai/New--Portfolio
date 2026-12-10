import type { SiteConfigData } from "../data/types";

export interface ParsedAdminError {
  title?: string;
  message: string;
  isAuthError: boolean;
  isPermissionError: boolean;
  rawError?: string;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Recursively strips `undefined` properties from plain objects and arrays
 * while preserving Firestore sentinel/class instances (FieldValue, Timestamp, Date).
 */
export function stripUndefinedForFirestore<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((v) => v !== undefined)
      .map((v) => stripUndefinedForFirestore(v)) as unknown as T;
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (v !== undefined) {
        out[k] = stripUndefinedForFirestore(v);
      }
    }
    return out as T;
  }
  return value;
}

export function areSiteConfigsEquivalent(
  a: SiteConfigData,
  b: SiteConfigData
): boolean {
  const pickEditable = (cfg: SiteConfigData) => ({
    siteMeta: cfg.siteMeta,
    heroPortrait: cfg.heroPortrait,
    featuredSlides: cfg.featuredSlides,
    services: cfg.services,
    testimonials: cfg.testimonials,
    about: cfg.about,
    personalCategories: cfg.personalCategories,
    dictionaries: cfg.dictionaries,
  });
  return JSON.stringify(pickEditable(a)) === JSON.stringify(pickEditable(b));
}

export function isAuthorizedAdminEmail(
  email: string | null | undefined,
  primaryEmail: string
): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === primaryEmail.trim().toLowerCase();
}

export function isRetryableAuthOrPermissionError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = "code" in err ? String((err as { code?: unknown }).code ?? "") : "";
  const msg = err instanceof Error ? err.message : String(err);
  const combined = `${code} ${msg}`.toLowerCase();
  return (
    combined.includes("permission-denied") ||
    combined.includes("permission_denied") ||
    combined.includes("unauthenticated") ||
    combined.includes("missing or insufficient permissions") ||
    combined.includes("auth/user-token-expired") ||
    combined.includes("auth/id-token-expired")
  );
}

export function parseAdminError(err: unknown, fallback = "Operation failed."): ParsedAdminError {
  const rawMsg = err instanceof Error ? err.message : String(err || fallback);

  // Check if thrown by handleFirestoreError JSON envelope
  if (rawMsg.startsWith("{")) {
    try {
      const parsed = JSON.parse(rawMsg) as {
        error?: string;
        operationType?: string;
        path?: string | null;
        authInfo?: {
          userId?: string | null;
          email?: string | null;
          emailVerified?: boolean | null;
        };
      };
      if (parsed && typeof parsed === "object" && "error" in parsed) {
        const inner = String(parsed.error ?? "");
        const lowerInner = inner.toLowerCase();
        const uid = parsed.authInfo?.userId;
        const email = parsed.authInfo?.email;
        const verified = parsed.authInfo?.emailVerified;

        if (!uid) {
          return {
            title: "Authentication Required",
            message: "Authentication session missing. Please sign in with Google again.",
            isAuthError: true,
            isPermissionError: true,
            rawError: inner,
          };
        }
        if (verified === false) {
          return {
            title: "Email Verification Required",
            message: `Google account (${email ?? uid}) does not have a verified email.`,
            isAuthError: true,
            isPermissionError: true,
            rawError: inner,
          };
        }
        if (
          lowerInner.includes("unauthenticated") ||
          lowerInner.includes("user-token-expired")
        ) {
          return {
            title: "Session Expired",
            message: "Your sign-in session expired. Click Re-authenticate with Google and save again.",
            isAuthError: true,
            isPermissionError: true,
            rawError: inner,
          };
        }
        if (
          lowerInner.includes("permission-denied") ||
          lowerInner.includes("permission_denied") ||
          lowerInner.includes("missing or insufficient permissions")
        ) {
          return {
            title: "Permission Denied",
            message: `Permission denied for ${email ?? uid}${parsed.path ? ` (${parsed.path})` : ""}. Please re-authenticate or confirm this account is an authorized admin.`,
            isAuthError: true,
            isPermissionError: true,
            rawError: inner,
          };
        }
        return {
          message: inner || fallback,
          isAuthError: false,
          isPermissionError: false,
          rawError: inner,
        };
      }
    } catch {
      // Fall through to non-JSON error parsing
    }
  }

  const code =
    err && typeof err === "object" && "code" in err
      ? String((err as { code?: unknown }).code ?? "")
      : "";
  const lower = `${code} ${rawMsg}`.toLowerCase();

  if (code === "auth/unauthorized-domain") {
    const host =
      typeof window !== "undefined" ? window.location.hostname : "this domain";
    return {
      title: "Domain Not Authorized",
      message: `Domain "${host}" is not authorized in Firebase Authentication. Add "${host}" under Firebase Console -> Authentication -> Settings -> Authorized domains.`,
      isAuthError: true,
      isPermissionError: false,
      rawError: rawMsg,
    };
  }
  if (code === "auth/popup-blocked") {
    return {
      title: "Popup Blocked",
      message: "Sign-in popup was blocked by your browser. Allow popups for this site and try again.",
      isAuthError: true,
      isPermissionError: false,
      rawError: rawMsg,
    };
  }
  if (
    lower.includes("not authenticated") ||
    lower.includes("signed in") ||
    lower.includes("session expired") ||
    lower.includes("auth/user-token-expired") ||
    lower.includes("auth/requires-recent-login") ||
    lower.includes("auth/network-request-failed") ||
    lower.includes("unauthenticated")
  ) {
    return {
      title: "Authentication Required",
      message: rawMsg || "Authentication session expired. Please sign in with Google again.",
      isAuthError: true,
      isPermissionError: false,
      rawError: rawMsg,
    };
  }
  if (
    lower.includes("permission-denied") ||
    lower.includes("missing or insufficient permissions")
  ) {
    return {
      title: "Permission Denied",
      message: "Firestore permission denied. Please re-authenticate with your admin Google account.",
      isAuthError: true,
      isPermissionError: true,
      rawError: rawMsg,
    };
  }

  return {
    message: rawMsg || fallback,
    isAuthError: false,
    isPermissionError: false,
    rawError: rawMsg,
  };
}

export function validateSiteConfigPayloadBounds(payload: Record<string, unknown>): {
  ok: true;
} | {
  ok: false;
  reason: string;
} {
  const required = [
    "siteMeta",
    "heroPortrait",
    "featuredSlides",
    "services",
    "testimonials",
    "about",
    "personalCategories",
    "dictionaries",
    "updatedBy",
    "updatedAt",
  ];
  for (const key of required) {
    if (!(key in payload) || payload[key] === undefined) {
      return { ok: false, reason: `Missing required field "${key}" in siteConfig.` };
    }
  }
  if (typeof payload.heroPortrait !== "string" || payload.heroPortrait.length < 1 || payload.heroPortrait.length > 1000) {
    return { ok: false, reason: "Hero portrait must be a non-empty string up to 1000 characters." };
  }
  if (!Array.isArray(payload.featuredSlides) || payload.featuredSlides.length > 30) {
    return { ok: false, reason: "Featured slides must contain at most 30 items." };
  }
  if (!Array.isArray(payload.services) || payload.services.length > 24) {
    return { ok: false, reason: "Services must contain at most 24 items." };
  }
  if (!Array.isArray(payload.testimonials) || payload.testimonials.length > 30) {
    return { ok: false, reason: "Testimonials must contain at most 30 items." };
  }
  if (!Array.isArray(payload.personalCategories) || payload.personalCategories.length > 12) {
    return { ok: false, reason: "Personal categories must contain at most 12 items." };
  }
  const dicts = payload.dictionaries;
  if (!dicts || typeof dicts !== "object" || !("en" in dicts) || !("ne" in dicts)) {
    return { ok: false, reason: "Dictionaries must contain both 'en' and 'ne' objects." };
  }
  const dictKeys = Object.keys(dicts as Record<string, unknown>);
  if (dictKeys.length !== 2 || !dictKeys.includes("en") || !dictKeys.includes("ne")) {
    return { ok: false, reason: "Dictionaries must contain only 'en' and 'ne'." };
  }
  return { ok: true };
}
