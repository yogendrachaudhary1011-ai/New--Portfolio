import type { Article, Locale, Project, SiteConfigData } from "../data/types";
import { pickLocalized } from "./i18n";

export interface DocumentMetaResult {
  lang: Locale;
  title: string;
  description: string;
}

export function computeDocumentMeta(params: {
  route: string;
  locale: Locale;
  siteConfig: SiteConfigData;
  projects: Project[];
  articles: Article[];
}): DocumentMetaResult {
  const { route, locale, siteConfig, projects, articles } = params;
  const dict = siteConfig.dictionaries[locale] ?? siteConfig.dictionaries.en;
  const name = siteConfig.siteMeta.name.trim() || "Portfolio";
  const role = (dict.nav.role || siteConfig.siteMeta.role).trim();
  const baseTitle = role ? `${name} — ${role}` : name;

  const baseDescParts = [role, dict.hero.meta.based, dict.work.pageIntro].filter(
    Boolean
  );
  const baseDescription =
    baseDescParts.length > 0
      ? baseDescParts.join(" · ")
      : `${name} — ${dict.hero.meta.focus}`;

  if (route === "/admin" || route.startsWith("/admin/")) {
    return {
      lang: "en",
      title: `Admin — ${name}`,
      description: `Portfolio CMS administration panel for ${name}.`,
    };
  }

  if (route === "/work") {
    return {
      lang: locale,
      title: `${dict.work.pageHeading} — ${name}`,
      description: dict.work.pageIntro || baseDescription,
    };
  }

  if (route.startsWith("/work/")) {
    const slug = route.slice("/work/".length);
    const project = projects.find(
      (p) => p.slug === slug && !p.tileOnly && !p.hidden
    );
    if (project) {
      const projTitle = pickLocalized(project.title, locale);
      const projDesc = project.summary
        ? pickLocalized(project.summary, locale)
        : project.tileDescription
          ? pickLocalized(project.tileDescription, locale)
          : project.category;
      return {
        lang: locale,
        title: `${projTitle} — ${name}`,
        description: projDesc || baseDescription,
      };
    }
  }

  if (route === "/about") {
    return {
      lang: locale,
      title: `${dict.nav.about} — ${name}`,
      description: dict.about.intro.heading || baseDescription,
    };
  }

  if (route === "/contact") {
    return {
      lang: locale,
      title: `${dict.nav.contact} — ${name}`,
      description: dict.contact.intro || baseDescription,
    };
  }

  if (route === "/articles") {
    return {
      lang: locale,
      title: `${dict.home.thingsWorthSharing} — ${name}`,
      description: baseDescription,
    };
  }

  if (route.startsWith("/articles/")) {
    const slug = route.slice("/articles/".length);
    const article = articles.find((a) => a.slug === slug && !a.hidden);
    if (article) {
      const artTitle = pickLocalized(article.title, locale);
      const artDesc =
        (article.summary && pickLocalized(article.summary, locale)) ||
        pickLocalized(article.description, locale);
      return {
        lang: locale,
        title: `${artTitle} — ${name}`,
        description: artDesc || baseDescription,
      };
    }
  }

  if (route === "/personal") {
    return {
      lang: locale,
      title: `${dict.nav.personal} — ${name}`,
      description: dict.personal.lede || dict.personal.title || baseDescription,
    };
  }

  if (route.startsWith("/personal/")) {
    const catId = route.slice("/personal/".length);
    const cat = siteConfig.personalCategories.find((c) => c.id === catId);
    if (cat) {
      const catTitle = pickLocalized(cat.title, locale);
      const catDesc = cat.intro
        ? pickLocalized(cat.intro, locale)
        : dict.personal.lede;
      return {
        lang: locale,
        title: `${catTitle} — ${name}`,
        description: catDesc || baseDescription,
      };
    }
  }

  if (route === "/privacy") {
    return {
      lang: locale,
      title: `${dict.privacy.title} — ${name}`,
      description: dict.privacy.intro.replace(/\{name\}/g, name) || baseDescription,
    };
  }

  return {
    lang: locale,
    title: baseTitle,
    description: baseDescription,
  };
}
