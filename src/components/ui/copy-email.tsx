"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { copyText } from "@/lib/clipboard";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  async function onCopy() {
    const ok = await copyText(email);
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  }

  return (
    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
      <a
        href={`mailto:${email}`}
        className="display link-draw break-all text-[clamp(1.6rem,4.6vw,3.6rem)] tracking-[-0.035em] text-fg"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={onCopy}
        className="relative inline-flex h-11 min-w-[8.5rem] items-center justify-center overflow-hidden rounded-full border border-line px-5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-fg"
        aria-label={`Copy email address ${email}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className={`flex items-center gap-2 ${state === "copied" ? "text-accent" : ""}`}
          >
            {state === "idle" && (
              <>
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
                  <rect x="5" y="5" width="9" height="9" rx="2" fill="none" stroke="currentColor" />
                  <path d="M3 11V3a1 1 0 0 1 1-1h7" fill="none" stroke="currentColor" />
                </svg>
                copy email
              </>
            )}
            {state === "copied" && <>✓ copied</>}
            {state === "failed" && <>press ctrl+c</>}
          </motion.span>
        </AnimatePresence>
        <span role="status" className="sr-only">
          {state === "copied" ? "Email address copied to clipboard" : state === "failed" ? "Copy failed" : ""}
        </span>
      </button>
    </div>
  );
}
