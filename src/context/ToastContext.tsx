import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "../utils/cn";

export type ToastVariant = "success" | "error" | "info";

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let toastSeq = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, variant: ToastVariant = "info") => {
      const id = ++toastSeq;
      setToasts((prev) => [...prev, { id, message, variant }]);
      window.setTimeout(() => {
        dismiss(id);
      }, 4500);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-6 right-5 z-[9500] flex max-w-[calc(100vw-2.5rem)] flex-col gap-2.5 md:right-10 md:max-w-sm"
      >
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 0.8, 0.36, 1] }}
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-xl px-4 py-3",
                "border bg-[var(--color-bg)]/95 backdrop-blur-sm",
                "shadow-[0_8px_30px_rgba(0,0,0,0.45)]",
                item.variant === "success" && "border-[#AEA8FE]/50",
                item.variant === "error" && "border-[#E5484D]/60",
                item.variant === "info" && "border-[var(--color-border)]"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "mt-[6px] inline-block h-[6px] w-[6px] flex-none rounded-full",
                  item.variant === "success" && "bg-[#AEA8FE]",
                  item.variant === "error" && "bg-[#E5484D]",
                  item.variant === "info" && "bg-[var(--color-text-muted)]"
                )}
              />
              <p className="flex-1 text-[15px] leading-[1.45] text-[var(--color-text)]">
                {item.message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
                data-cursor="pointer"
                className="-mr-1 -mt-1 rounded-full p-1 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                <span aria-hidden="true">×</span>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}
