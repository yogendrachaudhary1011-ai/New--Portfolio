import { useState, type FormEvent } from "react";
import { LocaleLink, useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useToast } from "../context/ToastContext";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

const LABEL_CLASS =
  "block text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]";

const INPUT_BASE_CLASS = cn(
  "mt-3 w-full bg-transparent text-[17px] text-[var(--color-text)] outline-none",
  "border-0 border-b pb-3",
  "transition-colors duration-200",
  "placeholder:text-[var(--color-text-muted)]/60"
);

const ERROR_CLASS = "mt-2 text-[12px] text-[#E5484D]";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending">("idle");

  const { toast } = useToast();
  const { t, locale } = useLocale();
  const { siteConfig, submitContactMessage } = usePortfolioData();
  const siteMeta = siteConfig.siteMeta;
  const c = t.contact;

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = c.errors.name;
    if (!email.trim()) nextErrors.email = c.errors.email;
    else if (!EMAIL_RE.test(email.trim())) nextErrors.email = c.errors.emailInvalid;
    if (!message.trim()) nextErrors.message = c.errors.message;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = (["name", "email", "message"] as const).find(
        (key) => nextErrors[key]
      );
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      }
      return;
    }

    if (company.trim()) {
      toast(c.toast.success, "success");
      return;
    }

    setStatus("sending");
    try {
      await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || undefined,
        message: message.trim(),
        locale,
      });
      toast(c.toast.success, "success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      toast(c.toast.genericError, "error");
    } finally {
      setStatus("idle");
    }
  };

  const inputClass = (hasError: boolean) =>
    cn(
      INPUT_BASE_CLASS,
      hasError
        ? "border-[#E5484D] focus:border-[#E5484D]"
        : "border-[var(--color-border)] focus:border-[#B7B6E8]"
    );

  return (
    <section className="px-5 pt-32 md:px-10 md:pt-[8.75rem]">
      <div className="mx-auto max-w-[89.5rem]">
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <h1 className="font-serif font-light [line-height:1.05] tracking-[-0.04em] text-[clamp(40px,5vw,5rem)]">
                {c.heading}
              </h1>
            </Reveal>
            <Reveal>
              <p className="mt-8 max-w-[42ch] text-[17px] leading-[1.55] text-[var(--color-text-muted)]">
                {c.intro}
              </p>
            </Reveal>
            <Reveal>
              <a
                href={`mailto:${siteMeta.email}`}
                data-cursor="link"
                className="group relative mt-8 inline-flex items-baseline gap-3 text-[clamp(20px,1.6vw,26px)]"
              >
                <span className="relative inline-block bg-[linear-gradient(90deg,#EBE1B0_-86.53%,#AEA8FE_100%)] bg-clip-text text-transparent">
                  {siteMeta.email}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-[0.06em] h-[0.05em] origin-left scale-x-0 bg-[#AEA8FE] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none text-[#AEA8FE] -translate-x-2 translate-y-1 opacity-0",
                    "transition-all duration-500 ease-out",
                    "group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                  )}
                >
                  ↗
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal className="md:col-span-6 md:col-start-7">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-y-10 md:grid-cols-2 md:gap-x-10">
                <div>
                  <label htmlFor="contact-name" className={LABEL_CLASS}>
                    {c.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError("name");
                    }}
                    className={inputClass(Boolean(errors.name))}
                    placeholder={c.namePlaceholder}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className={ERROR_CLASS}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className={LABEL_CLASS}>
                    {c.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError("email");
                    }}
                    className={inputClass(Boolean(errors.email))}
                    placeholder={c.emailPlaceholder}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className={ERROR_CLASS}>
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-10">
                <label htmlFor="contact-subject" className={LABEL_CLASS}>
                  {c.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={200}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass(false)}
                  placeholder={c.subjectPlaceholder}
                />
              </div>

              <div className="mt-10">
                <label htmlFor="contact-message" className={LABEL_CLASS}>
                  {c.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={5000}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearError("message");
                  }}
                  className={cn(inputClass(Boolean(errors.message)), "resize-none")}
                  placeholder={c.messagePlaceholder}
                />
                {errors.message && (
                  <p id="contact-message-error" className={ERROR_CLASS}>
                    {errors.message}
                  </p>
                )}
              </div>

              <div aria-hidden="true" className="hidden">
                <label>
                  Company
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </label>
              </div>

              <div className="mt-12">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  data-cursor="pointer"
                  className={cn(
                    "inline-flex h-12 items-center rounded-full border border-white bg-white px-6 text-[15px] leading-none text-black",
                    "transition-colors duration-200 hover:bg-transparent hover:text-white",
                    "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-white disabled:hover:text-black"
                  )}
                >
                  {status === "sending" ? c.sending : c.submit}
                </button>
                <p className="mt-5 max-w-[42ch] text-[12px] leading-[1.5] text-[var(--color-text-muted)]">
                  {c.consentPrefix}
                  <LocaleLink
                    href="/privacy"
                    data-cursor="pointer"
                    className="underline underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                  >
                    {c.privacyLink}
                  </LocaleLink>
                  {c.consentSuffix}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
