import type {
  Article,
  Locale,
  Localized,
  PersonalCategoryData,
  PortfolioDictionary,
  Project,
  ProjectSection,
  ServiceItem,
  SiteConfigData,
  TestimonialItem,
} from "../data/types";

export function getEnabledLocales(
  languagesEnabled?: { en?: boolean; ne?: boolean }
): Locale[] {
  const active: Locale[] = [];
  if (languagesEnabled?.en !== false) active.push("en");
  if (languagesEnabled?.ne === true) active.push("ne");
  return active.length > 0 ? active : ["en"];
}

export function resolveEffectiveLocale(
  requested: Locale,
  enabledLocales: Locale[]
): Locale {
  if (enabledLocales.includes(requested)) return requested;
  return enabledLocales[0] ?? "en";
}

function toLocalizedStr(
  val: unknown,
  fallbackNe: string,
  fallbackEn = ""
): Localized<string> {
  if (typeof val === "string") {
    return { en: val, ne: fallbackNe || val };
  }
  if (val && typeof val === "object") {
    const rec = val as Record<string, unknown>;
    const en = typeof rec.en === "string" ? rec.en : fallbackEn;
    const ne =
      typeof rec.ne === "string" && rec.ne.trim().length > 0
        ? rec.ne
        : fallbackNe || en;
    return { en, ne };
  }
  return { en: fallbackEn, ne: fallbackNe || fallbackEn };
}

function toLocalizedStrList(
  val: unknown,
  fallbackNe: string[],
  fallbackEn: string[] = []
): Localized<string[]> {
  if (val && typeof val === "object" && !Array.isArray(val)) {
    const rec = val as Record<string, unknown>;
    const en = Array.isArray(rec.en) ? rec.en.map(String) : fallbackEn;
    const ne =
      Array.isArray(rec.ne) && rec.ne.length > 0
        ? rec.ne.map(String)
        : fallbackNe.length > 0
          ? fallbackNe
          : en;
    return { en, ne };
  }
  return { en: fallbackEn, ne: fallbackNe.length > 0 ? fallbackNe : fallbackEn };
}

function mergeDictionary(
  base: PortfolioDictionary,
  partial: Partial<PortfolioDictionary> | undefined
): PortfolioDictionary {
  if (!partial) return structuredClone(base);
  return {
    nav: {
      ...base.nav,
      ...(partial.nav ?? {}),
    },
    personal: {
      ...base.personal,
      ...(partial.personal ?? {}),
      filters: {
        ...base.personal.filters,
        ...(partial.personal?.filters ?? {}),
      },
    },
    hero: {
      ...base.hero,
      ...(partial.hero ?? {}),
      rest:
        Array.isArray(partial.hero?.rest)
          ? partial.hero.rest
          : base.hero.rest,
      meta: {
        ...base.hero.meta,
        ...(partial.hero?.meta ?? {}),
      },
    },
    work: {
      ...base.work,
      ...(partial.work ?? {}),
      filterLabels: {
        ...base.work.filterLabels,
        ...(partial.work?.filterLabels ?? {}),
      },
      metaLabels: {
        ...base.work.metaLabels,
        ...(partial.work?.metaLabels ?? {}),
      },
      comparisonDefaults: {
        ...base.work.comparisonDefaults,
        ...(partial.work?.comparisonDefaults ?? {}),
      },
    },
    articles: {
      ...base.articles,
      ...(partial.articles ?? {}),
    },
    about: {
      intro: {
        ...base.about.intro,
        ...(partial.about?.intro ?? {}),
        paragraphs:
          Array.isArray(partial.about?.intro?.paragraphs)
            ? partial.about.intro.paragraphs
            : base.about.intro.paragraphs,
      },
      sections:
        Array.isArray(partial.about?.sections)
          ? partial.about.sections
          : base.about.sections,
      skills: {
        ...base.about.skills,
        ...(partial.about?.skills ?? {}),
      },
      music: {
        ...base.about.music,
        ...(partial.about?.music ?? {}),
      },
    },
    home: {
      ...base.home,
      ...(partial.home ?? {}),
      services: {
        ...base.home.services,
        ...(partial.home?.services ?? {}),
      },
    },
    emailCta: {
      ...base.emailCta,
      ...(partial.emailCta ?? {}),
    },
    footer: {
      ...base.footer,
      ...(partial.footer ?? {}),
    },
    contact: {
      ...base.contact,
      ...(partial.contact ?? {}),
      errors: {
        ...base.contact.errors,
        ...(partial.contact?.errors ?? {}),
      },
      toast: {
        ...base.contact.toast,
        ...(partial.contact?.toast ?? {}),
      },
    },
    privacy: {
      ...base.privacy,
      ...(partial.privacy ?? {}),
      rightsItems:
        Array.isArray(partial.privacy?.rightsItems)
          ? partial.privacy.rightsItems
          : base.privacy.rightsItems,
    },
  };
}

function hydrateServices(
  raw: ServiceItem[] | undefined,
  defaults: ServiceItem[]
): ServiceItem[] {
  if (!Array.isArray(raw)) return structuredClone(defaults);
  return raw.map((srv, idx) => {
    const def = defaults.find((d) => d.index === srv.index) ?? defaults[idx];
    return {
      index: srv.index,
      title: toLocalizedStr(srv.title, def?.title.ne ?? ""),
      description: toLocalizedStr(srv.description, def?.description.ne ?? ""),
    };
  });
}

function hydrateTestimonials(
  raw: TestimonialItem[] | undefined,
  defaults: TestimonialItem[]
): TestimonialItem[] {
  if (!Array.isArray(raw)) return structuredClone(defaults);
  return raw.map((item, idx) => {
    const def = defaults.find((d) => d.author === item.author) ?? defaults[idx];
    return {
      quote: toLocalizedStr(item.quote, def?.quote.ne ?? ""),
      author: item.author,
      affiliations: Array.isArray(item.affiliations)
        ? item.affiliations.map((aff, j) =>
            toLocalizedStr(aff, def?.affiliations[j]?.ne ?? "")
          )
        : [],
    };
  });
}

function hydratePersonalCategories(
  raw: PersonalCategoryData[] | undefined,
  defaults: PersonalCategoryData[]
): PersonalCategoryData[] {
  if (!Array.isArray(raw)) return structuredClone(defaults);
  return raw.map((cat) => {
    const def = defaults.find((d) => d.id === cat.id);
    return {
      ...cat,
      title: toLocalizedStr(cat.title, def?.title.ne ?? ""),
      intro:
        cat.intro || def?.intro
          ? toLocalizedStr(cat.intro, def?.intro?.ne ?? "")
          : undefined,
      coverAlt:
        cat.coverAlt || def?.coverAlt
          ? toLocalizedStr(cat.coverAlt, def?.coverAlt?.ne ?? "")
          : undefined,
    };
  });
}

export function normalizeSections(
  rawSections: ProjectSection[] | undefined,
  defaultSections?: ProjectSection[]
): ProjectSection[] | undefined {
  if (!Array.isArray(rawSections)) return undefined;
  return rawSections.map((sec, idx) => {
    const def =
      defaultSections?.find((d) => sec.slot && d.slot === sec.slot) ??
      defaultSections?.[idx];
    return {
      ...sec,
      heading: toLocalizedStr(sec.heading, def?.heading.ne ?? ""),
      body: sec.body
        ? toLocalizedStrList(sec.body, def?.body?.ne ?? [])
        : undefined,
      decisions: Array.isArray(sec.decisions)
        ? sec.decisions.map((dec, di) => ({
            label: toLocalizedStr(dec.label, def?.decisions?.[di]?.label.ne ?? ""),
            body: toLocalizedStr(dec.body, def?.decisions?.[di]?.body.ne ?? ""),
          }))
        : undefined,
      cta: sec.cta
        ? {
            href: sec.cta.href,
            label: toLocalizedStr(sec.cta.label, def?.cta?.label.ne ?? ""),
          }
        : undefined,
      stats: Array.isArray(sec.stats)
        ? sec.stats.map((st, si) => {
            const defStat = def?.stats?.[si];
            const defValNe =
              defStat && typeof defStat.value === "object"
                ? defStat.value.ne
                : typeof defStat?.value === "string"
                  ? defStat.value
                  : "";
            return {
              value:
                typeof st.value === "string"
                  ? st.value
                  : toLocalizedStr(st.value, defValNe),
              label: toLocalizedStr(st.label, defStat?.label.ne ?? ""),
            };
          })
        : undefined,
    };
  });
}

export function hydrateProject(raw: Project, defaultMatch?: Project): Project {
  const defTitleNe =
    defaultMatch && typeof defaultMatch.title === "object"
      ? defaultMatch.title.ne
      : typeof defaultMatch?.title === "string"
        ? defaultMatch.title
        : "";
  return {
    ...raw,
    title:
      typeof raw.title === "string"
        ? raw.title
        : toLocalizedStr(raw.title, defTitleNe),
    tileDescription: raw.tileDescription
      ? toLocalizedStr(raw.tileDescription, defaultMatch?.tileDescription?.ne ?? "")
      : undefined,
    summary: raw.summary
      ? toLocalizedStr(raw.summary, defaultMatch?.summary?.ne ?? "")
      : undefined,
    sections: normalizeSections(raw.sections, defaultMatch?.sections),
  };
}

export function hydrateArticle(raw: Article, defaultMatch?: Article): Article {
  return {
    ...raw,
    title: toLocalizedStr(raw.title, defaultMatch?.title.ne ?? ""),
    description: toLocalizedStr(raw.description, defaultMatch?.description.ne ?? ""),
    summary: raw.summary
      ? toLocalizedStr(raw.summary, defaultMatch?.summary?.ne ?? "")
      : undefined,
    body: raw.body
      ? toLocalizedStrList(raw.body, defaultMatch?.body?.ne ?? [])
      : undefined,
    sections: normalizeSections(raw.sections, defaultMatch?.sections),
  };
}

export function mergeSiteConfig(
  partial: Partial<SiteConfigData> | undefined,
  defaults: SiteConfigData
): SiteConfigData {
  if (!partial) return defaults;
  return {
    siteMeta: {
      ...defaults.siteMeta,
      ...(partial.siteMeta ?? {}),
      social: {
        ...defaults.siteMeta.social,
        ...(partial.siteMeta?.social ?? {}),
      },
      navEnabled: {
        ...defaults.siteMeta.navEnabled,
        ...(partial.siteMeta?.navEnabled ?? {}),
      },
      languagesEnabled: {
        ...defaults.siteMeta.languagesEnabled,
        ...(partial.siteMeta?.languagesEnabled ?? {}),
      },
      seededCollections: {
        ...(defaults.siteMeta.seededCollections ?? {}),
        ...(partial.siteMeta?.seededCollections ?? {}),
      },
    },
    heroPortrait:
      typeof partial.heroPortrait === "string" && partial.heroPortrait.trim().length > 0
        ? partial.heroPortrait
        : defaults.heroPortrait,
    featuredSlides:
      Array.isArray(partial.featuredSlides)
        ? partial.featuredSlides
        : defaults.featuredSlides,
    services: hydrateServices(partial.services, defaults.services),
    testimonials: hydrateTestimonials(partial.testimonials, defaults.testimonials),
    about: {
      introImage:
        typeof partial.about?.introImage === "string" &&
        partial.about.introImage.trim().length > 0
          ? partial.about.introImage
          : defaults.about.introImage,
      photos: Array.isArray(partial.about?.photos)
        ? partial.about.photos
        : defaults.about.photos,
      skills: Array.isArray(partial.about?.skills)
        ? partial.about.skills
        : defaults.about.skills,
      tools: Array.isArray(partial.about?.tools)
        ? partial.about.tools
        : defaults.about.tools,
      albums: Array.isArray(partial.about?.albums)
        ? partial.about.albums
        : defaults.about.albums,
    },
    personalCategories: hydratePersonalCategories(
      partial.personalCategories,
      defaults.personalCategories
    ),
    dictionaries: {
      en: mergeDictionary(defaults.dictionaries.en, partial.dictionaries?.en),
      ne: mergeDictionary(defaults.dictionaries.ne, partial.dictionaries?.ne),
    },
    updatedBy: partial.updatedBy,
    updatedAt: partial.updatedAt,
  };
}

export function resolveManagedCollection<T>(opts: {
  snapshotDocs: T[];
  snapshotEmpty: boolean;
  isMarkedSeeded: boolean;
  defaults: T[];
}): { items: T[]; seeded: boolean } {
  if (!opts.snapshotEmpty) {
    return { items: opts.snapshotDocs, seeded: true };
  }
  if (opts.isMarkedSeeded) {
    return { items: [], seeded: true };
  }
  return { items: opts.defaults, seeded: false };
}
