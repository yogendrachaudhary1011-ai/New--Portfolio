import {
  Fragment,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { AspectRatio, GalleryItem, Project, ProjectTag } from "../data/types";
import { LocaleLink, useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { cn } from "../utils/cn";
import { pickLocalized } from "../utils/i18n";
import { MediaImage } from "./MediaImage";
import { MediaVideo } from "./MediaVideo";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";
import { Showreel } from "./Showreel";

function WorkCardWrapper({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
}) {
  if (project.tileOnly) {
    return <div className="group block">{children}</div>;
  }
  return (
    <LocaleLink
      href={`/work/${project.slug}`}
      data-cursor="link"
      className="group block"
    >
      {children}
    </LocaleLink>
  );
}

function FilterButton({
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

export function WorkView() {
  const { t, locale } = useLocale();
  const { projects } = usePortfolioData();
  const visibleProjects = useMemo(
    () => projects.filter((p) => !p.hidden),
    [projects]
  );
  const [selectedTag, setSelectedTag] = useState<"all" | ProjectTag>("all");

  const availableTags = useMemo(() => {
    const present = new Set<ProjectTag>();
    for (const p of visibleProjects) {
      p.tags.forEach((tag) => present.add(tag));
    }
    return (Object.keys(t.work.filterLabels) as ProjectTag[]).filter((tag) =>
      present.has(tag)
    );
  }, [visibleProjects, t.work.filterLabels]);

  const filtered = useMemo(
    () =>
      selectedTag === "all"
        ? visibleProjects
        : visibleProjects.filter((p) => p.tags.includes(selectedTag)),
    [selectedTag, visibleProjects]
  );

  return (
    <div className="mx-auto max-w-[89.5rem]">
      <Reveal>
        <h1 className="max-w-[18ch] font-serif font-light leading-[1.02] tracking-[-0.04em] text-[clamp(40px,5.6vw,88px)] md:max-w-[20ch]">
          {t.work.pageHeading}
        </h1>
      </Reveal>
      <Reveal delay={0.1} className="mt-8 max-w-[42rem] md:mt-10">
        <p className="text-[1.0625rem] leading-[1.55] text-[var(--color-text-muted)] md:text-[1.1875rem]">
          {t.work.pageIntro}
        </p>
      </Reveal>

      <Reveal delay={0.15} className="mt-10 md:mt-14">
        <ul role="tablist" className="flex flex-wrap gap-2">
          <FilterButton
            label={t.work.filterAll}
            active={selectedTag === "all"}
            onClick={() => setSelectedTag("all")}
          />
          {availableTags.map((tag) => (
            <FilterButton
              key={tag}
              label={t.work.filterLabels[tag]}
              active={selectedTag === tag}
              onClick={() => setSelectedTag(tag)}
            />
          ))}
        </ul>
      </Reveal>

      <ul className="mt-10 grid grid-cols-1 gap-12 md:mt-14 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
        {filtered.map((project, i) => {
          const isWide = (Math.floor(i / 2) + (i % 2)) % 2 === 0;
          const titleText = pickLocalized(project.title, locale);

          return (
            <li
              key={project.slug}
              className={cn(isWide ? "md:col-span-8" : "md:col-span-4")}
            >
              <WorkCardWrapper project={project}>
                <figure>
                  <div className="relative w-full overflow-hidden aspect-[4/5] md:aspect-auto md:h-[clamp(440px,46vw,620px)]">
                    {project.showreel && project.showreel.length > 0 ? (
                      <Showreel
                        frames={project.showreel}
                        alt={project.imageAlt ?? titleText}
                        interval={1000}
                        playWhileHovered
                        className="h-full w-full"
                        sizes={
                          isWide
                            ? "(max-width: 768px) 100vw, 67vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                      />
                    ) : (
                      <MediaImage
                        src={project.image}
                        alt={project.imageAlt ?? titleText}
                        fill
                        sizes={
                          isWide
                            ? "(max-width: 768px) 100vw, 67vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className={cn("object-cover", project.imageObjectClassName)}
                        style={
                          !project.imageObjectClassName && project.imageObjectPosition
                            ? { objectPosition: project.imageObjectPosition }
                            : undefined
                        }
                      />
                    )}
                  </div>

                  <figcaption className="mt-5 flex items-baseline justify-between gap-4 text-[14px]">
                    <div className="flex flex-col gap-1">
                      <span className="text-[16px]">
                        {titleText}
                        {project.caseStudyComing && (
                          <span className="ml-2 bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent">
                            {t.work.comingSoon}
                          </span>
                        )}
                      </span>
                      <span className="text-[var(--color-text-muted)]">
                        {project.category}
                      </span>
                    </div>
                    {project.year && (
                      <span className="text-[var(--color-text-muted)]">
                        {project.year}
                      </span>
                    )}
                  </figcaption>
                </figure>
              </WorkCardWrapper>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  "16/9": "aspect-[4/3] md:aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[4/3] md:aspect-[3/4]",
  "1/1": "aspect-[4/3] md:aspect-square",
  "21/9": "aspect-[4/3] md:aspect-[21/9]",
};

function BeforeAfterComparison({
  before,
  after,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
}: {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const { t } = useLocale();
  const resolvedBeforeLabel = beforeLabel ?? t.work.comparisonDefaults.before;
  const resolvedAfterLabel = afterLabel ?? t.work.comparisonDefaults.after;
  const [percent, setPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const { left, width } = el.getBoundingClientRect();
    const clamped = (Math.max(0, Math.min(clientX - left, width)) / width) * 100;
    setPercent(clamped);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden touch-none"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
    >
      <div className="pointer-events-none absolute inset-0">
        <MediaImage
          src={after}
          alt={afterAlt ?? "After"}
          fill
          sizes="100vw"
          draggable={false}
          className="object-cover select-none"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <MediaImage
          src={before}
          alt={beforeAlt ?? "Before"}
          fill
          sizes="100vw"
          draggable={false}
          className="object-cover select-none"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-y-0"
        style={{ left: `${percent}%`, transform: "translateX(-50%)" }}
      >
        <div className="h-full w-px bg-white/70" />
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_2px_16px_rgba(0,0,0,0.5)]">
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
            <path
              d="M4.5 1L1 5L4.5 9"
              stroke="#000"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.5 1L15 5L11.5 9"
              stroke="#000"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-sm bg-black/40 px-2 py-[3px] text-[11px] uppercase tracking-[0.1em] text-white/80 backdrop-blur-sm">
        {resolvedBeforeLabel}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-sm bg-black/40 px-2 py-[3px] text-[11px] uppercase tracking-[0.1em] text-white/80 backdrop-blur-sm">
        {resolvedAfterLabel}
      </span>
    </div>
  );
}

function MetaCell({
  label,
  value,
  index,
}: {
  label: string;
  value: string;
  index: number;
}) {
  const hasPrev = index !== 0;
  return (
    <div
      className={cn(
        "flex flex-col py-4 md:py-7 md:px-8",
        index % 2 !== 0
          ? hasPrev
            ? "border-l border-[var(--color-border)] pl-5 md:pl-8"
            : "border-l border-[var(--color-border)] pl-5 md:border-l-0 md:pl-8"
          : hasPrev
            ? "md:border-l md:border-[var(--color-border)] md:pl-8"
            : ""
      )}
    >
      <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
        {label}
      </dt>
      <dd className="mt-1.5 text-[15px] md:mt-3 md:text-[16px]">{value}</dd>
    </div>
  );
}

function BrowserFrameVideo({ src, url }: { src: string; url?: string }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#111] shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-[#1c1c1c] px-4 py-[10px]">
        <div className="flex shrink-0 gap-[6px]">
          <div className="h-[11px] w-[11px] rounded-full bg-white/10" />
          <div className="h-[11px] w-[11px] rounded-full bg-white/10" />
          <div className="h-[11px] w-[11px] rounded-full bg-white/10" />
        </div>
        <div className="min-w-0 flex-1 rounded-full bg-white/[0.05] px-3 py-[5px]">
          <span className="block truncate font-mono text-[11px] text-white/25">
            {url ?? "veevoy.com"}
          </span>
        </div>
      </div>
      <MediaVideo src={src} autoPlay muted loop playsInline className="block w-full" />
    </div>
  );
}

function GalleryItemRenderer({
  item,
  fallbackAlt,
}: {
  item: GalleryItem;
  fallbackAlt: string;
}) {
  if (item.type === "ambient") {
    return (
      <figure>
        <div
          className={cn(
            "relative overflow-hidden border border-[var(--color-border)]",
            ASPECT_CLASSES[item.aspect ?? "16/9"]
          )}
          style={{
            background:
              "radial-gradient(85% 75% at 50% 45%, rgba(92, 0, 184, 0.34) 0%, rgba(174, 168, 254, 0.14) 45%, rgba(18, 20, 23, 0.96) 100%)",
          }}
          aria-label={item.alt ?? fallbackAlt}
        >
          <MediaImage
            src={item.src || "/images/veevoy/Hanging Vertical Banner Mockup.png"}
            alt={item.alt ?? fallbackAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-90 mix-blend-lighten"
          />
        </div>
        {item.caption && (
          <figcaption className="mt-3 text-[15px] text-[var(--color-text-muted)]">
            {item.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (item.type === "video") {
    return (
      <figure>
        <BrowserFrameVideo src={item.src} url={item.url} />
        {item.caption && (
          <figcaption className="mt-3 text-[15px] text-[var(--color-text-muted)]">
            {item.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (item.type === "comparison") {
    return (
      <figure>
        <BeforeAfterComparison
          before={item.before}
          after={item.after}
          beforeAlt={item.beforeAlt}
          afterAlt={item.afterAlt}
          beforeLabel={item.beforeLabel}
          afterLabel={item.afterLabel}
        />
        {item.caption && (
          <figcaption className="mt-3 text-[15px] text-[var(--color-text-muted)]">
            {item.caption}
          </figcaption>
        )}
      </figure>
    );
  }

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

function StoreOrLinkIcon({ href, className }: { href: string; className?: string }) {
  const lower = href.toLowerCase();
  const isApple =
    lower.includes("apps.apple.com") || lower.includes("itunes.apple.com");
  const isGoogle = lower.includes("play.google.com");
  const gradId = isApple
    ? "cta-grad-apple"
    : isGoogle
      ? "cta-grad-gplay"
      : "cta-grad-link";

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <defs>
        <linearGradient
          id={gradId}
          x1="0"
          y1="0"
          x2="24"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#EBE1B0" />
          <stop offset="1" stopColor="#AEA8FE" />
        </linearGradient>
      </defs>
      {isApple ? (
        <path
          d="M17.3311 20.7377C16.3492 21.688 15.2722 21.5398 14.2374 21.0853C13.1394 20.6203 12.1363 20.5991 10.9749 21.0853C9.5284 21.7091 8.76818 21.5292 7.90237 20.7377C2.9926 15.6691 3.71059 7.95026 9.3067 7.66516C10.6688 7.73907 11.619 8.41483 12.411 8.46762C13.5936 8.22474 14.7234 7.52778 15.9904 7.62292C17.4998 7.73907 18.6398 8.33035 19.3895 9.40748C16.265 11.2766 17.0041 15.3945 19.8655 16.5456C19.2953 18.0451 18.5553 19.534 17.321 20.7483L17.3311 20.7377ZM12.0354 6.98554C11.8771 4.63195 13.7865 2.68998 15.9808 2.5C16.2867 5.22299 13.5123 7.2494 12.0354 6.98554Z"
          fill={`url(#${gradId})`}
        />
      ) : isGoogle ? (
        <path
          d="M19.4383 12.9194L16.5285 14.4905L13.9187 12.0163L16.5493 9.52219L19.4383 11.082C19.6088 11.1739 19.7506 11.3075 19.8493 11.4689C19.948 11.6303 20 11.8138 20 12.0007C20 12.1876 19.948 12.3711 19.8493 12.5325C19.7506 12.6939 19.6088 12.8274 19.4383 12.9194ZM4.08316 4.15435C4.02832 4.28204 4.00007 4.4187 4 4.55669V19.444C4 19.5977 4.03341 19.7408 4.09207 19.869L12.3744 12.0156L4.08316 4.15435ZM13.1465 11.2838L15.5655 8.99022L5.652 3.63797C5.43943 3.52168 5.19203 3.47702 4.94962 3.51117L13.1465 11.2838ZM13.1465 12.748L4.97932 20.4923C5.20058 20.5178 5.43372 20.481 5.652 20.3627L15.5447 15.0218L13.1465 12.748Z"
          fill={`url(#${gradId})`}
        />
      ) : (
        <path
          d="M10.19 12.9051C10.5787 13.4247 11.0746 13.8547 11.6441 14.1659C12.2136 14.477 12.8434 14.662 13.4906 14.7084C14.1379 14.7547 14.7876 14.6613 15.3956 14.4345C16.0036 14.2077 16.5558 13.8528 17.0145 13.3938L19.7299 10.6785C20.5542 9.825 21.0104 8.68183 21.0001 7.49525C20.9898 6.30867 20.5138 5.17361 19.6747 4.33453C18.8357 3.49546 17.7006 3.01952 16.514 3.0092C15.3274 2.99889 14.1843 3.45504 13.3308 4.27941L11.774 5.82714M13.8105 11.0949C13.4218 10.5752 12.9258 10.1452 12.3564 9.83411C11.7869 9.52297 11.1571 9.33795 10.5098 9.2916C9.86256 9.24524 9.21288 9.33863 8.60487 9.56544C7.99685 9.79224 7.44473 10.1472 6.98594 10.6061L4.27062 13.3214C3.44625 14.175 2.9901 15.3181 3.00042 16.5047C3.01073 17.6913 3.48667 18.8264 4.32574 19.6654C5.16482 20.5045 6.29988 20.9804 7.48646 20.9908C8.67304 21.0011 9.81621 20.5449 10.6697 19.7206L12.2175 18.1728"
          stroke={`url(#${gradId})`}
          strokeWidth="1.81022"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function getMoreProjects(
  allProjects: Project[],
  currentSlug: string,
  count = 3
): Project[] {
  const pool = allProjects.filter((p) => !p.hidden && !p.tileOnly);
  const idx = pool.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return pool.slice(0, count);
  const result: Project[] = [];
  for (let i = 1; result.length < count && i < pool.length; i++) {
    const candidate = pool[(idx + i) % pool.length];
    if (candidate.slug !== currentSlug) result.push(candidate);
  }
  return result;
}

export function ProjectDetail({ project }: { project: Project }) {
  const { locale, t } = useLocale();
  const { projects } = usePortfolioData();
  const moreProjects = getMoreProjects(projects, project.slug);
  const hasSections = Boolean(project.sections && project.sections.length > 0);
  const title = pickLocalized(project.title, locale);
  const summary = project.summary ? pickLocalized(project.summary, locale) : title;

  const slotSet = new Set(
    (project.sections ?? [])
      .map((s) => s.slot)
      .filter((s): s is string => Boolean(s))
  );
  const slotted = new Map<string, GalleryItem[]>();
  const unslotted: GalleryItem[] = [];

  (project.gallery ?? []).forEach((item) => {
    if (item.slot && slotSet.has(item.slot)) {
      const list = slotted.get(item.slot) ?? [];
      list.push(item);
      slotted.set(item.slot, list);
    } else {
      unslotted.push(item);
    }
  });

  const metadata = [
    { label: t.work.metaLabels.scope, value: project.category },
    { label: t.work.metaLabels.role, value: project.role },
    { label: t.work.metaLabels.client, value: project.client },
    { label: t.work.metaLabels.year, value: project.year },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  return (
    <>
      <section className="relative px-5 pt-32 md:px-10 md:pt-[8.75rem]">
        <div className="mx-auto max-w-[89.5rem]">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              {title}
            </p>
          </Reveal>
          <Reveal>
            <h1 className="mt-6 font-serif font-light [line-height:1.1] tracking-[-0.04em] max-w-[24ch] text-[clamp(36px,5.5vw,80px)]">
              {summary}
            </h1>
          </Reveal>
          <Reveal>
            <dl className="mt-8 grid grid-cols-2 border-t border-[var(--color-border)] md:mt-12 md:grid-cols-4">
              {metadata.map((m, i) => (
                <MetaCell key={m.label} label={m.label} value={m.value} index={i} />
              ))}
            </dl>
          </Reveal>
          <Reveal>
            <figure className="mt-16 overflow-hidden">
              <Parallax
                offset={50}
                className="img-skeleton aspect-[4/3] w-full md:aspect-[16/9]"
              >
                <MediaImage
                  src={project.image}
                  alt={project.imageAlt ?? title}
                  fill
                  priority
                  sizes="100vw"
                  className={cn("object-cover", project.imageObjectClassName)}
                  style={
                    !project.imageObjectClassName && project.imageObjectPosition
                      ? { objectPosition: project.imageObjectPosition }
                      : undefined
                  }
                />
              </Parallax>
            </figure>
          </Reveal>
        </div>
      </section>

      {hasSections && project.sections && (
        <section className="px-5 py-16 md:px-10 md:py-32">
          <div className="mx-auto max-w-[89.5rem] space-y-16 md:space-y-24">
            {project.sections.map((section, i) => {
              const heading = pickLocalized(section.heading, locale);
              const imgs = section.slot ? slotted.get(section.slot) ?? [] : [];
              return (
                <Fragment key={i}>
                  <Reveal className="grid gap-y-4 md:grid-cols-12 md:gap-x-12">
                    <h2 className="font-serif font-light tracking-[-0.02em] [line-height:1.1] text-[clamp(28px,3vw,40px)] md:col-span-3">
                      {heading}
                    </h2>
                    <div className="md:col-span-7 md:col-start-4">
                      {section.decisions ? (
                        <ol className="space-y-8 text-[17px] leading-[1.55]">
                          {section.decisions.map((dec, j) => (
                            <li
                              key={j}
                              className="grid grid-cols-[3rem_1fr] gap-x-4"
                            >
                              <span className="font-serif text-[20px] tabular-nums text-[var(--color-text-muted)]">
                                {String(j + 1).padStart(2, "0")}
                              </span>
                              <div>
                                <p className="text-[18px]">
                                  {pickLocalized(dec.label, locale)}
                                </p>
                                <p className="mt-2 text-[var(--color-text-muted)]">
                                  {pickLocalized(dec.body, locale)}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      ) : section.body ? (
                        <div className="space-y-5 text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
                          {pickLocalized(section.body, locale).map((p, j) => (
                            <p key={j}>{p}</p>
                          ))}
                        </div>
                      ) : null}

                      {section.cta && (
                        <a
                          href={section.cta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="link"
                          className="group/cta relative mt-8 inline-flex items-center gap-2 pb-1 text-[1.0625rem] md:text-[1.1875rem]"
                        >
                          <StoreOrLinkIcon
                            href={section.cta.href}
                            className="h-[1.15em] w-[1.15em] shrink-0"
                          />
                          <span className="inline-flex items-center gap-2 bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent">
                            {pickLocalized(section.cta.label, locale)}
                            <span
                              aria-hidden
                              className="transition-transform duration-300 group-hover/cta:translate-x-1"
                            >
                              →
                            </span>
                          </span>
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#AEA8FE] transition-transform duration-700 ease-out group-hover/cta:scale-x-100"
                          />
                        </a>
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
                          <GalleryItemRenderer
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
                  <GalleryItemRenderer
                    item={item}
                    fallbackAlt={`${title} image ${i + 1}`}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {moreProjects.length > 0 && (
        <section className="px-5 py-16 md:px-10 md:py-32">
          <div className="mx-auto max-w-[89.5rem]">
            <Reveal>
              <h2 className="font-serif font-light leading-[1.05] tracking-[-0.03em] text-[clamp(32px,4.5vw,56px)]">
                {t.work.moreProjects}
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-y-12 md:grid-cols-3 md:gap-x-8">
              {moreProjects.map((p, i) => {
                const pTitle = pickLocalized(p.title, locale);
                return (
                  <Reveal key={p.slug} delay={0.05 * i}>
                    <LocaleLink
                      href={`/work/${p.slug}`}
                      data-cursor="link"
                      className="group block"
                    >
                      <figure>
                        <div className="overflow-hidden">
                          <div className="img-skeleton relative aspect-[4/5] w-full">
                            <MediaImage
                              src={p.image}
                              alt={p.imageAlt ?? pTitle}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <figcaption className="mt-5 flex items-start justify-between">
                          <div className="flex flex-col">
                            <span className="text-[19px]">{pTitle}</span>
                            <span className="mt-1 text-[15px] text-[var(--color-text-muted)]">
                              {p.category}
                            </span>
                          </div>
                          {p.year && (
                            <span className="text-[15px] text-[var(--color-text-muted)]">
                              {p.year}
                            </span>
                          )}
                        </figcaption>
                      </figure>
                    </LocaleLink>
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
