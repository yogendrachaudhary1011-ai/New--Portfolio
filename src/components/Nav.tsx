import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { Locale } from "../data/types";
import {
  LocaleLink,
  localeHref,
  stripLocalePrefix,
  useLocale,
} from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { usePathname, useRouter } from "../context/RouterContext";
import { cn } from "../utils/cn";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  ne: "NE",
};

const NAV_ITEMS = ["work", "personal", "about"] as const;

function isNavActive(
  pathname: string,
  locale: Locale,
  section: (typeof NAV_ITEMS)[number]
): boolean {
  const clean =
    locale === "en"
      ? pathname
      : pathname === `/${locale}`
        ? "/"
        : pathname.startsWith(`/${locale}/`)
          ? pathname.slice(locale.length + 1)
          : pathname;
  return clean === `/${section}` || clean.startsWith(`/${section}/`);
}

function LanguageSelector({
  className,
  buttonClassName,
  onSelectLocale,
}: {
  className?: string;
  buttonClassName?: string;
  onSelectLocale?: () => void;
}) {
  const { locale, enabledLocales, setLocale } = useLocale();
  const pathname = usePathname();
  const { navigate } = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (enabledLocales.length <= 1) {
    return null;
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        data-cursor="pointer"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Language"
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border border-white/60 px-3 text-[12px] uppercase tracking-[0.08em] leading-none transition-[background-color,border-color,transform,color] duration-150 hover:border-white active:scale-[0.96] active:bg-white/10",
          buttonClassName
        )}
      >
        {LOCALE_LABELS[locale]}
        <svg
          aria-hidden="true"
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("transition-transform duration-200", open && "rotate-180")}
        >
          <path d="M2 4l3 3 3-3" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 top-full z-50 mt-2 min-w-full overflow-hidden rounded-2xl border border-white/20 bg-[var(--color-bg)] py-1 text-[12px] uppercase tracking-[0.08em]"
        >
          {enabledLocales.map((loc) => (
            <li key={loc}>
              <button
                type="button"
                role="option"
                aria-selected={locale === loc}
                onClick={() => {
                  setOpen(false);
                  onSelectLocale?.();
                  if (loc !== locale) {
                    setLocale(loc);
                    const stripped = stripLocalePrefix(pathname);
                    navigate(localeHref(stripped, loc));
                  }
                }}
                data-cursor="pointer"
                className={cn(
                  "flex w-full items-center px-4 py-2 transition-colors",
                  locale === loc
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                )}
              >
                {LOCALE_LABELS[loc]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const EASE_SHUTTER: [number, number, number, number] = [0.7, 0, 0.3, 1];
const EASE_LINK: [number, number, number, number] = [0.22, 0.8, 0.36, 1];

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, locale } = useLocale();
  const { siteConfig } = usePortfolioData();
  const siteMeta = siteConfig.siteMeta;
  const pathname = usePathname();
  const anyActive = NAV_ITEMS.some(
    (item) => siteMeta.navEnabled[item] && isNavActive(pathname, locale, item)
  );

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className={cn("fixed inset-0 z-40 md:hidden", open ? "" : "pointer-events-none")}
      aria-hidden={!open}
    >
      <div aria-hidden="true" className="absolute inset-0 flex">
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ y: open ? "0%" : "-100%" }}
            transition={{
              duration: 0.4,
              ease: EASE_SHUTTER,
              delay: open ? (3 - i) * 0.05 : 0.05 * i,
            }}
            style={{ y: "-100%" }}
            className="h-full flex-1 bg-[var(--color-bg)]"
          />
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{
          duration: 0.3,
          delay: open ? 0.55 : 0,
          ease: EASE_SHUTTER,
        }}
        className="relative flex h-full flex-col px-5 pb-10 pt-28"
      >
        <nav className="flex flex-col gap-2">
          {NAV_ITEMS.map((item, i) => {
            const enabled = siteMeta.navEnabled[item];
            const active = enabled && isNavActive(pathname, locale, item);
            const labelEl = (
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + 0.06 * i,
                  ease: EASE_LINK,
                }}
                className={cn(
                  "block font-serif font-light tracking-[-0.03em] text-[clamp(48px,12vw,80px)] leading-[1] transition-colors",
                  enabled
                    ? anyActive && !active
                      ? "text-[var(--color-text-muted)]"
                      : "text-[var(--color-text)]"
                    : "pointer-events-none text-[var(--color-text-muted)] opacity-60"
                )}
              >
                {t.nav[item]}
              </motion.span>
            );

            return enabled ? (
              <LocaleLink
                key={item}
                href={`/${item}`}
                onClick={onClose}
                data-cursor="pointer"
                aria-current={active ? "page" : undefined}
                className="block py-2"
              >
                {labelEl}
              </LocaleLink>
            ) : (
              <span key={item} aria-disabled="true" className="block py-2">
                {labelEl}
              </span>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{
              duration: 0.5,
              delay: 0.1 + 0.06 * NAV_ITEMS.length,
              ease: EASE_LINK,
            }}
            className="flex items-center gap-3 pt-8"
          >
            {siteMeta.navEnabled.contact ? (
              <LocaleLink
                href="/contact"
                onClick={onClose}
                data-cursor="pointer"
                className="inline-flex h-14 items-center rounded-full border border-white bg-white px-7 text-[16px] leading-none text-black transition-[background-color,color,transform] duration-200 hover:bg-transparent hover:text-white active:scale-[0.96]"
              >
                {t.nav.contact}
              </LocaleLink>
            ) : (
              <span
                aria-disabled="true"
                className="pointer-events-none inline-flex h-14 items-center rounded-full border border-white bg-white px-7 text-[16px] leading-none text-black opacity-80"
              >
                {t.nav.contact}
              </span>
            )}
            <LanguageSelector
              buttonClassName="h-14 px-5 text-[14px] gap-2"
              onSelectLocale={onClose}
            />
          </motion.div>
        </nav>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-auto flex flex-col gap-2"
        >
          <a
            href={`mailto:${siteMeta.email}`}
            data-cursor="link"
            className="self-start text-[clamp(20px,5.5vw,28px)] font-serif font-light leading-[1.1] tracking-[-0.02em] bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent"
          >
            {siteMeta.email}
          </a>
          <span className="text-[14px] text-[var(--color-text-muted)]">
            {siteMeta.location}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t, locale } = useLocale();
  const { siteConfig } = usePortfolioData();
  const siteMeta = siteConfig.siteMeta;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-5 py-5 transition-opacity duration-500 md:px-10",
          "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-full",
          "before:bg-[var(--color-bg)]/55 before:backdrop-blur-xl",
          "before:transition-opacity before:duration-500",
          menuOpen || !scrolled ? "before:opacity-0" : "before:opacity-100"
        )}
      >
        <div className="relative mx-auto flex max-w-[89.5rem] items-center justify-between">
          <div className="flex items-baseline gap-[34px] text-[15px] whitespace-nowrap">
            <LocaleLink
              href="/"
              data-cursor="pointer"
              className="text-[var(--color-text)] transition-opacity hover:opacity-80"
            >
              {siteMeta.name}
            </LocaleLink>
            <span className="hidden text-[var(--color-text-muted)] md:inline">
              {t.nav.role || siteMeta.role}
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-[15px] md:flex">
            {NAV_ITEMS.map((item) => {
              const enabled = siteMeta.navEnabled[item];
              const active = enabled && isNavActive(pathname, locale, item);
              const linkClass = cn(
                "group relative inline-block py-1 transition-colors",
                enabled
                  ? active
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  : "pointer-events-none opacity-60"
              );
              const content = (
                <>
                  {t.nav[item]}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </>
              );

              return enabled ? (
                <LocaleLink
                  key={item}
                  href={`/${item}`}
                  data-cursor="pointer"
                  aria-current={active ? "page" : undefined}
                  className={linkClass}
                >
                  {content}
                </LocaleLink>
              ) : (
                <span key={item} data-cursor="pointer" className={linkClass}>
                  {content}
                </span>
              );
            })}

            <div className="flex items-center gap-2">
              <LanguageSelector />
              {siteMeta.navEnabled.contact ? (
                <LocaleLink
                  href="/contact"
                  data-cursor="pointer"
                  className="inline-flex h-9 items-center rounded-full border border-white bg-white px-4 leading-none text-black transition-[background-color,color,transform] duration-200 hover:bg-transparent hover:text-white active:scale-[0.96]"
                >
                  {t.nav.contact}
                </LocaleLink>
              ) : (
                <span
                  data-cursor="pointer"
                  className="pointer-events-none inline-flex h-9 items-center rounded-full border border-white bg-white px-4 leading-none text-black opacity-80"
                >
                  {t.nav.contact}
                </span>
              )}
            </div>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            data-cursor="pointer"
            data-no-transition="true"
            className={cn(
              "relative z-[60] flex h-10 w-10 items-center justify-center md:hidden",
              "text-[var(--color-text)] transition-transform duration-150 active:scale-90 active:opacity-70"
            )}
          >
            <span className="relative block h-3.5 w-6">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 right-0 h-px bg-current transition-transform duration-300 ease-out",
                  menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 right-0 bottom-0 h-px bg-current transition-transform duration-300 ease-out",
                  menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
                )}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
