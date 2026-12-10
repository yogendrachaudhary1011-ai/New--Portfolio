import { useEffect, useState } from "react";
import { LocaleLink, useLocale } from "../context/LocaleContext";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { Link } from "../context/RouterContext";

function resolveLocationTimeZone(location?: string): string {
  const lower = (location ?? "").toLowerCase();
  if (!lower) return "Asia/Kathmandu";
  if (lower.includes("prague") || lower.includes("czech") || lower.includes("brno")) return "Europe/Prague";
  if (lower.includes("london") || lower.includes("uk") || lower.includes("united kingdom")) return "Europe/London";
  if (lower.includes("berlin") || lower.includes("munich") || lower.includes("germany")) return "Europe/Berlin";
  if (lower.includes("paris") || lower.includes("france")) return "Europe/Paris";
  if (lower.includes("amsterdam") || lower.includes("netherlands")) return "Europe/Amsterdam";
  if (lower.includes("zurich") || lower.includes("switzerland")) return "Europe/Zurich";
  if (lower.includes("new york") || lower.includes("boston") || lower.includes("miami")) return "America/New_York";
  if (lower.includes("toronto") || lower.includes("montreal")) return "America/Toronto";
  if (lower.includes("san francisco") || lower.includes("los angeles") || lower.includes("seattle")) return "America/Los_Angeles";
  if (lower.includes("chicago") || lower.includes("austin")) return "America/Chicago";
  if (lower.includes("sydney") || lower.includes("melbourne") || lower.includes("australia")) return "Australia/Sydney";
  if (lower.includes("tokyo") || lower.includes("japan")) return "Asia/Tokyo";
  if (lower.includes("singapore")) return "Asia/Singapore";
  if (lower.includes("dubai") || lower.includes("uae")) return "Asia/Dubai";
  if (lower.includes("delhi") || lower.includes("mumbai") || lower.includes("bangalore") || lower.includes("india")) return "Asia/Kolkata";
  return "Asia/Kathmandu";
}

function getLocalTime(location?: string): string {
  const timeZone = resolveLocationTimeZone(location);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M22.2234 0H1.77187C0.792187 0 0 0.773438 0 1.72969V22.2656C0 23.2219 0.792187 24 1.77187 24H22.2234C23.2031 24 24 23.2219 24 22.2703V1.72969C24 0.773438 23.2031 0 22.2234 0ZM7.12031 20.4516H3.55781V8.99531H7.12031V20.4516ZM5.33906 7.43438C4.19531 7.43438 3.27188 6.51094 3.27188 5.37187C3.27188 4.23281 4.19531 3.30937 5.33906 3.30937C6.47813 3.30937 7.40156 4.23281 7.40156 5.37187C7.40156 6.50625 6.47813 7.43438 5.33906 7.43438ZM20.4516 20.4516H16.8937V14.8828C16.8937 13.5562 16.8703 11.8453 15.0422 11.8453C13.1906 11.8453 12.9094 13.2937 12.9094 14.7891V20.4516H9.35625V8.99531H12.7687V10.5609H12.8156C13.2891 9.66094 14.4516 8.70938 16.1813 8.70938C19.7859 8.70938 20.4516 11.0813 20.4516 14.1656V20.4516Z" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.94695 4.08415C7.59544 4.07211 8.243 4.13859 8.87551 4.28215C9.40806 4.39842 9.91367 4.61478 10.3655 4.91973C10.7828 5.22296 11.1129 5.63063 11.3228 6.10181C11.5641 6.6812 11.6805 7.30495 11.6644 7.93235C11.6918 8.62125 11.5158 9.30299 11.1585 9.89259C10.7825 10.4495 10.2629 10.8942 9.65465 11.1796C10.4801 11.4021 11.199 11.9119 11.6822 12.6171C12.1461 13.3644 12.3792 14.2319 12.3525 15.111C12.3677 15.8119 12.2228 16.5071 11.9287 17.1435C11.6569 17.6987 11.2588 18.1825 10.7664 18.5562C10.2595 18.9259 9.68905 19.1994 9.08341 19.3631C8.45535 19.5369 7.80651 19.6241 7.15486 19.6225H0V4.08415H6.94695ZM6.53412 10.3688C7.04364 10.3898 7.54521 10.2373 7.95677 9.93615C8.15388 9.76068 8.30721 9.54154 8.4045 9.29623C8.5018 9.05093 8.54037 8.78626 8.51712 8.52339C8.53031 8.21637 8.46918 7.91071 8.33892 7.63238C8.22842 7.41077 8.05661 7.22556 7.84391 7.09876C7.62848 6.95918 7.38643 6.8658 7.13308 6.82452C6.85818 6.77127 6.57845 6.74705 6.29849 6.75225H3.24132V10.3826H6.53412V10.3688ZM6.71232 16.9841C7.02046 16.9883 7.32796 16.955 7.62809 16.8851C7.90236 16.8245 8.16247 16.7119 8.39436 16.5534C8.62153 16.395 8.80506 16.1819 8.92798 15.9337C9.0705 15.6172 9.13598 15.2715 9.11905 14.9249C9.14995 14.609 9.10811 14.2902 8.99674 13.993C8.88537 13.6957 8.70742 13.4279 8.47653 13.2101C7.98717 12.8497 7.38745 12.6712 6.78063 12.7052H3.24132V16.9841H6.71232Z"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.9689 16.9266C17.2233 17.1624 17.523 17.344 17.8497 17.4604C18.1765 17.5768 18.5235 17.6256 18.8697 17.6038C19.4185 17.6176 19.9567 17.4507 20.4013 17.1286C20.7629 16.8934 21.0368 16.5454 21.1804 16.1385H23.7653C23.4899 17.2967 22.8173 18.3217 21.8645 19.0353C20.9504 19.642 19.8702 19.9493 18.7737 19.9145C17.9911 19.9247 17.2144 19.7776 16.4897 19.4818C15.8342 19.2085 15.2463 18.7952 14.7671 18.271C14.2897 17.7218 13.9229 17.0854 13.687 16.3969C13.4221 15.6274 13.2925 14.8178 13.3038 14.0041C13.299 13.2039 13.433 12.4091 13.6998 11.6547C14.0583 10.5936 14.7438 9.67321 15.6578 9.02579C16.5719 8.37836 17.6675 8.03714 18.7875 8.05108C19.6144 8.03379 20.4321 8.22731 21.1636 8.61341C21.8247 8.97595 22.3951 9.48369 22.8318 10.0984C23.2784 10.7435 23.5986 11.4675 23.7752 12.2319C23.969 13.0528 24.0381 13.8982 23.9802 14.7396H16.2808C16.2184 15.5302 16.4651 16.3142 16.9689 16.9266ZM20.3468 11.0172C20.1314 10.8017 19.8722 10.6348 19.5868 10.5279C19.3015 10.421 18.9965 10.3765 18.6925 10.3974C18.2892 10.382 17.8887 10.4714 17.5302 10.6568C17.246 10.8133 16.9951 11.0238 16.7917 11.2766C16.6114 11.5135 16.4771 11.7822 16.3957 12.0686C16.3223 12.3074 16.2765 12.5539 16.259 12.8032H21.0279C20.9864 12.1534 20.7497 11.5312 20.3488 11.0182L20.3468 11.0172Z"
      />
      <path d="M15.6443 5.12163H21.62V6.64923H15.6443V5.12163Z" />
    </svg>
  );
}

function DribbbleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24ZM14.6026 21.7874C13.7722 22.0076 12.8998 22.125 12 22.125C10.6383 22.125 9.3394 21.8562 8.15345 21.3688C9.27883 17.2148 12.3908 14.2396 15.9559 12.9146C16.5742 15.9112 16.1137 19.1247 14.6026 21.7874ZM17.2675 20.6486C18.2345 18.0151 18.4249 15.1142 17.8323 12.3789C19.263 12.09 20.7224 12.0635 22.1198 12.3271C22.0079 15.8529 20.0934 18.9238 17.2675 20.6486ZM21.9883 10.3319C20.4412 10.105 18.8481 10.1714 17.2925 10.5036C16.9911 9.65803 16.6106 8.84342 16.1573 8.06991C17.4359 7.33144 18.6018 6.39877 19.6 5.30979C20.8234 6.69853 21.6722 8.42527 21.9883 10.3319ZM18.1794 3.97872C17.2791 4.9644 16.2199 5.80263 15.0582 6.45596C14.274 5.45928 13.3668 4.56193 12.3553 3.79144L12.3309 3.77284L12.3055 3.75593C12.3054 3.75585 12.3032 3.75439 12.2986 3.75113C12.2932 3.74731 12.286 3.74216 12.2768 3.73546C12.2581 3.72189 12.235 3.70477 12.2072 3.68398C12.1757 3.66041 12.1441 3.63656 12.1102 3.61093L12.1032 3.60572C12.0758 3.58496 12.0467 3.56299 12.0148 3.53905C11.9459 3.48722 11.8703 3.43084 11.8008 3.38108C11.7523 3.3463 11.6825 3.29711 11.6113 3.25373L11.5661 3.22247C11.4734 3.15829 11.3341 3.0618 11.2077 2.98415C11.0895 2.90132 10.9298 2.80695 10.8252 2.74569C10.724 2.68641 10.615 2.62421 10.5473 2.58555L10.4953 2.55583C10.4828 2.54856 10.472 2.54252 10.4675 2.54002L10.4666 2.53953C10.4587 2.53512 10.45 2.53029 10.4421 2.52595L10.4315 2.52009C10.4163 2.51178 10.4012 2.50346 10.3855 2.4947C10.3675 2.48469 10.353 2.47644 10.3424 2.47026L10.335 2.46514L10.3092 2.44936C10.2157 2.39222 10.1183 2.34005 10.0654 2.31173L10.0459 2.30127L10.0233 2.28909L10.0001 2.27813C9.94988 2.25445 9.87379 2.21818 9.78807 2.17731L9.78605 2.17635C9.75914 2.16353 9.73113 2.15018 9.70285 2.13671C10.4409 1.9655 11.2099 1.875 12 1.875C14.3265 1.875 16.4697 2.65964 18.1794 3.97872ZM7.03624 3.17316C5.53447 4.0195 4.27039 5.238 3.36912 6.70354C4.44122 7.24727 5.59274 7.63145 6.77899 7.84264L6.78154 7.84309L6.78409 7.84358C8.25 8.1126 9.76122 8.1054 11.2407 7.83866C11.9194 7.71612 12.5861 7.53394 13.2328 7.29729C12.6249 6.57828 11.9421 5.92595 11.1951 5.35466C11.144 5.31919 11.0873 5.27708 11.0409 5.24239C11.0058 5.21614 10.9646 5.18501 10.9239 5.1543L10.9228 5.15349C10.8958 5.13314 10.8692 5.11303 10.8447 5.09468C10.7779 5.04443 10.7172 4.99924 10.6669 4.96324C10.6342 4.93983 10.6155 4.9272 10.6078 4.92199C10.6049 4.92006 10.6035 4.91915 10.6036 4.9191L10.5749 4.9029L10.5411 4.87999C10.4913 4.84624 10.4471 4.8156 10.4065 4.78751L10.4061 4.78725C10.3172 4.72573 10.2459 4.67641 10.1736 4.6335L10.1262 4.60534L10.0835 4.573C10.0848 4.57396 10.084 4.57348 10.0809 4.5714L10.0805 4.57112C10.073 4.5661 10.053 4.55286 10.0162 4.53C9.96675 4.49936 9.90615 4.46318 9.84139 4.42523C9.74952 4.37145 9.66585 4.32371 9.59967 4.28595L9.59183 4.28148C9.56421 4.2657 9.53982 4.25178 9.51942 4.24001L9.51739 4.23885L9.50138 4.23L9.4938 4.22584C9.47877 4.21759 9.4587 4.20653 9.43827 4.19516C9.41434 4.18185 9.38532 4.1655 9.35708 4.14896C9.34163 4.13993 9.31283 4.12298 9.28058 4.10205C9.24094 4.07843 9.19842 4.05559 9.14779 4.0284L9.14554 4.02716C9.08498 3.99851 9.0096 3.96259 8.92962 3.92441C8.77909 3.85264 8.61207 3.77303 8.49615 3.71912L8.48367 3.71331L8.43128 3.68712C8.2477 3.60202 8.02795 3.51869 7.78184 3.42538L7.78099 3.42506C7.7274 3.40475 7.67258 3.38396 7.61659 3.36258C7.4648 3.3081 7.30717 3.25849 7.14205 3.20652L7.14165 3.2064C7.10685 3.19545 7.07172 3.18439 7.03624 3.17316ZM2.51396 8.45228C3.74945 9.07575 5.07312 9.51569 6.43504 9.75844C8.13986 10.071 9.88658 10.0606 11.5865 9.75412C12.554 9.57944 13.4986 9.3012 14.4044 8.93044C14.8075 9.60063 15.1466 10.3068 15.4163 11.04C11.3493 12.5049 7.8001 15.8147 6.39642 20.4343C3.67094 18.6199 1.875 15.5197 1.875 12C1.875 10.7518 2.10087 9.55634 2.51396 8.45228Z"
      />
    </svg>
  );
}

export function Footer() {
  const { t } = useLocale();
  const { siteConfig } = usePortfolioData();
  const siteMeta = siteConfig.siteMeta;
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(getLocalTime(siteMeta.location));
    const id = window.setInterval(() => setTime(getLocalTime(siteMeta.location)), 30_000);
    return () => window.clearInterval(id);
  }, [siteMeta.location]);

  const designedBy = t.footer.designedBy.replace("{name}", siteMeta.name);

  return (
    <footer className="px-5 pb-10 md:px-10">
      <div className="mx-auto flex max-w-[89.5rem] flex-col-reverse gap-6 text-[15px] text-[var(--color-text-muted)] md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex flex-col-reverse gap-2 md:flex-row md:items-center md:gap-16">
          <span>{designedBy}</span>
          <span>
            {t.footer.prague}
            {time ? `, ${time}` : ""}
          </span>
          <div className="flex items-center gap-6">
            <LocaleLink
              href="/privacy"
              data-cursor="pointer"
              className="group relative inline-block self-start py-1 transition-colors hover:text-[var(--color-text)]"
            >
              {t.footer.privacy}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </LocaleLink>
            <Link
              href="/admin"
              data-cursor="pointer"
              className="group relative inline-block self-start py-1 transition-colors hover:text-[var(--color-text)]"
            >
              Admin
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { label: "LinkedIn", href: siteMeta.social.linkedin, icon: <LinkedInIcon /> },
            { label: "Behance", href: siteMeta.social.behance, icon: <BehanceIcon /> },
            { label: "Dribbble", href: siteMeta.social.dribbble, icon: <DribbbleIcon /> },
          ]
            .filter((social) => Boolean(social.href && social.href.trim()))
            .map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-[13px] transition-all duration-200 hover:border-[var(--color-text-muted)] hover:text-[var(--color-text)] active:scale-[0.96] active:bg-white/[0.06] active:text-[var(--color-text)]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-4 items-center justify-center"
                >
                  {social.icon}
                </span>
                {social.label}
              </a>
            ))}
        </div>
      </div>
    </footer>
  );
}
