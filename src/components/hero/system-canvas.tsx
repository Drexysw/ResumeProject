"use client";

import { useEffect, useRef } from "react";
import { THEME_EVENT } from "@/lib/theme";
import { createSystemGraph, type TraceEvent } from "./system-graph";

type Graph = ReturnType<typeof createSystemGraph>;

type Props = {
  className?: string;
  reducedMotion: boolean;
  /** Increment to run a load test. */
  loadTestKey?: number;
  onTrace?: (e: TraceEvent) => void;
  onThroughput?: (n: number) => void;
  onLoadTestDone?: () => void;
};

export function SystemCanvas({
  className = "",
  reducedMotion,
  loadTestKey = 0,
  onTrace,
  onThroughput,
  onLoadTestDone,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const graphRef = useRef<Graph | null>(null);
  const cb = useRef({ onTrace, onThroughput, onLoadTestDone });
  useEffect(() => {
    cb.current = { onTrace, onThroughput, onLoadTestDone };
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const graph = createSystemGraph({
      canvas,
      reducedMotion,
      onTrace: (e) => cb.current.onTrace?.(e),
      onThroughput: (n) => cb.current.onThroughput?.(n),
    });
    graphRef.current = graph;

    // Only animate while on screen and while the tab is visible.
    // The first frame is drawn immediately; animation starts once the page is idle,
    // so it never competes with hydration on slow devices.
    let ready = false;
    let visible = true;
    const sync = () => (ready && visible && !document.hidden ? graph.start() : graph.stop());
    const ric = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 1200));
    const cancelRic = window.cancelIdleCallback ?? window.clearTimeout;
    const idle = ric(
      () => {
        ready = true;
        sync();
      },
      { timeout: 2500 },
    );
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    const onTheme = () => requestAnimationFrame(() => graph.refreshPalette());
    window.addEventListener(THEME_EVENT, onTheme);
    document.fonts?.ready.then(() => graph.refreshPalette());

    return () => {
      cancelRic(idle);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener(THEME_EVENT, onTheme);
      graph.destroy();
      graphRef.current = null;
    };
  }, [reducedMotion]);

  // Declared after the graph effect so a fresh graph exists when both change together.
  useEffect(() => {
    if (!loadTestKey) return;
    graphRef.current?.loadTest(4200);
    const done = setTimeout(() => cb.current.onLoadTestDone?.(), 4300);
    return () => clearTimeout(done);
  }, [loadTestKey]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`block h-full w-full touch-pan-y ${className}`}
      style={{ cursor: "crosshair" }}
    />
  );
}
