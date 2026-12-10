import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { MediaImage } from "./MediaImage";

const FALLBACK_LOADER_THUMBNAILS = [
  "/images/eqvista/eqvista_thumbnail.jpg",
  "/images/veevoy/veevoy_thumbnail.png",
  "/images/mapwhizz/mapwhizz-thumbnail.png",
  "/images/sportelo/sportelo_thumbnail.png",
];

function LoaderOverlay({ onFinished }: { onFinished: () => void }) {
  const { siteConfig } = usePortfolioData();
  const thumbnails =
    siteConfig.featuredSlides.length > 0
      ? siteConfig.featuredSlides.slice(0, 4)
      : siteConfig.heroPortrait.trim()
        ? [siteConfig.heroPortrait]
        : FALLBACK_LOADER_THUMBNAILS;
  const [stage, setStage] = useState<"loading" | "exiting" | "done">("loading");
  const [percent, setPercent] = useState(0);
  const [thumbIdx, setThumbIdx] = useState(0);

  useEffect(() => {
    if (stage === "done") {
      document.body.style.overflow = "";
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "loading") return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 2400);
      setPercent(Math.round(100 * progress));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setStage("exiting"), 220);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stage]);

  useEffect(() => {
    if (stage !== "loading") return;
    const id = window.setInterval(() => {
      setThumbIdx((prev) => (prev + 1) % thumbnails.length);
    }, 550);
    return () => window.clearInterval(id);
  }, [stage, thumbnails.length]);

  useEffect(() => {
    if (stage !== "exiting") return;
    const id = window.setTimeout(() => {
      setStage("done");
      try {
        window.sessionStorage.setItem("site-loader-seen", "1");
      } catch {
        // ignore
      }
      document.documentElement.setAttribute("data-loader-seen", "1");
      onFinished();
    }, 1070);
    return () => window.clearTimeout(id);
  }, [stage, onFinished]);

  if (stage === "done") return null;

  return (
    <div
      aria-hidden="true"
      data-site-loader=""
      className="fixed inset-0 z-[9000]"
      style={{
        backgroundColor: stage === "loading" ? "var(--color-bg)" : "transparent",
      }}
    >
      <div className="absolute inset-0 flex">
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 0 }}
            animate={stage === "exiting" ? { y: "100%" } : { y: 0 }}
            transition={{
              duration: 0.75,
              delay: stage === "exiting" ? (3 - i) * 0.08 : 0,
              ease: [0.7, 0, 0.3, 1],
            }}
            className="h-full flex-1 bg-white"
          />
        ))}
      </div>

      <motion.div
        animate={{ opacity: stage !== "exiting" ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="relative aspect-[462/241] w-[clamp(20rem,32vw,28.875rem)] overflow-hidden">
          {thumbnails.map((src, i) => (
            <motion.div
              key={`${src}-${i}`}
              initial={false}
              animate={{ opacity: i === thumbIdx ? 1 : 0 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <MediaImage
                src={src}
                alt=""
                fill
                sizes="(max-width: 480px) 320px, 462px"
                loading="eager"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        animate={{ opacity: stage !== "exiting" ? 1 : 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="pointer-events-none absolute bottom-10 right-10 font-serif font-light leading-none tracking-[-0.02em] tabular-nums text-black md:bottom-[2.75rem] md:right-[2.75rem] text-[clamp(28px,3vw,44px)]"
      >
        {percent}%
      </motion.div>
    </div>
  );
}

export function LoadingScreen({ children }: { children: ReactNode }) {
  const [seen, setSeen] = useState(false);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = document.documentElement.hasAttribute("data-loader-seen");
    try {
      if (window.sessionStorage.getItem("site-loader-seen") === "1") {
        alreadySeen = true;
      }
    } catch {
      // ignore
    }
    if (prefersReduced || alreadySeen) {
      document.documentElement.setAttribute("data-loader-seen", "1");
      setSeen(true);
    }
  }, []);

  return (
    <>
      {children}
      {!seen && <LoaderOverlay onFinished={() => setSeen(true)} />}
    </>
  );
}
