import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const springConfig = { stiffness: 700, damping: 50, mass: 0.5 };

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "pointer" | "link">("default");
  const [pressed, setPressed] = useState(false);
  const [hidden, setHidden] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHidden(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);
    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      const attr = cursorEl?.getAttribute("data-cursor");
      if (attr === "link" || attr === "pointer") {
        setMode(attr);
      } else {
        setMode("default");
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointerover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.documentElement.classList.add("custom-cursor-active");

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size = mode === "link" ? 96 : mode === "pointer" ? 14 : 28;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{ x: springX, y: springY }}
      animate={{
        width: size,
        height: size,
        opacity: hidden ? 0 : mode === "default" ? 0.25 : 1,
        scale: pressed ? 0.92 : 1,
      }}
      transition={{
        width: { type: "spring", stiffness: 320, damping: 28 },
        height: { type: "spring", stiffness: 320, damping: 28 },
        opacity: { duration: 0.15 },
        scale: { type: "spring", stiffness: 500, damping: 28 },
      }}
    >
      <motion.div
        className="flex h-full w-full items-center justify-center rounded-full border-[1.5px] border-white"
        animate={{
          backgroundColor:
            mode !== "default" ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.18 }}
      >
        <motion.svg
          viewBox="0 0 24 24"
          className="h-1/2 w-1/2 fill-none stroke-black"
          initial={false}
          animate={{
            opacity: mode === "link" ? 1 : 0,
            scale: mode === "link" ? 1 : 0.6,
          }}
          transition={{ duration: 0.18 }}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 17L17 7M17 7H8M17 7V16" />
        </motion.svg>
      </motion.div>
    </motion.div>
  );
}
