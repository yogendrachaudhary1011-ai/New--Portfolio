import { useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { MediaImage } from "./MediaImage";
import { Reveal } from "./Reveal";

function AboutIntro() {
  const { t } = useLocale();
  const { siteConfig } = usePortfolioData();
  const introImage = siteConfig.about.introImage || "/images/me-working.jpg";
  return (
    <section className="relative px-5 pt-32 pb-16 md:px-10 md:pt-[8.75rem] md:pb-24">
      <div className="relative mx-auto w-full max-w-[89.5rem]">
        <Reveal eager>
          <h1 className="font-serif font-light leading-[0.95] tracking-[-0.04em] text-[clamp(36px,5.4vw,5rem)] max-w-[22ch]">
            {t.about.intro.heading}
          </h1>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 max-w-[60rem] md:mt-14">
          <div className="space-y-5 text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
            {t.about.intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-16 md:mt-24">
          <div className="img-skeleton relative aspect-[16/9] w-full overflow-hidden">
            <MediaImage
              src={introImage}
              alt={t.about.intro.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 89.5rem"
              className="object-cover object-[center_25%]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutSections({ from = 0, to }: { from?: number; to?: number }) {
  const { t } = useLocale();
  const sections = t.about.sections.slice(from, to);

  return (
    <section className="relative px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto w-full max-w-[89.5rem]">
        <div className="space-y-16 md:space-y-28">
          {sections.map((section, i) => (
            <Reveal key={i} className="grid gap-y-4 md:grid-cols-12 md:gap-x-12">
              <h2 className="font-serif font-light leading-[1.1] tracking-[-0.02em] text-[clamp(26px,3vw,40px)] max-w-[14ch] md:col-span-4">
                {section.heading}
              </h2>
              <div className="md:col-span-7 md:col-start-6">
                <div className="space-y-5 text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
                  {section.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
                {"image" in section && section.image && (
                  <figure className="img-skeleton relative mt-10 aspect-[4/3] w-full overflow-hidden md:mt-12">
                    <MediaImage
                      src={section.image.src}
                      alt={section.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </figure>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPhotos() {
  const { siteConfig } = usePortfolioData();
  const aboutPhotos = siteConfig.about.photos;
  if (aboutPhotos.length === 0) return null;
  return (
    <section className="relative px-5 py-16 md:px-10 md:py-24">
      <div className="relative mx-auto w-full max-w-[89.5rem]">
        <Reveal>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
            {aboutPhotos.map((photo, idx) => (
              <div
                key={`${photo.src}-${idx}`}
                className="img-skeleton relative aspect-[4/5] w-full overflow-hidden"
              >
                <MediaImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 22vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PillList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, idx) => (
        <li
          key={`${item}-${idx}`}
          className="inline-flex h-9 items-center rounded-full border border-[var(--color-border)] px-4 text-[14px] leading-none text-[var(--color-text)]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function AboutSkills() {
  const { t } = useLocale();
  const { siteConfig } = usePortfolioData();
  return (
    <section
      aria-label={t.about.skills.sectionLabel}
      className="relative px-5 py-16 md:px-10 md:py-24"
    >
      <div className="relative mx-auto w-full max-w-[89.5rem]">
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="font-serif font-light leading-[1.05] tracking-[-0.03em] text-[clamp(26px,3vw,40px)] max-w-[20ch]">
                {t.about.skills.skillsHeading}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 md:mt-12">
              <PillList items={siteConfig.about.skills} />
            </Reveal>
          </div>
          <div>
            <Reveal>
              <h2 className="font-serif font-light leading-[1.05] tracking-[-0.03em] text-[clamp(26px,3vw,40px)] max-w-[20ch]">
                {t.about.skills.toolsHeading}
              </h2>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 md:mt-12">
              <PillList items={siteConfig.about.tools} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutMusic() {
  const { t } = useLocale();
  const { siteConfig } = usePortfolioData();
  if (siteConfig.about.albums.length === 0) return null;
  return (
    <section
      aria-labelledby="about-music-heading"
      className="relative px-5 py-16 md:px-10 md:py-24"
    >
      <div className="relative mx-auto w-full max-w-[89.5rem]">
        <Reveal>
          <h2
            id="about-music-heading"
            className="font-serif font-light leading-[1.05] tracking-[-0.03em] text-[clamp(28px,3.6vw,48px)] max-w-[20ch]"
          >
            {t.about.music.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 md:mt-14">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 md:gap-6">
            {siteConfig.about.albums.map((src, idx) => (
              <li
                key={`${src}-${idx}`}
                className="img-skeleton relative aspect-square w-full overflow-hidden"
              >
                <MediaImage
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, 16vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function AboutView() {
  return (
    <>
      <AboutIntro />
      <AboutSections from={0} to={2} />
      <AboutPhotos />
      <AboutSections from={2} />
      <AboutSkills />
      <AboutMusic />
    </>
  );
}
