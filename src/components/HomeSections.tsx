import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { Article, Project } from "../data/types";
import { LocaleLink, useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { cn } from "../utils/cn";
import { pickLocalized } from "../utils/i18n";
import { MediaImage } from "./MediaImage";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";
import { Showreel } from "./Showreel";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const { t } = useLocale();
  const { siteConfig } = usePortfolioData();
  const { siteMeta, heroPortrait } = siteConfig;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -260]);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col px-5 pt-32 pb-12 md:px-10 md:pb-12 md:pt-[8.75rem] md:min-h-[max(100vh,72rem)]"
    >
      <div className="relative mx-auto flex w-full max-w-[89.5rem] flex-col md:min-h-[calc(100vh-11.75rem)]">
        <Reveal eager>
          <h1 className="font-serif font-light leading-[1] tracking-[-0.04em] text-[clamp(40px,6.4vw,6rem)] max-w-[18ch] md:max-w-[64.0625rem]">
            {t.hero.beforePlace}{" "}
            <span className="font-serif italic font-light bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent underline decoration-[#AEA8FE] decoration-[0.09375rem] underline-offset-[0.18em] pr-[0.12em] -mr-[0.12em]">
              {t.hero.place}
            </span>
            {t.hero.afterPlace}
            {t.hero.rest.length > 0 && <br />}
            {t.hero.rest.map((line, i) => (
              <span key={i}>
                {line}
                {i < t.hero.rest.length - 1 && <br />}
              </span>
            ))}
          </h1>
        </Reveal>

        <Reveal
          eager
          className="relative mt-12 md:mt-auto md:max-w-[39.25rem] md:pt-12"
        >
          <dl className="grid grid-cols-2 gap-x-[1.5rem] gap-y-[1.375rem] text-[0.9375rem]">
            <div>
              <dt className="text-[var(--color-text-muted)] text-[0.6875rem] uppercase tracking-[0.08em]">
                {t.hero.meta.basedLabel}
              </dt>
              <dd className="mt-[0.375rem]">{t.hero.meta.based}</dd>
            </div>
            <div>
              <dt className="text-[var(--color-text-muted)] text-[0.6875rem] uppercase tracking-[0.08em]">
                {t.hero.meta.focusLabel}
              </dt>
              <dd className="mt-[0.375rem]">{t.hero.meta.focus}</dd>
            </div>
            <div>
              <dt className="text-[var(--color-text-muted)] text-[0.6875rem] uppercase tracking-[0.08em]">
                {t.hero.meta.languagesLabel}
              </dt>
              <dd className="mt-[0.375rem]">{t.hero.meta.languages}</dd>
            </div>
            <div>
              <dt className="text-[var(--color-text-muted)] text-[0.6875rem] uppercase tracking-[0.08em]">
                {t.hero.meta.openForLabel}
              </dt>
              <dd className="mt-[0.375rem]">{t.hero.meta.openFor}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal
          eager
          className="relative mt-10 w-full md:absolute md:right-0 md:top-[26rem] md:mt-0 md:w-[36.4375rem]"
        >
          <motion.div
            style={!reduced && isDesktop ? { y: portraitY } : undefined}
            className="relative h-auto w-full md:h-[40rem]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10"
              style={{ background: "#FF6322" }}
            />
            <Parallax
              offset={32}
              className="aspect-[583/640] w-full md:h-full md:aspect-auto"
            >
              <MediaImage
                src={heroPortrait || "/images/hero_portrait.jpeg"}
                alt={siteMeta.name}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 583px"
                className="object-cover"
              />
            </Parallax>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(140% 100% at 50% 60%, rgba(255,99,34,0) 40%, rgba(255,99,34,0.35) 100%)",
              }}
            />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function SlideshowControl({
  progress,
  paused,
  onTogglePause,
  playLabel,
  pauseLabel,
}: {
  progress: MotionValue<number>;
  paused: boolean;
  onTogglePause: () => void;
  playLabel: string;
  pauseLabel: string;
}) {
  return (
    <div className="pointer-events-none absolute bottom-4 right-4 md:bottom-6 md:right-6">
      <div className="relative" style={{ width: 44, height: 44 }}>
        <svg
          width={44}
          height={44}
          viewBox="0 0 44 44"
          aria-hidden="true"
          className="-rotate-90"
        >
          <circle
            cx={22}
            cy={22}
            r={21.25}
            fill="none"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth={1.5}
          />
          <motion.circle
            cx={22}
            cy={22}
            r={21.25}
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth={1.5}
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
        </svg>
        <button
          type="button"
          aria-label={paused ? playLabel : pauseLabel}
          data-no-transition="true"
          data-cursor="pointer"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onTogglePause();
          }}
          className="pointer-events-auto absolute inset-0 flex items-center justify-center rounded-full text-white transition-opacity duration-200 hover:opacity-80 active:opacity-60"
        >
          {paused ? (
            <svg
              width="10"
              height="12"
              viewBox="0 0 10 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M0 0v12l10-6L0 0z" />
            </svg>
          ) : (
            <svg
              width="10"
              height="12"
              viewBox="0 0 10 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="3" height="12" />
              <rect x="7" y="0" width="3" height="12" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

export function FeaturedWork() {
  const { t } = useLocale();
  const { siteConfig } = usePortfolioData();
  const slides = siteConfig.featuredSlides;
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  useEffect(() => {
    if (slides.length === 0) return;
    if (activeSlide >= slides.length) setActiveSlide(0);
  }, [slides.length, activeSlide]);

  useEffect(() => {
    if (paused || slides.length === 0) return;
    const current = progress.get();
    const controls = animate(progress, 1, {
      duration: ((1 - current) * 3500) / 1000,
      ease: "linear",
      onComplete: () => {
        progress.set(0);
        setActiveSlide((prev) => (prev + 1) % slides.length);
      },
    });
    return () => controls.stop();
  }, [paused, activeSlide, progress, slides.length]);

  if (slides.length === 0) return null;

  return (
    <section className="px-5 py-16 md:px-10 md:py-32">
      <div className="mx-auto max-w-[89.5rem]">
        <Reveal>
          <LocaleLink href="/work" data-cursor="link" className="group block">
            <figure className="relative overflow-hidden">
              <Parallax
                offset={50}
                className="img-skeleton aspect-[4/5] w-full md:aspect-[16/9]"
              >
                {slides.map((src, i) => (
                  <motion.div
                    key={`${src}-${i}`}
                    initial={false}
                    animate={{ opacity: i === activeSlide ? 1 : 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <MediaImage
                      src={src}
                      alt=""
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </motion.div>
                ))}
              </Parallax>
              <SlideshowControl
                progress={progress}
                paused={paused}
                onTogglePause={() => setPaused((prev) => !prev)}
                playLabel={t.home.playSlideshow}
                pauseLabel={t.home.pauseSlideshow}
              />
            </figure>
          </LocaleLink>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectCardLink({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
}) {
  if (project.tileOnly) {
    return <Fragment>{children}</Fragment>;
  }
  return (
    <LocaleLink href={`/work/${project.slug}`} className="block">
      {children}
    </LocaleLink>
  );
}

function ProjectTile({ project }: { project: Project }) {
  const { locale, t } = useLocale();
  const titleText = pickLocalized(project.title, locale);

  return (
    <figure
      data-cursor={project.tileOnly ? undefined : "link"}
      className="group"
    >
      <ProjectCardLink project={project}>
        <div>
          <div className="overflow-hidden">
            {project.accent ? (
              <div
                className="relative flex aspect-[4/5] items-center justify-center"
                style={{ background: project.accent }}
              >
                {project.accentTag && (
                  <span className="absolute left-7 top-7 text-[15px] tracking-[0.02em] text-white">
                    {project.accentTag}
                  </span>
                )}
                <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full bg-white/15 backdrop-blur">
                  <span className="text-[11px] uppercase tracking-[0.08em] text-white">
                    {t.work.viewProject}
                  </span>
                </div>
              </div>
            ) : project.showreel && project.showreel.length > 0 ? (
              <Parallax offset={40} className="img-skeleton aspect-[4/5] w-full">
                <Showreel
                  frames={project.showreel}
                  alt={project.imageAlt ?? titleText}
                  interval={1500}
                  className="h-full w-full"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </Parallax>
            ) : (
              <Parallax offset={40} className="img-skeleton aspect-[4/5] w-full">
                <MediaImage
                  src={project.image}
                  alt={project.imageAlt ?? titleText}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={cn("object-cover", project.imageObjectClassName)}
                  style={
                    !project.imageObjectClassName && project.imageObjectPosition
                      ? { objectPosition: project.imageObjectPosition }
                      : undefined
                  }
                />
              </Parallax>
            )}
          </div>

          <figcaption className="mt-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[19px]">
                {titleText}
                {project.caseStudyComing && (
                  <span className="ml-2.5 bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent">
                    {t.work.comingSoon}
                  </span>
                )}
              </span>
              {project.year && (
                <span className="shrink-0 whitespace-nowrap text-[15px] text-[var(--color-text-muted)]">
                  {project.year}
                </span>
              )}
            </div>
            <span className="mt-1 block text-[15px] leading-[1.5] text-[var(--color-text-muted)] md:max-w-[40ch]">
              {project.tileDescription
                ? pickLocalized(project.tileDescription, locale)
                : project.category}
            </span>
          </figcaption>
        </div>
      </ProjectCardLink>
    </figure>
  );
}

export function ProjectGrid() {
  const { t } = useLocale();
  const { projects } = usePortfolioData();
  const visible = projects.filter((p) => !p.homepageHidden && !p.hidden);
  const left = visible.filter((_, i) => i % 2 === 0);
  const right = visible.filter((_, i) => i % 2 === 1);

  return (
    <section className="px-5 py-16 md:px-10 md:py-32">
      <div className="mx-auto max-w-[89.5rem]">
        <Reveal className="mb-12 md:mb-16">
          <h2 className="font-serif font-light text-[clamp(32px,4.5vw,64px)] leading-[1.05] tracking-[-0.03em]">
            {t.home.selectedWork}
          </h2>
        </Reveal>

        <div className="grid gap-x-8 md:grid-cols-2">
          <div className="flex flex-col gap-14 md:gap-[16rem]">
            {left.map((project) => (
              <Reveal key={project.slug}>
                <ProjectTile project={project} />
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex flex-col gap-14 md:mt-[15rem] md:gap-[16rem]">
            {right.map((project) => (
              <Reveal key={project.slug}>
                <ProjectTile project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const { t, locale } = useLocale();
  const { siteConfig } = usePortfolioData();
  const services = siteConfig.services;

  return (
    <section className="px-5 py-16 md:px-10 md:py-32">
      <div className="mx-auto max-w-[89.5rem]">
        <Reveal>
          <h2 className="mb-10 font-serif font-light text-[clamp(32px,4.5vw,64px)] leading-[1.05] tracking-[-0.03em] md:mb-16 md:text-center">
            {t.home.services.heading}
          </h2>
        </Reveal>

        {services.length > 0 && (
          <ul className="grid border-t border-[var(--color-border)] md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal
                key={service.index}
                delay={0.05 * i}
                className="border-b border-[var(--color-border)] md:[&:not(:nth-child(3n))]:border-r md:[&:not(:nth-child(3n))]:border-[var(--color-border)]"
              >
                <li className="py-6 md:p-8">
                  <span className="text-[11px] text-[var(--color-text-muted)]">
                    {service.index}
                  </span>
                  <h3 className="mt-5 font-serif text-[26px] font-light leading-tight md:mt-8 md:text-[30px]">
                    {pickLocalized(service.title, locale)}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.55] text-[var(--color-text-muted)] md:mt-6 md:max-w-[34ch]">
                    {pickLocalized(service.description, locale)}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        )}

        <Reveal>
          <div className="flex flex-col items-start gap-6 border-b border-[var(--color-border)] py-12 md:flex-row md:items-center md:justify-between md:gap-10 md:px-8 md:py-14">
            <p className="font-serif font-light leading-[1.15] tracking-[-0.02em] text-[clamp(22px,2.4vw,32px)] md:max-w-[28ch]">
              <span className="bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent">
                {t.home.services.ctaLine}
              </span>
            </p>
            <LocaleLink
              href="/contact"
              data-cursor="pointer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white bg-white px-6 text-[15px] leading-none text-black transition-colors duration-200 hover:bg-transparent hover:text-white"
            >
              {t.home.services.ctaButton}
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 7h8" />
                <path d="M7.5 3.5L11 7L7.5 10.5" />
              </svg>
            </LocaleLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const { t, locale } = useLocale();
  const { siteConfig } = usePortfolioData();
  const testimonials = siteConfig.testimonials;
  if (testimonials.length === 0) return null;

  return (
    <section className="px-5 py-16 md:px-10 md:py-32">
      <div className="mx-auto max-w-[89.5rem]">
        <Reveal className="mb-12 md:mb-16">
          <h2 className="font-serif font-light text-[clamp(32px,4.5vw,64px)] leading-[1.05] tracking-[-0.03em]">
            {t.home.kindWords}
          </h2>
        </Reveal>

        <div className="border-t border-[var(--color-border)]">
          {testimonials.map((item, i) => (
            <Reveal key={`${item.author}-${i}`} delay={0.05 * i}>
              <article className="grid gap-8 border-b border-[var(--color-border)] py-12 md:grid-cols-12 md:gap-10 md:py-20">
                <blockquote className="font-serif font-light tracking-[-0.015em] text-[clamp(18px,1.6vw,24px)] leading-[1.4] md:col-span-8">
                  “{pickLocalized(item.quote, locale)}”
                </blockquote>
                <figcaption className="flex flex-col text-[14px] md:col-span-4 md:items-end md:text-right">
                  <span>{item.author}</span>
                  {item.affiliations.map((aff, j) => (
                    <span
                      key={j}
                      className={`${j === 0 ? "mt-1" : ""} text-[var(--color-text-muted)]`}
                    >
                      {pickLocalized(aff, locale)}
                    </span>
                  ))}
                </figcaption>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleCardInner({ article }: { article: Article }) {
  const { locale } = useLocale();
  const title = pickLocalized(article.title, locale);
  const desc = pickLocalized(article.description, locale);

  return (
    <article data-cursor="link" className="group">
      <div>
        <div className="relative overflow-hidden">
          <Parallax offset={30} className="img-skeleton aspect-[16/9] w-full">
            <MediaImage
              src={article.image}
              alt={article.imageAlt ?? title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </Parallax>
          {article.badge && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-[150px] w-[150px]"
                style={{
                  background:
                    "radial-gradient(circle at top right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0) 80%)",
                }}
              />
              <MediaImage
                src={article.badge.src}
                alt={article.badge.alt}
                width={120}
                height={120}
                sizes="120px"
                className="pointer-events-none absolute right-3 top-3 h-[72px] w-[72px] drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)] md:h-[96px] md:w-[96px]"
              />
            </>
          )}
        </div>
        <h3 className="mt-6 text-[19px]">{title}</h3>
        <p className="mt-1 max-w-[42ch] text-[15px] leading-[1.55] text-[var(--color-text-muted)]">
          {desc}
        </p>
      </div>
    </article>
  );
}

function ArticleCard({ article }: { article: Article }) {
  if (article.body || (article.sections && article.sections.length > 0)) {
    return (
      <LocaleLink
        href={`/articles/${article.slug}`}
        data-cursor="link"
        className="block"
      >
        <ArticleCardInner article={article} />
      </LocaleLink>
    );
  }
  return <ArticleCardInner article={article} />;
}

export function Articles({ variant = "home" }: { variant?: "home" | "page" } = {}) {
  const { t } = useLocale();
  const { articles } = usePortfolioData();
  const visibleArticles = articles.filter((a) => !a.hidden);
  const isCarousel = visibleArticles.length > 4;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const Heading = variant === "page" ? "h1" : "h2";

  const scrollByDir = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = 0.8 * el.clientWidth * (dir === "left" ? -1 : 1);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      className={cn(
        "px-5 md:px-10",
        variant === "page"
          ? "pt-32 pb-16 md:pt-[8.75rem] md:pb-32"
          : "py-16 md:py-32"
      )}
    >
      <div className="mx-auto max-w-[89.5rem]">
        <Reveal className="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <Heading className="font-serif font-light text-[clamp(32px,4.5vw,64px)] leading-[1.05] tracking-[-0.03em]">
            {t.home.thingsWorthSharing}
          </Heading>
          {isCarousel && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByDir("left")}
                aria-label={t.home.scrollLeft}
                data-cursor="pointer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => scrollByDir("right")}
                aria-label={t.home.scrollRight}
                data-cursor="pointer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </Reveal>

        {isCarousel ? (
          <Reveal>
            <div
              ref={scrollRef}
              className={cn(
                "-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 md:-mx-10 md:gap-8 md:px-10",
                "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              )}
            >
              {visibleArticles.map((article) => (
                <div
                  key={article.slug}
                  className="w-[85%] flex-none snap-start md:w-[calc((89.5rem-2.5rem*2-2rem*2)/3)]"
                >
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          </Reveal>
        ) : (
          <div
            className={cn(
              "grid items-start gap-8",
              visibleArticles.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"
            )}
          >
            {visibleArticles.map((article, i) => (
              <Reveal key={article.slug} delay={0.08 * i}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
