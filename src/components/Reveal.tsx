import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "initial" | "animate" | "transition"> {
  children: ReactNode;
  delay?: number;
  eager?: boolean;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  eager = false,
  className,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (eager || visible) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            return;
          }
        }
      },
      { rootMargin: "0px 0px -1px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, visible]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={eager ? false : { opacity: 0, y: 24 }}
      animate={eager || visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
