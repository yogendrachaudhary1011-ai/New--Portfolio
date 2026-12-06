import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import { DEFAULT_LOCALE } from "../data/locales";
import type { Locale, PortfolioDictionary } from "../data/types";
import { usePortfolioData } from "./PortfolioDataContext";
import { Link, usePathname, type LinkProps } from "./RouterContext";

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
  if (pathname === "/cs" || pathname.startsWith("/cs/")) {
    return "cs";
  }
  return "en";
}

export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|cs)(?=\/|$)/, "");
  return stripped || "/";
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const { siteConfig } = usePortfolioData();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (nextLocale: Locale) => {
    try {
      window.localStorage.setItem("site-locale", nextLocale);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = nextLocale;
  };

  const value: LocaleContextValue = {
    locale,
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
