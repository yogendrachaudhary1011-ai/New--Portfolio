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
} from "./siteConfigMerge";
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


