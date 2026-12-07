import { Fragment } from "react";
import type { Article, AspectRatio, GalleryItem } from "../data/types";
import { LocaleLink, useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { cn } from "../utils/cn";
import { pickLocalized } from "../utils/i18n";
import { MediaImage } from "./MediaImage";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  "16/9": "aspect-[4/3] md:aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[4/3] md:aspect-[3/4]",
  "1/1": "aspect-[4/3] md:aspect-square",
  "21/9": "aspect-[4/3] md:aspect-[21/9]",
};

function ArticleGalleryFigure({
  item,
  fallbackAlt,
}: {
  item: GalleryItem;
  fallbackAlt: string;
}) {
  if (item.type && item.type !== "image") return null;

  return (
    <figure>
      <div
        className={cn(
          "img-skeleton overflow-hidden",
          ASPECT_CLASSES[item.aspect ?? "16/9"]
        )}
      >
        <Parallax offset={32} className="h-full w-full">
          <MediaImage
            src={item.src}
            alt={item.alt ?? fallbackAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
      </div>
      {item.caption && (
        <figcaption className="mt-3 text-[15px] text-[var(--color-text-muted)]">
          {item.caption}
        </figcaption>
      )}
    </figure>
  );
}

function getMoreArticles(
  allArticles: Article[],
  currentSlug: string,
  count = 3
): Article[] {
  const pool = allArticles.filter((a) => !a.hidden);
  const idx = pool.findIndex((a) => a.slug === currentSlug);
  if (idx === -1) return pool.slice(0, count);
  const res: Article[] = [];
  for (let i = 1; res.length < count && i < pool.length; i++) {
    const candidate = pool[(idx + i) % pool.length];
    if (candidate.slug !== currentSlug) res.push(candidate);
  }
  return res;
}

export function ArticleDetail({ article }: { article: Article }) {
  const { locale, t } = useLocale();
  const { articles } = usePortfolioData();
  const moreArticles = getMoreArticles(articles, article.slug);
  const hasBody = Boolean(article.body);
  const hasSections = !hasBody && Boolean(article.sections?.length);
  const title = pickLocalized(article.title, locale);
  const summary = article.summary
    ? pickLocalized(article.summary, locale)
    : null;
  const body = article.body ? pickLocalized(article.body, locale) : null;

  const slotSet = new Set(
    (article.sections ?? [])
      .map((s) => s.slot)
      .filter((s): s is string => Boolean(s))
  );
  const slotted = new Map<string, GalleryItem[]>();
  const unslotted: GalleryItem[] = [];

  (article.gallery ?? []).forEach((item) => {
    if (item.slot && slotSet.has(item.slot)) {
      const list = slotted.get(item.slot) ?? [];
      list.push(item);
      slotted.set(item.slot, list);
    } else {
      unslotted.push(item);
    }
  });

  return (
    <>
      <section className="relative px-5 pt-32 md:px-10 md:pt-[8.75rem]">
        <div className="mx-auto max-w-[89.5rem]">
          <Reveal>
            <div className="mx-auto max-w-[52rem]">
              <h1 className="font-serif font-light [line-height:1.1] tracking-[-0.02em] text-[clamp(30px,3.6vw,52px)]">
                {title}
              </h1>
              {summary && (
                <p className="mt-6 text-[1.0625rem] leading-[1.55] text-[var(--color-text-muted)] md:mt-8 md:text-[1.1875rem]">
                  {summary}
                </p>
              )}
            </div>
          </Reveal>

          <Reveal>
            <figure className="relative mx-auto mt-16 max-w-[52rem] overflow-hidden">
              <Parallax
                offset={50}
                className="img-skeleton aspect-[4/3] w-full md:aspect-[16/9]"
              >
                <MediaImage
                  src={article.image}
                  alt={article.imageAlt ?? title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 78ch"
                  className="object-cover"
                  style={
                    article.imageObjectPosition
                      ? { objectPosition: article.imageObjectPosition }
                      : undefined
                  }
                />
              </Parallax>
              {article.badge && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 h-[220px] w-[220px] md:h-[300px] md:w-[300px]"
                    style={{
                      background:
                        "radial-gradient(circle at top right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0) 75%)",
                    }}
                  />
                  <MediaImage
                    src={article.badge.src}
                    alt={article.badge.alt}
                    width={180}
                    height={180}
                    sizes="(max-width: 768px) 96px, 160px"
                    className="pointer-events-none absolute right-4 top-4 h-[96px] w-[96px] drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] md:right-8 md:top-8 md:h-[160px] md:w-[160px]"
                  />
                </>
              )}
            </figure>
          </Reveal>
        </div>
      </section>

      {hasBody && body && (
        <section className="px-5 py-16 md:px-10 md:py-32">
          <div className="mx-auto max-w-[89.5rem]">
            <Reveal>
              <div className="mx-auto max-w-[52rem] space-y-5 text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
                {body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {hasSections && article.sections && (
        <section className="px-5 py-16 md:px-10 md:py-32">
          <div className="mx-auto max-w-[89.5rem] space-y-16 md:space-y-24">
            {article.sections.map((sec, i) => {
              const heading = pickLocalized(sec.heading, locale);
              const imgs = sec.slot ? slotted.get(sec.slot) ?? [] : [];
              const hasStats = Boolean(sec.stats && sec.stats.length > 0);
              return (
                <Fragment key={i}>
                  <Reveal>
                    <div className="mx-auto max-w-[52rem]">
                      <h2 className="font-serif font-light tracking-[-0.02em] [line-height:1.1] text-[clamp(24px,2.4vw,32px)]">
                        {heading}
                      </h2>
                      {sec.body && (
                        <div className="mt-6 space-y-5 text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem] md:mt-8">
                          {pickLocalized(sec.body, locale).map((p, j) => (
                            <p key={j}>{p}</p>
                          ))}
                        </div>
                      )}
                      {hasStats && sec.stats && (
                        <dl
                          className={cn(
                            "grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2",
                            sec.body ? "mt-10" : "mt-8"
                          )}
                        >
                          {sec.stats.map((st, j) => (
                            <div
                              key={j}
                              className="border-t border-[var(--color-border)] pt-5"
                            >
                              <dt className="font-serif font-light leading-[1] tracking-[-0.03em] text-[clamp(36px,4vw,56px)]">
                                {pickLocalized(st.value, locale)}
                              </dt>
                              <dd className="mt-3 text-[15px] text-[var(--color-text)]">
                                {pickLocalized(st.label, locale)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </Reveal>
                  {imgs.length > 0 && (
                    <div className="grid gap-x-4 gap-y-4 md:grid-cols-2 md:gap-x-8 md:gap-y-12">
                      {imgs.map((item, j) => (
                        <Reveal
                          key={`${i}-img-${j}`}
                          className={cn(item.span !== "half" && "md:col-span-2")}
                        >
                          <ArticleGalleryFigure
                            item={item}
                            fallbackAlt={`${title} image ${j + 1}`}
                          />
                        </Reveal>
                      ))}
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>
        </section>
      )}

      {unslotted.length > 0 && (
        <section className="px-5 py-16 md:px-10 md:py-32">
          <div className="mx-auto max-w-[89.5rem]">
            <div className="grid gap-x-4 gap-y-4 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
              {unslotted.map((item, i) => (
                <Reveal
                  key={i}
                  className={cn(item.span !== "half" && "md:col-span-2")}
                >
                  <ArticleGalleryFigure
                    item={item}
                    fallbackAlt={`${title} image ${i + 1}`}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {moreArticles.length > 0 && (
        <section className="px-5 py-16 md:px-10 md:py-32">
          <div className="mx-auto max-w-[89.5rem]">
            <Reveal>
              <h2 className="font-serif font-light leading-[1.05] tracking-[-0.03em] text-[clamp(32px,4.5vw,56px)]">
                {t.articles.moreArticles}
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-y-12 md:grid-cols-3 md:gap-x-8">
              {moreArticles.map((art, i) => {
                const artTitle = pickLocalized(art.title, locale);
                const href =
                  art.body || art.sections ? `/articles/${art.slug}` : null;
                const desc = art.summary
                  ? pickLocalized(art.summary, locale)
                  : pickLocalized(art.description, locale);
                const card = (
                  <figure>
                    <div className="overflow-hidden">
                      <div className="img-skeleton relative aspect-[5/4] w-full">
                        <MediaImage
                          src={art.image}
                          alt={art.imageAlt ?? artTitle}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-5 flex flex-col gap-2">
                      <span className="text-[19px]">{artTitle}</span>
                      <span className="text-[15px] leading-[1.5] text-[var(--color-text-muted)] line-clamp-3">
                        {desc}
                      </span>
                    </figcaption>
                  </figure>
                );

                return (
                  <Reveal key={art.slug} delay={0.05 * i}>
                    {href ? (
                      <LocaleLink
                        href={href}
                        data-cursor="link"
                        className="group block"
                      >
                        {card}
                      </LocaleLink>
                    ) : (
                      <div className="group block opacity-80">{card}</div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
