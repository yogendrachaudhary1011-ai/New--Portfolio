import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { MediaImage } from "./MediaImage";

export function Showreel({
  frames,
  alt,
  interval = 1000,
  playWhileHovered = false,
  className,
  imageClassName,
  sizes,
}: {
  frames: string[];
  alt: string;
  interval?: number;
  playWhileHovered?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}) {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const active = !reduced && frames.length > 1 && (!playWhileHovered || hovered);

  useEffect(() => {
    if (!active) return;
    let timer: number | null = null;
    const start = () => {
      if (timer === null) {
        timer = window.setInterval(
          () => setIndex((prev) => (prev + 1) % frames.length),
          interval
        );
      }
    };
    const stop = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active, frames.length, interval]);

  const currentIndex = reduced || frames.length === 0 ? 0 : index % frames.length;

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={playWhileHovered ? () => setHovered(true) : undefined}
      onMouseLeave={
        playWhileHovered
          ? () => {
              setHovered(false);
              setIndex(0);
            }
          : undefined
      }
    >
      {frames.map((frame, i) => (
        <MediaImage
          key={`${frame}-${i}`}
          src={frame}
          alt={i === 0 ? alt : ""}
          aria-hidden={i !== 0}
          fill
          sizes={sizes}
          priority={i === 0}
          className={cn(
            "object-cover transition-opacity duration-700 ease-in-out",
            i === currentIndex ? "opacity-100" : "opacity-0",
            imageClassName
          )}
        />
      ))}
    </div>
  );
}
