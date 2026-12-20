"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type PaletteCtx = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

type ToastCtx = {
  notify: (message: string) => void;
};

const PaletteContext = createContext<PaletteCtx | null>(null);
const ToastContext = createContext<ToastCtx | null>(null);

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error("usePalette must be used inside <Providers>");
  return ctx;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <Providers>");
  return ctx;
}

export function Providers({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const palette = useMemo(() => ({ open, setOpen, toggle }), [open, toggle]);

  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const notify = useCallback((message: string) => {
    clearTimeout(timer.current);
    setToast({ id: Date.now(), message });
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  const toastValue = useMemo(() => ({ notify }), [notify]);

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>
      <PaletteContext.Provider value={palette}>
        <ToastContext.Provider value={toastValue}>
          {children}
          <div
            aria-live="polite"
            role="status"
            className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4"
          >
            <AnimatePresence>
              {toast && (
                <motion.div
                  key={toast.id}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="flex items-center gap-3 rounded-full border border-line bg-bg-2/95 px-4 py-2.5 font-mono text-xs text-fg shadow-2xl shadow-black/30 backdrop-blur"
                >
                  <span className="live-dot" aria-hidden />
                  {toast.message}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ToastContext.Provider>
      </PaletteContext.Provider>
    </MotionConfig>
  );
}
