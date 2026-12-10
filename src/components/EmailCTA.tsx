import { useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { Reveal } from "./Reveal";

export function EmailCTA() {
  const { t } = useLocale();
  const { siteConfig } = usePortfolioData();
  const siteMeta = siteConfig.siteMeta;
  const displayEmail = siteMeta.emailDisplay.trim() || siteMeta.email;

  return (
    <section className="px-5 pb-12 pt-16 md:px-10 md:pb-16 md:pt-32">
      <div className="mx-auto max-w-[89.5rem]">
        <Reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] md:mb-8">
            {t.emailCta.kicker}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <a
            href={`mailto:${siteMeta.email}`}
            data-cursor="link"
            className="group relative inline-block max-w-full font-serif font-light leading-[1.05] tracking-[-0.04em] text-[clamp(22px,6.2vw,128px)] md:text-[clamp(48px,8.5vw,128px)]"
          >
            <span className="relative inline-block whitespace-nowrap bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent">
              {displayEmail}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-[0.06em] h-[0.04em] origin-left scale-x-0 bg-[#AEA8FE] transition-transform duration-700 ease-out group-hover:scale-x-100"
              />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
