import { LocaleLink } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { Reveal } from "./Reveal";

export function PrivacyView() {
  const { siteConfig } = usePortfolioData();
  const siteMeta = siteConfig.siteMeta;

  return (
    <div className="flex-1 px-5 pt-32 pb-16 md:px-10 md:pt-[8.75rem] md:pb-32">
      <div className="mx-auto max-w-[89.5rem]">
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-12">
          <header className="md:col-span-5">
            <Reveal eager>
              <p className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                Legal
              </p>
            </Reveal>
            <Reveal eager>
              <h1 className="mt-6 font-serif font-light [line-height:1.05] tracking-[-0.04em] text-[clamp(40px,5vw,5rem)]">
                Privacy Policy
              </h1>
            </Reveal>
            <Reveal eager>
              <p className="mt-6 text-[15px] text-[var(--color-text-muted)]">
                Last updated: 2 May 2026
              </p>
            </Reveal>
          </header>

          <Reveal eager className="md:col-span-7">
            <div className="space-y-12 text-[17px] leading-[1.65] text-[var(--color-text-soft)]">
              <section>
                <p>
                  This page explains what personal data is collected when you use {siteMeta.name}’s
                  portfolio site, why it is processed, and what your rights are under the EU
                  General Data Protection Regulation (Regulation (EU) 2016/679, “GDPR”).
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  Data controller
                </h2>
                <div className="space-y-4">
                  <p>
                    {siteMeta.name}, an independent designer based in {siteMeta.location}. The
                    simplest way to reach me is by email at{" "}
                    <a
                      href={`mailto:${siteMeta.email}`}
                      data-cursor="link"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      {siteMeta.email}
                    </a>
                    .
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  What data is processed and why
                </h2>
                <div className="space-y-4">
                  <h3 className="text-[var(--color-text)]">Contact form</h3>
                  <p>
                    When you submit the form on{" "}
                    <LocaleLink
                      href="/contact"
                      data-cursor="pointer"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      /contact
                    </LocaleLink>
                    , your name, email address, optional subject, and message are stored securely
                    in Cloud Firestore so I can review and respond to your inquiry. You can also
                    reach out directly via{" "}
                    <a
                      href={`mailto:${siteMeta.email}`}
                      data-cursor="link"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      {siteMeta.email}
                    </a>
                    .
                  </p>
                  <p>
                    The lawful basis for email correspondence is <em>legitimate interest</em> (Art.
                    6(1)(f) GDPR) — you actively initiated contact, and only the data necessary to
                    reply is processed. If the conversation moves toward a possible engagement,
                    processing for that conversation falls under Art. 6(1)(b) (steps prior to
                    entering a contract).
                  </p>

                  <h3 className="mt-8 text-[var(--color-text)]">Cookies &amp; tracking</h3>
                  <p>
                    This site runs without third-party analytics beacons, tracking pixels, or
                    advertising cookies. Minimal browser storage is used only to remember whether
                    the opening intro has been seen and your selected language preference, while
                    Firebase Authentication cookies/tokens are used solely for administrator sign-in.
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  Retention
                </h2>
                <div className="space-y-4">
                  <p>
                    Messages sent via email are kept as long as needed to handle our conversation
                    and any reasonable follow-up, and no longer than 24 months from the last
                    interaction — unless a contractual or legal obligation requires longer
                    retention. You can ask for earlier deletion at any time.
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  Your rights
                </h2>
                <div className="space-y-4">
                  <p>Under the GDPR you have the right to:</p>
                  <ul className="ml-5 list-disc space-y-1.5">
                    <li>access the data I hold about you;</li>
                    <li>have inaccurate data corrected;</li>
                    <li>request deletion (“right to be forgotten”);</li>
                    <li>restrict or object to processing;</li>
                    <li>receive your data in a portable format;</li>
                    <li>
                      lodge a complaint with the Czech supervisory authority,{" "}
                      <a
                        href="https://uoou.gov.cz"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="link"
                        className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                      >
                        Úřad pro ochranu osobních údajů
                      </a>
                      .
                    </li>
                  </ul>
                  <p>
                    To exercise any of these rights, email{" "}
                    <a
                      href={`mailto:${siteMeta.email}`}
                      data-cursor="link"
                      className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                    >
                      {siteMeta.email}
                    </a>
                    .
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-serif text-[clamp(22px,2.4vw,30px)] font-light leading-[1.2] tracking-[-0.02em] text-[var(--color-text)]">
                  Changes
                </h2>
                <div className="space-y-4">
                  <p>
                    This policy may be updated from time to time. The “Last updated” date at the
                    top reflects the current version.
                  </p>
                </div>
              </section>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
