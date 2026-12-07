import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import { DEFAULT_LOCALE } from "../data/locales";
import type { Locale, PortfolioDictionary } from "../data/types";
import {
  getEnabledLocales,
  resolveEffectiveLocale,
} from "../utils/siteConfigMerge";
import { usePortfolioData } from "./PortfolioDataContext";
import { Link, usePathname, useRouter, type LinkProps } from "./RouterContext";

export type Dictionary = PortfolioDictionary;

export function localeHref(href: string, locale: Locale): string {
  if (
    locale === DEFAULT_LOCALE ||
    !href.startsWith("/") ||
    href.startsWith("//")
  ) {
    return href;
  }
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

export function getLocaleFromPathname(pathname: string): Locale {
  if (pathname === "/ne" || pathname.startsWith("/ne/")) {
    return "ne";
  }
  return "en";
}

export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|ne|cs)(?=\/|$)/, "");
  return stripped || "/";
}

interface LocaleContextValue {
  locale: Locale;
  enabledLocales: Locale[];
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { navigate } = useRouter();
  const { siteConfig } = usePortfolioData();

  const enabledLocales = getEnabledLocales(siteConfig.siteMeta.languagesEnabled);
  const requestedLocale = getLocaleFromPathname(pathname);
  const locale = resolveEffectiveLocale(requestedLocale, enabledLocales);
  const stripped = stripLocalePrefix(pathname);
  const isAdminRoute = stripped === "/admin" || stripped.startsWith("/admin/");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (isAdminRoute) return;
    if (requestedLocale !== locale) {
      navigate(localeHref(stripped, locale), {
        replace: true,
        noTransition: true,
      });
    }
  }, [isAdminRoute, requestedLocale, locale, stripped, navigate]);

  const setLocale = (nextLocale: Locale) => {
    const safeLocale = resolveEffectiveLocale(nextLocale, enabledLocales);
    try {
      window.localStorage.setItem("site-locale", safeLocale);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = safeLocale;
  };

  const value: LocaleContextValue = {
    locale,
    enabledLocales,
    setLocale,
    t: siteConfig.dictionaries[locale],
  };

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}

export function LocaleLink({ href, ...rest }: LinkProps) {
  const { locale } = useLocale();
  const localizedHref = typeof href === "string" ? localeHref(href, locale) : href;
  return <Link {...rest} href={localizedHref} />;
}
