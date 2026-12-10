import test from "node:test";
import assert from "node:assert/strict";
import {
  buildMediaDbRef,
  extractMediaAssetId,
  isMediaDbRef,
  MEDIA_REF_PREFIX,
  validateDataUrlForFirestore,
} from "./mediaRef";
import {
  getEnabledLocales,
  hydrateArticle,
  hydrateProject,
  mergeSiteConfig,
  resolveEffectiveLocale,
  resolveManagedCollection,
} from "./siteConfigMerge";
import { computeDocumentMeta } from "./documentMeta";
import { serverTimestamp, Timestamp } from "firebase/firestore";
import {
  areSiteConfigsEquivalent,
  isAuthorizedAdminEmail,
  isRetryableAuthOrPermissionError,
  parseAdminError,
  stripUndefinedForFirestore,
  validateSiteConfigPayloadBounds,
} from "./adminAuth";
import { DEFAULT_SITE_CONFIG } from "../data/defaults";
import { projects } from "../data/projects";
import { articles } from "../data/articles";

test("isMediaDbRef identifies db://media/ references accurately", () => {
  assert.equal(isMediaDbRef(`${MEDIA_REF_PREFIX}asset_123`), true);
  assert.equal(isMediaDbRef("https://example.com/photo.jpg"), false);
  assert.equal(isMediaDbRef("/images/hero.png"), false);
  assert.equal(isMediaDbRef(null), false);
  assert.equal(isMediaDbRef(undefined), false);
});

test("extractMediaAssetId validates and extracts safe IDs", () => {
  assert.equal(extractMediaAssetId("db://media/hero_photo-1"), "hero_photo-1");
  assert.equal(extractMediaAssetId("db://media/"), null);
  assert.equal(extractMediaAssetId("db://media/bad/slash"), null);
  assert.equal(extractMediaAssetId("https://cdn.example.com/a.jpg"), null);
});

test("buildMediaDbRef sanitizes IDs and rejects empty ones", () => {
  assert.equal(buildMediaDbRef("abc-123_XYZ"), "db://media/abc-123_XYZ");
  assert.equal(buildMediaDbRef("a!b@c#"), "db://media/abc");
  assert.throws(() => buildMediaDbRef("!!!"), /Invalid media asset ID/);
});

test("validateDataUrlForFirestore accepts image/video payloads within Firestore bounds", () => {
  const validImg =
    "data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=";
  assert.deepEqual(validateDataUrlForFirestore(validImg), {
    ok: true,
    kind: "image",
  });

  const validVid =
    "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDE=";
  assert.deepEqual(validateDataUrlForFirestore(validVid), {
    ok: true,
    kind: "video",
  });

  const invalidType = validateDataUrlForFirestore(
    "data:text/plain;base64,SGVsbG8="
  );
  assert.equal(invalidType.ok, false);

  const oversized = `data:image/png;base64,${"A".repeat(945_000)}`;
  assert.equal(oversized.length > 940_000, true);
  assert.equal(validateDataUrlForFirestore(oversized).ok, false);
});

test("mergeSiteConfig hydrates EN/NE dictionaries cleanly over partial and legacy EN/CS Firestore docs", () => {
  const legacyPartial = {
    siteMeta: {
      name: "Custom Designer",
    },
    dictionaries: {
      en: {
        nav: {
          work: "Projects",
        },
        hero: {
          place: "Prague Studio",
        },
      },
      cs: {
        nav: {
          work: "Projekty",
        },
      },
      ne: {
        nav: {
          work: "परियोजनाहरू",
        },
      },
    },
  } as unknown as Parameters<typeof mergeSiteConfig>[0];

  const merged = mergeSiteConfig(legacyPartial, DEFAULT_SITE_CONFIG);

  assert.equal(merged.siteMeta.name, "Custom Designer");
  assert.equal(merged.siteMeta.email, DEFAULT_SITE_CONFIG.siteMeta.email);
  assert.equal(merged.dictionaries.en.nav.work, "Projects");
  assert.equal(
    merged.dictionaries.en.nav.about,
    DEFAULT_SITE_CONFIG.dictionaries.en.nav.about
  );
  assert.equal(merged.dictionaries.en.hero.place, "Prague Studio");
  assert.deepEqual(
    merged.dictionaries.en.privacy,
    DEFAULT_SITE_CONFIG.dictionaries.en.privacy
  );
  assert.deepEqual(
    merged.dictionaries.en.personal.filters,
    DEFAULT_SITE_CONFIG.dictionaries.en.personal.filters
  );
  assert.equal(merged.dictionaries.ne.nav.work, "परियोजनाहरू");
  assert.deepEqual(
    merged.dictionaries.ne.work.metaLabels,
    DEFAULT_SITE_CONFIG.dictionaries.ne.work.metaLabels
  );
  assert.equal(
    "cs" in (merged.dictionaries as unknown as Record<string, unknown>),
    false
  );
});

test("hydrateProject and hydrateArticle normalize legacy { en, cs } payloads into { en, ne }", () => {
  const legacyProject = {
    ...projects[0],
    title: { en: "Legacy Project", cs: "Starý projekt" },
    summary: { en: "Summary text", cs: "Shrnutí" },
    tileDescription: { en: "Tile copy", cs: "Popis" },
  } as unknown as Parameters<typeof hydrateProject>[0];

  const hydratedProj = hydrateProject(legacyProject);
  assert.equal(typeof hydratedProj.title, "object");
  if (typeof hydratedProj.title !== "string") {
    assert.equal(hydratedProj.title.en, "Legacy Project");
    assert.ok(hydratedProj.title.ne.length > 0);
    assert.equal(
      "cs" in (hydratedProj.title as unknown as Record<string, unknown>),
      false
    );
  }
  assert.ok((hydratedProj.summary?.ne.length ?? 0) > 0);

  const legacyArticle = {
    ...articles[0],
    title: { en: "Legacy Article", cs: "Článek" },
    description: { en: "Desc EN", cs: "Desc CS" },
  } as unknown as Parameters<typeof hydrateArticle>[0];

  const hydratedArt = hydrateArticle(legacyArticle);
  assert.equal(hydratedArt.title.en, "Legacy Article");
  assert.ok(hydratedArt.title.ne.length > 0);
  assert.equal(
    "cs" in (hydratedArt.title as unknown as Record<string, unknown>),
    false
  );
});

test("getEnabledLocales and resolveEffectiveLocale respect admin language toggles and prevent empty locale state", () => {
  assert.deepEqual(
    getEnabledLocales(DEFAULT_SITE_CONFIG.siteMeta.languagesEnabled),
    ["en"]
  );
  assert.deepEqual(getEnabledLocales({ en: true, ne: true }), ["en", "ne"]);
  assert.deepEqual(getEnabledLocales({ en: false, ne: true }), ["ne"]);
  assert.deepEqual(getEnabledLocales({ en: false, ne: false }), ["en"]);

  assert.equal(resolveEffectiveLocale("ne", ["en"]), "en");
  assert.equal(resolveEffectiveLocale("en", ["ne"]), "ne");
  assert.equal(resolveEffectiveLocale("ne", ["en", "ne"]), "ne");

  const legacyMerged = mergeSiteConfig({}, DEFAULT_SITE_CONFIG);
  assert.deepEqual(legacyMerged.siteMeta.languagesEnabled, {
    en: true,
    ne: false,
  });
});

test("mergeSiteConfig preserves intentionally emptied arrays and db://media/ overrides", () => {
  const custom = mergeSiteConfig(
    {
      heroPortrait: "db://media/m_custom_portrait",
      featuredSlides: [],
      services: [],
      testimonials: [],
      about: {
        introImage: "db://media/m_about_intro",
        photos: [],
        skills: [],
        tools: [],
        albums: [],
      },
      dictionaries: {
        en: {
          ...DEFAULT_SITE_CONFIG.dictionaries.en,
          hero: {
            ...DEFAULT_SITE_CONFIG.dictionaries.en.hero,
            rest: [],
          },
          about: {
            ...DEFAULT_SITE_CONFIG.dictionaries.en.about,
            intro: {
              ...DEFAULT_SITE_CONFIG.dictionaries.en.about.intro,
              paragraphs: [],
            },
            sections: [],
          },
          privacy: {
            ...DEFAULT_SITE_CONFIG.dictionaries.en.privacy,
            rightsItems: [],
          },
        },
        ne: DEFAULT_SITE_CONFIG.dictionaries.ne,
      },
    },
    DEFAULT_SITE_CONFIG
  );

  assert.equal(custom.heroPortrait, "db://media/m_custom_portrait");
  assert.equal(custom.about.introImage, "db://media/m_about_intro");
  assert.deepEqual(custom.featuredSlides, []);
  assert.deepEqual(custom.services, []);
  assert.deepEqual(custom.testimonials, []);
  assert.deepEqual(custom.about.photos, []);
  assert.deepEqual(custom.about.skills, []);
  assert.deepEqual(custom.about.tools, []);
  assert.deepEqual(custom.about.albums, []);
  assert.deepEqual(custom.dictionaries.en.hero.rest, []);
  assert.deepEqual(custom.dictionaries.en.about.intro.paragraphs, []);
  assert.deepEqual(custom.dictionaries.en.about.sections, []);
  assert.deepEqual(custom.dictionaries.en.privacy.rightsItems, []);
});

test("resolveManagedCollection keeps intentionally emptied/deleted collections empty once seeded", () => {
  const unseeded = resolveManagedCollection({
    snapshotDocs: [],
    snapshotEmpty: true,
    isMarkedSeeded: false,
    defaults: projects,
  });
  assert.equal(unseeded.seeded, false);
  assert.equal(unseeded.items.length, projects.length);

  const cleared = resolveManagedCollection({
    snapshotDocs: [],
    snapshotEmpty: true,
    isMarkedSeeded: true,
    defaults: projects,
  });
  assert.equal(cleared.seeded, true);
  assert.deepEqual(cleared.items, []);

  const populated = resolveManagedCollection({
    snapshotDocs: [projects[0]],
    snapshotEmpty: false,
    isMarkedSeeded: false,
    defaults: projects,
  });
  assert.equal(populated.seeded, true);
  assert.equal(populated.items.length, 1);
});

test("computeDocumentMeta updates document title and description dynamically from siteConfig and route", () => {
  const editedConfig = mergeSiteConfig(
    {
      siteMeta: {
        ...DEFAULT_SITE_CONFIG.siteMeta,
        name: "Aarav Shrestha",
        role: "Lead Staff Designer",
      },
      dictionaries: {
        en: {
          ...DEFAULT_SITE_CONFIG.dictionaries.en,
          nav: {
            ...DEFAULT_SITE_CONFIG.dictionaries.en.nav,
            role: "Design Director",
          },
          work: {
            ...DEFAULT_SITE_CONFIG.dictionaries.en.work,
            pageHeading: "Craft & Systems",
            pageIntro: "Selected design systems and product case studies.",
          },
        },
        ne: DEFAULT_SITE_CONFIG.dictionaries.ne,
      },
    },
    DEFAULT_SITE_CONFIG
  );

  const homeMeta = computeDocumentMeta({
    route: "/",
    locale: "en",
    siteConfig: editedConfig,
    projects,
    articles,
  });
  assert.equal(homeMeta.title, "Aarav Shrestha — Design Director");
  assert.ok(homeMeta.description.includes("Selected design systems"));

  const workMeta = computeDocumentMeta({
    route: "/work",
    locale: "en",
    siteConfig: editedConfig,
    projects,
    articles,
  });
  assert.equal(workMeta.title, "Craft & Systems — Aarav Shrestha");

  const adminMeta = computeDocumentMeta({
    route: "/admin",
    locale: "en",
    siteConfig: editedConfig,
    projects,
    articles,
  });
  assert.equal(adminMeta.title, "Admin — Aarav Shrestha");
});

test("isAuthorizedAdminEmail compares emails case-insensitively and trims whitespace", () => {
  assert.equal(
    isAuthorizedAdminEmail("  YogendraChaudhary1011@GMAIL.COM ", "yogendrachaudhary1011@gmail.com"),
    true
  );
  assert.equal(
    isAuthorizedAdminEmail("other@gmail.com", "yogendrachaudhary1011@gmail.com"),
    false
  );
  assert.equal(isAuthorizedAdminEmail(null, "yogendrachaudhary1011@gmail.com"), false);
});

test("isRetryableAuthOrPermissionError identifies transient token/permission errors", () => {
  assert.equal(
    isRetryableAuthOrPermissionError({ code: "permission-denied", message: "Missing permissions" }),
    true
  );
  assert.equal(
    isRetryableAuthOrPermissionError(new Error("FirebaseError: Missing or insufficient permissions.")),
    true
  );
  assert.equal(
    isRetryableAuthOrPermissionError({ code: "auth/user-token-expired", message: "Expired" }),
    true
  );
  assert.equal(isRetryableAuthOrPermissionError(new Error("Network offline")), false);
});

test("parseAdminError extracts human-readable messages from handleFirestoreError JSON envelopes and Auth errors", () => {
  const missingSessionJson = JSON.stringify({
    error: "Missing or insufficient permissions.",
    operationType: "write",
    path: "siteConfig/main",
    authInfo: { userId: null, email: null, emailVerified: null, providerInfo: [] },
  });
  const missingSession = parseAdminError(new Error(missingSessionJson));
  assert.equal(missingSession.isAuthError, true);
  assert.match(missingSession.message, /session missing/i);

  const permDeniedJson = JSON.stringify({
    error: "permission-denied: Missing or insufficient permissions.",
    operationType: "write",
    path: "siteConfig/main",
    authInfo: {
      userId: "uid_123",
      email: "user@example.com",
      emailVerified: true,
      providerInfo: [],
    },
  });
  const permDenied = parseAdminError(new Error(permDeniedJson));
  assert.equal(permDenied.isAuthError, true);
  assert.equal(permDenied.isPermissionError, true);
  assert.match(permDenied.message, /user@example\.com/);
  assert.match(permDenied.message, /siteConfig\/main/);

  const unverifiedJson = JSON.stringify({
    error: "permission-denied",
    operationType: "write",
    path: "projects/test",
    authInfo: {
      userId: "uid_123",
      email: "unverified@example.com",
      emailVerified: false,
      providerInfo: [],
    },
  });
  const unverified = parseAdminError(new Error(unverifiedJson));
  assert.equal(unverified.isAuthError, true);
  assert.match(unverified.message, /verified/i);

  const popupErr = parseAdminError({ code: "auth/popup-blocked", message: "Popup blocked" });
  assert.equal(popupErr.isAuthError, true);
  assert.match(popupErr.message, /popup/i);
});

test("validateSiteConfigPayloadBounds validates siteConfig fields and rejects missing or oversized bounds", () => {
  const validPayload = {
    siteMeta: DEFAULT_SITE_CONFIG.siteMeta,
    heroPortrait: DEFAULT_SITE_CONFIG.heroPortrait,
    featuredSlides: DEFAULT_SITE_CONFIG.featuredSlides,
    services: DEFAULT_SITE_CONFIG.services,
    testimonials: DEFAULT_SITE_CONFIG.testimonials,
    about: DEFAULT_SITE_CONFIG.about,
    personalCategories: DEFAULT_SITE_CONFIG.personalCategories,
    dictionaries: DEFAULT_SITE_CONFIG.dictionaries,
    updatedBy: "uid_owner",
    updatedAt: new Date(),
  };
  assert.deepEqual(validateSiteConfigPayloadBounds(validPayload), { ok: true });

  const badPortrait = validateSiteConfigPayloadBounds({
    ...validPayload,
    heroPortrait: "",
  });
  assert.equal(badPortrait.ok, false);

  const badDicts = validateSiteConfigPayloadBounds({
    ...validPayload,
    dictionaries: { en: DEFAULT_SITE_CONFIG.dictionaries.en },
  });
  assert.equal(badDicts.ok, false);
});

test("stripUndefinedForFirestore strips undefined fields while preserving serverTimestamp and Timestamp instances", () => {
  const createdTs = Timestamp.now();
  const updatedSentinel = serverTimestamp();
  const dateObj = new Date("2026-01-01T00:00:00Z");

  const sanitized = stripUndefinedForFirestore({
    slug: "eqvista",
    optionalEmpty: undefined,
    nested: {
      keep: "hello",
      drop: undefined,
      arr: ["a", undefined, "b"],
    },
    createdAt: createdTs,
    updatedAt: updatedSentinel,
    exportedAt: dateObj,
  });

  assert.equal("optionalEmpty" in sanitized, false);
  assert.equal("drop" in sanitized.nested, false);
  assert.deepEqual(sanitized.nested.arr, ["a", "b"]);
  assert.equal(sanitized.createdAt, createdTs);
  assert.equal(sanitized.createdAt instanceof Timestamp, true);
  assert.equal(sanitized.updatedAt, updatedSentinel);
  assert.equal(
    Object.getPrototypeOf(sanitized.updatedAt),
    Object.getPrototypeOf(updatedSentinel)
  );
  assert.equal(sanitized.exportedAt, dateObj);
});

test("areSiteConfigsEquivalent ignores updatedBy and updatedAt metadata while detecting real edits", () => {
  const base = structuredClone(DEFAULT_SITE_CONFIG);
  const withTimestamp = {
    ...structuredClone(DEFAULT_SITE_CONFIG),
    updatedBy: "uid_abc",
    updatedAt: Timestamp.now(),
  };
  assert.equal(areSiteConfigsEquivalent(base, withTimestamp), true);

  const modified = {
    ...structuredClone(withTimestamp),
    siteMeta: {
      ...withTimestamp.siteMeta,
      name: "Updated Name",
    },
  };
  assert.equal(areSiteConfigsEquivalent(base, modified), false);
});
