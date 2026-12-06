import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";
import { motion } from "motion/react";

interface RouterContextValue {
  pathname: string;
  navigate: (href: string, options?: { replace?: boolean; noTransition?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePathname(raw: string): string {
  if (!raw) return "/";
  const pathOnly = raw.split("#")[0].split("?")[0] || "/";
  if (pathOnly.length > 1 && pathOnly.endsWith("/")) {
    return pathOnly.slice(0, -1);
  }
  return pathOnly;
}

function isInternalHref(href: string): boolean {
  if (
    !href ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return false;
  }
  return true;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const [phase, setPhase] = useState<"idle" | "cover" | "uncover">("idle");
  const coverTimerRef = useRef<number | null>(null);
  const uncoverTimerRef = useRef<number | null>(null);
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const clearTimers = useCallback(() => {
    if (coverTimerRef.current !== null) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    if (uncoverTimerRef.current !== null) {
      window.clearTimeout(uncoverTimerRef.current);
      uncoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const commitNavigation = useCallback((href: string, replace = false) => {
    const target = normalizePathname(href);
    if (replace) {
      window.history.replaceState({}, "", href);
    } else {
      window.history.pushState({}, "", href);
    }
    setPathname(target);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const navigate = useCallback(
    (
      href: string,
      options?: { replace?: boolean; noTransition?: boolean }
    ) => {
      if (!isInternalHref(href)) {
        window.location.href = href;
        return;
      }

      const [nextPath] = href.split("#");
      const normalizedNext = normalizePathname(nextPath);
      if (normalizedNext === pathnameRef.current) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (options?.noTransition || reduced) {
        commitNavigation(href, options?.replace);
        return;
      }

      clearTimers();
      setPhase("cover");

      coverTimerRef.current = window.setTimeout(() => {
        commitNavigation(href, options?.replace);
        setPhase("uncover");
        uncoverTimerRef.current = window.setTimeout(() => {
          setPhase("idle");
        }, 560);
      }, 550);
    },
    [clearTimers, commitNavigation]
  );

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
      {phase !== "idle" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[8000] flex"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "-100%" }}
              animate={{ y: phase === "cover" ? "0%" : "100%" }}
              transition={{
                duration: 0.4,
                delay: phase === "cover" ? (3 - i) * 0.05 : i * 0.05,
                ease: [0.7, 0, 0.3, 1],
              }}
              className="h-full flex-1 bg-white"
            />
          ))}
        </div>
      )}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used inside <RouterProvider>");
  return ctx;
}

export function usePathname(): string {
  return useRouter().pathname;
}

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  replace?: boolean;
  "data-no-transition"?: string;
}

export function Link({ href, replace, onClick, target, download, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      !isInternalHref(href) ||
      (target && target !== "_self") ||
      download !== undefined ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    const noTransition = rest["data-no-transition"] === "true";
    navigate(href, { replace, noTransition });
  };

  return (
    <a
      href={href}
      target={target}
      download={download}
      onClick={handleClick}
      {...rest}
    />
  );
}
