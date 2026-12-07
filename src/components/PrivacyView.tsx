import { LocaleLink, useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { Reveal } from "./Reveal";

function interpolateSiteMeta(text: string, name: string, location: string): string {
  return text.replace(/\{name\}/g, name).replace(/\{location\}/g, location);
}

export function PrivacyView() {
  const { siteConfig } = usePortfolioData();
  const { t } = useLocale();
  const siteMeta = siteConfig.siteMeta;
  const p = t.privacy;

  return (
    <div className="flex-1 px-5 pt-32 pb-16 md:px-10 md:pt-[8.75rem] md:pb-32">
      <div className="mx-auto max-w-[89.5rem]">
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-12">
          <header className="md:col-span-5">
            <Reveal eager>
              <p className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                {p.eyebrow}
              </p>
            </Reveal>
            <Reveal eager>
              <h1 className="mt-6 font-serif font-light [line-height:1.05] tracking-[-0.04em] text-[clamp(40px,5vw,5rem)]">
                {p.title}
              </h1>
            </Reveal>
            <Reveal eager>
              <p className="mt-6 text-[15px] text-[var(--color-text-muted)]">
                {p.lastUpdated}
              </p>
            </Reveal>
          </header>

          <Reveal eager className="md:col-span-7">
            <div className="space-y-12 text-[17px] leading-[1.65] text-[var(--color-text-soft)]">
              <section>
                <p>{interpolateSiteMeta(p.intro, siteMeta.name, siteMeta.location)}</p>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  {p.dataControllerHeading}
                </h2>
                <div className="space-y-4">
                  <p>
                    {interpolateSiteMeta(
                      p.dataControllerPrefix,
                      siteMeta.name,
                      siteMeta.location
                    )}
                    <a
                      href={`mailto:${siteMeta.email}`}
                      data-cursor="link"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      {siteMeta.email}
                    </a>
                    {p.dataControllerSuffix}
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  {p.dataProcessedHeading}
                </h2>
                <div className="space-y-4">
                  <h3 className="text-[var(--color-text)]">{p.contactFormSubheading}</h3>
                  <p>
                    {p.contactFormPara1BeforeLink}
                    <LocaleLink
                      href="/contact"
                      data-cursor="pointer"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      /contact
                    </LocaleLink>
                    {p.contactFormPara1Mid}
                    <a
                      href={`mailto:${siteMeta.email}`}
                      data-cursor="link"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      {siteMeta.email}
                    </a>
                    {p.contactFormPara1AfterEmail}
                  </p>
                  <p>{p.contactFormLawfulBasis}</p>

                  <h3 className="mt-8 text-[var(--color-text)]">{p.cookiesSubheading}</h3>
                  <p>{p.cookiesBody}</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  {p.retentionHeading}
                </h2>
                <div className="space-y-4">
                  <p>{p.retentionBody}</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  {p.rightsHeading}
                </h2>
                <div className="space-y-4">
                  <p>{p.rightsIntro}</p>
                  <ul className="ml-5 list-disc space-y-1.5">
                    {p.rightsItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                    <li>
                      {p.rightsComplaintPrefix}
                      <a
                        href={p.rightsComplaintUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="link"
                        className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                      >
                        {p.rightsComplaintAuthority}
                      </a>
                      .
                    </li>
                  </ul>
                  <p>
                    {p.rightsContactPrefix}
                    <a
                      href={`mailto:${siteMeta.email}`}
                      data-cursor="link"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      {siteMeta.email}
                    </a>
                    {p.rightsContactSuffix}
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  {p.changesHeading}
                </h2>
                <div className="space-y-4">
                  <p>{p.changesBody}</p>
                </div>
              </section>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
