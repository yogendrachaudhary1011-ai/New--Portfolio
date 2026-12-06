import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function SceneBackground() {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) =>
    size ? Math.max(-(size.h * 0.4), -(0.05 * value)) : 0
  );

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = Math.max(
        window.innerHeight,
        window.screen?.height ?? 0,
        window.screen?.availHeight ?? 0
      );
      setSize((prev) => (prev && prev.w === w ? prev : { w, h }));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!size) return null;

  const height = Math.round(1.4 * size.h);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <motion.div
        style={{ y, width: `${size.w}px`, height: `${height}px` }}
        className="absolute inset-x-0 top-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 45% at 78% 18%, rgba(92, 0, 184, 0.14) 0%, rgba(174, 168, 254, 0.05) 38%, rgba(18, 20, 23, 0) 75%), radial-gradient(50% 40% at 18% 72%, rgba(92, 0, 184, 0.10) 0%, rgba(235, 225, 176, 0.03) 42%, rgba(18, 20, 23, 0) 75%)",
          }}
        />
      </motion.div>
    </div>
  );
}
