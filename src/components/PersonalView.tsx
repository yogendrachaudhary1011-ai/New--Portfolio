import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type {
  GalleryItem,
  Localized,
  PersonalCategoryData,
  PersonalCategoryId,
} from "../data/types";
import { LocaleLink, useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { cn } from "../utils/cn";
import { pickLocalized } from "../utils/i18n";
import { MediaImage } from "./MediaImage";
import { Reveal } from "./Reveal";

const PHOTOGRAPHY_FILTERS: Array<{ id: string; label: Localized<string> }> = [
  { id: "sport", label: { en: "Sport", cs: "Sport" } },
  { id: "people", label: { en: "People", cs: "Lidé" } },
  { id: "nature", label: { en: "Nature & Urban", cs: "Příroda a město" } },
  { id: "product", label: { en: "Product", cs: "Produkt" } },
  { id: "other", label: { en: "Other", cs: "Ostatní" } },
];

const FILTER_ALL: Localized<string> = { en: "All", cs: "Vše" };

function getItemCategory(item: GalleryItem): string {
  return "category" in item && item.category ? item.category : "other";
}

function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const reduced = useReducedMotion();
  const total = items.length;
  const touchStartX = useRef<number | null>(null);

  const prev = useCallback(() => {
    onNavigate((index - 1 + total) % total);
  }, [index, total, onNavigate]);

  const next = useCallback(() => {
    onNavigate((index + 1) % total);
  }, [index, total, onNavigate]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, prev, next]);

  const current = items[index];
  if (!current || current.type === "ambient") return null;

  const media =
    current.type === "video"
      ? { kind: "video" as const, src: current.src, caption: current.caption, alt: "" }
      : current.type === "comparison"
        ? {
            kind: "image" as const,
            src: current.after,
            alt: current.afterAlt ?? "",
            caption: current.caption,
          }
        : {
            kind: "image" as const,
            src: current.src,
            alt: current.alt ?? "",
            caption: current.caption,
          };

  return createPortal(
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Image viewer"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduced ? undefined : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          if (delta > 50) prev();
          else if (delta < -50) next();
          touchStartX.current = null;
        }}
        className="fixed inset-0 z-[9000] flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          data-cursor="pointer"
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center text-white/70 transition-colors hover:text-white"
        >
          <span className="block h-5 w-5 rotate-45">
            <span className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2 bg-current" />
            <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 bg-current" />
          </span>
        </button>

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              data-cursor="pointer"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 px-4 py-6 text-2xl text-white/60 transition-colors hover:text-white md:left-6"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              data-cursor="pointer"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 px-4 py-6 text-2xl text-white/60 transition-colors hover:text-white md:right-6"
            >
              →
            </button>
          </>
        )}

        <div
          className="flex max-h-[85vh] max-w-[92vw] flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          {media.kind === "video" ? (
            <video
              key={media.src}
              src={media.src}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="max-h-[80vh] max-w-[92vw]"
            />
          ) : (
            <img
              key={media.src}
              src={media.src}
              alt={media.alt}
              className="max-h-[80vh] max-w-[92vw] object-contain"
            />
          )}
          {media.caption && (
            <p className="mt-3 text-center text-[14px] text-white/70">
              {media.caption}
            </p>
          )}
        </div>

        {total > 1 && (
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[13px] tabular-nums text-white/55">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        )}
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

function FilterTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        role="tab"
        aria-selected={active}
        onClick={onClick}
        data-cursor="pointer"
        className={cn(
          "inline-flex h-9 items-center rounded-full border px-4 text-[14px] leading-none transition-colors duration-200",
          active
            ? "border-white bg-white text-black"
            : "border-[var(--color-border)] text-[var(--color-text-soft)] hover:border-white/40 hover:text-[var(--color-text)]"
        )}
      >
        {label}
      </button>
    </li>
  );
}

function MasonryTileMedia({ item }: { item: GalleryItem }) {
  if (item.type === "ambient") return null;
  if (item.type === "video") {
    return (
      <video
        src={item.src}
        autoPlay
        muted
        loop
        playsInline
        className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }
  const src = item.type === "comparison" ? item.after : item.src;
  const alt = item.type === "comparison" ? item.afterAlt ?? "" : item.alt ?? "";
  const width = "width" in item && item.width ? item.width : 1000;
  const height = "height" in item && item.height ? item.height : 1000;

  return (
    <MediaImage
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 640px) 100vw, 50vw"
      className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
  );
}

export function PersonalHub({
  categories,
}: {
  categories: PersonalCategoryData[];
}) {
  const { locale, t } = useLocale();

  return (
    <div className="flex min-h-screen flex-col">
      <div className="px-5 pt-32 md:px-10 md:pt-[8.75rem]">
        <div className="mx-auto max-w-[89.5rem]">
          <Reveal eager>
            <h1 className="max-w-[40ch] whitespace-pre-line font-serif font-light leading-[1.05] tracking-[-0.03em] text-[clamp(36px,5.5vw,76px)]">
              {t.personal.title}
            </h1>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:mt-auto md:grid-cols-3">
        {categories.map((cat, i) => (
          <Reveal key={cat.id} delay={0.06 * i}>
            <LocaleLink
              href={`/personal/${cat.id}`}
              data-cursor="link"
              className="group relative block aspect-[4/3] overflow-hidden md:aspect-auto md:h-[56vh]"
            >
              <MediaImage
                src={cat.cover}
                alt={
                  cat.coverAlt
                    ? pickLocalized(cat.coverAlt, locale)
                    : pickLocalized(cat.title, locale)
                }
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover brightness-[0.7] transition-[filter] duration-700 ease-out md:grayscale md:group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)]/75" />
              <div className="absolute inset-0 flex flex-col justify-end p-7">
                <h2 className="font-serif font-light leading-none tracking-[-0.02em] text-[clamp(26px,3vw,34px)]">
                  {pickLocalized(cat.title, locale)}
                </h2>
              </div>
            </LocaleLink>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function PersonalCategory({ category }: { category: PersonalCategoryData }) {
  const { getPersonalGallery } = usePortfolioData();
  const items = getPersonalGallery(category.id as PersonalCategoryId);
  const { locale } = useLocale();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const title = pickLocalized(category.title, locale);
  const hasItems = items.length > 0;
  const isPhotography = category.id === "photography";
  const showFilters = isPhotography && hasItems;

  const availableFilters = useMemo(() => {
    const present = new Set(items.map(getItemCategory));
    return PHOTOGRAPHY_FILTERS.filter((f) => present.has(f.id));
  }, [items]);

  const filteredItems = useMemo(
    () =>
      activeFilter
        ? items.filter((item) => getItemCategory(item) === activeFilter)
        : items,
    [items, activeFilter]
  );

  return (
    <>
      <section className="px-5 pt-32 md:px-10 md:pt-[8.75rem]">
        <div className="mx-auto max-w-[89.5rem]">
          <div className="mb-10 md:mb-14">
            <h1 className="font-serif font-light leading-[1.05] tracking-[-0.03em] text-[clamp(36px,5.5vw,76px)]">
              {title}
            </h1>
            {category.intro && (
              <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.5] text-[var(--color-text-muted)] md:mt-5 md:text-[18px]">
                {pickLocalized(category.intro, locale)}
              </p>
            )}
          </div>

          {showFilters && (
            <ul role="tablist" className="mb-8 flex flex-wrap gap-2 md:mb-11">
              <FilterTab
                label={pickLocalized(FILTER_ALL, locale)}
                active={activeFilter === null}
                onClick={() => setActiveFilter(null)}
              />
              {availableFilters.map((filter) => (
                <FilterTab
                  key={filter.id}
                  label={pickLocalized(filter.label, locale)}
                  active={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                />
              ))}
            </ul>
          )}

          {hasItems ? (
            <div
              key={activeFilter ?? "all"}
              className="columns-1 gap-3 sm:columns-2 md:gap-3.5"
            >
              {filteredItems.map((item, i) => {
                const key =
                  ("src" in item
                    ? item.src
                    : "after" in item
                      ? item.after
                      : "") + i;
                return (
                  <Reveal
                    key={key}
                    delay={0.04 * Math.min(i, 6)}
                    className={
                      isPhotography
                        ? "group relative mb-3 block break-inside-avoid bg-[#23272e] p-3 shadow-[0_2px_30px_rgba(0,0,0,0.35)] md:mb-3.5 md:p-5"
                        : "group relative mb-3 block break-inside-avoid overflow-hidden bg-white/[0.04] md:mb-3.5"
                    }
                  >
                    {isPhotography ? (
                      <div className="relative overflow-hidden">
                        <MasonryTileMedia item={item} />
                      </div>
                    ) : (
                      <MasonryTileMedia item={item} />
                    )}
                    <button
                      type="button"
                      aria-label="View"
                      data-cursor="pointer"
                      onClick={() => setLightboxIndex(i)}
                      className="absolute inset-0 z-10"
                    />
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <p className="text-[15px] text-[var(--color-text-muted)]">
              Nothing here yet.
            </p>
          )}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(next) => setLightboxIndex(next)}
        />
      )}
    </>
  );
}
