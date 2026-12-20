"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { useEffect, useRef, useState } from "react";
import { LOAD_TEST_EVENT } from "@/lib/theme";
import { profile } from "@/content/profile";
import { usePalette, useToast } from "@/components/providers";
import { useModKey } from "@/lib/use-platform";
import { SystemCanvas } from "./system-canvas";
import { Throughput, TraceLog, createTelemetry } from "./telemetry";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { hero, name, role } = profile;
  const { setOpen } = usePalette();
  const { notify } = useToast();
  const mod = useModKey();
  const section = useRef<HTMLElement>(null);
  const [telemetry] = useState(createTelemetry);
  const systemReduced = usePrefersReducedMotion();
  const [playAnyway, setPlayAnyway] = useState(false);
  const reduced = systemReduced && !playAnyway;
  const [loadTestKey, setLoadTestKey] = useState(0);

  // The load test is an explicit request for motion, so it also opts in.
  useEffect(() => {
    const onLoad = () => {
      setPlayAnyway(true);
      setLoadTestKey((k) => k + 1);
    };
    window.addEventListener(LOAD_TEST_EVENT, onLoad);
    return () => window.removeEventListener(LOAD_TEST_EVENT, onLoad);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const words = hero.headline.split(" ");

  return (
    <section
      ref={section}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28"
    >
      <div className="paper pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20%] top-[10%] -z-10 h-[70vh] w-[70vw] opacity-[0.14]"
        style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
      />

      {/* Living system: right half on desktop, a band under the copy on mobile */}
      {/* Scroll-linked fade only applies on desktop, where the graph sits beside the copy. */}
      <motion.div
        style={{ opacity: canvasOpacity, y: canvasY }}
        className="order-2 mt-6 h-[300px] w-full max-lg:transform-none! max-lg:opacity-100! sm:h-[360px] lg:absolute lg:bottom-28 lg:right-0 lg:top-28 lg:mt-0 lg:h-auto lg:w-[52%]"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          className="h-full w-full"
        >
          <SystemCanvas
            reducedMotion={reduced}
            loadTestKey={loadTestKey}
            onTrace={telemetry.emitTrace}
            onThroughput={telemetry.emitThroughput}
            onLoadTestDone={() => notify("Load test passed · every queue drained")}
          />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative order-1 mx-auto w-full max-w-[1400px] px-5 sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <span className="display text-2xl tracking-[-0.03em] sm:text-3xl">{name}</span>
          <span className="h-px w-8 bg-line" aria-hidden />
          <span className="label">{role}</span>
          <span className="label hidden text-faint sm:inline">· Sofia, BG</span>
        </motion.div>

        <h1
          id="hero-title"
          className="display mt-8 max-w-[13ch] text-[clamp(3rem,10.5vw,4.6rem)] sm:mt-10 sm:text-[clamp(4rem,8.2vw,8.4rem)] lg:max-w-[11ch]"
        >
          <span className="sr-only">
            {name}, {role}.{" "}
          </span>
          {words.map((word, i) => {
            const clean = word.replace(/[^\w]/g, "");
            const accent = clean.toLowerCase() === hero.highlight;
            return (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className={`inline-block ${accent ? "text-accent" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.15 + i * 0.06 }}
                >
                  {word}
                  {i < words.length - 1 ? "\u00a0" : ""}
                </motion.span>
              </span>
            );
          })}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
          className="mt-8 max-w-[34rem] lg:max-w-[30rem]"
        >
          <p className="text-[1.05rem] leading-relaxed text-muted sm:text-lg">{hero.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore My Work
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </Link>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-fg/40"
            >
              Get in Touch
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Open the command palette (${mod} + K)`}
            className="mt-6 hidden items-center gap-2 font-mono text-xs text-faint transition-colors hover:text-muted sm:inline-flex"
          >
            or press <span className="kbd">{mod}</span>
            <span className="kbd">K</span> to drive the site from the keyboard
          </button>
        </motion.div>
      </motion.div>

      {/* Trace bar */}
      <div className="relative order-3 mx-auto mt-auto w-full max-w-[1400px] px-5 pb-6 pt-6 sm:px-8 lg:pt-0">
        <div className="flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-center gap-2">
              <span className="live-dot" />
              <span className="label">
                simulated trace · <span className="hidden sm:inline">hover a node, </span>click the graph
              </span>
            </div>
            <TraceLog telemetry={telemetry} reduced={reduced} onPlay={() => setPlayAnyway(true)} />
          </div>
          <div className="flex items-end justify-between gap-8 font-mono text-[0.7rem] text-faint sm:justify-end">
            <Throughput telemetry={telemetry} />
            <Link href="/#about" aria-label="Scroll to About" className="group flex items-center gap-2 text-muted hover:text-fg">
              <span className="label">scroll</span>
              <span className="relative block h-8 w-px overflow-hidden bg-line">
                <motion.span
                  className="absolute inset-x-0 top-0 h-3 bg-fg"
                  animate={{ y: [-12, 32] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
