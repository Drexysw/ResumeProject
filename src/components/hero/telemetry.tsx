"use client";

import { useEffect, useState } from "react";
import type { TraceEvent } from "./system-graph";

/**
 * A tiny pub/sub between the canvas and the readouts under it, so a trace event
 * re-renders a few spans instead of the whole hero.
 */
export function createTelemetry() {
  const traces = new Set<(e: TraceEvent) => void>();
  const rates = new Set<(n: number) => void>();
  return {
    emitTrace: (e: TraceEvent) => traces.forEach((fn) => fn(e)),
    emitThroughput: (n: number) => rates.forEach((fn) => fn(n)),
    onTrace(fn: (e: TraceEvent) => void) {
      traces.add(fn);
      return () => void traces.delete(fn);
    },
    onThroughput(fn: (n: number) => void) {
      rates.add(fn);
      return () => void rates.delete(fn);
    },
  };
}

export type Telemetry = ReturnType<typeof createTelemetry>;

export function TraceLog({
  telemetry,
  reduced,
  onPlay,
}: {
  telemetry: Telemetry;
  reduced: boolean;
  onPlay: () => void;
}) {
  const [trace, setTrace] = useState<TraceEvent[]>([]);
  useEffect(() => telemetry.onTrace((e) => setTrace((t) => [e, ...t].slice(0, 3))), [telemetry]);

  return (
    <>
      {reduced && trace.length === 0 && (
        <p className="font-mono text-[0.7rem] leading-[1.2rem] text-faint sm:text-xs">
          Motion is reduced on this device, so the system is shown as a still frame.{" "}
          <button type="button" onClick={onPlay} className="link-draw text-accent">
            Play it anyway
          </button>
        </p>
      )}
      <ol
        aria-hidden
        className="h-[3.6rem] overflow-hidden font-mono text-[0.7rem] leading-[1.2rem] text-faint sm:text-xs sm:leading-[1.2rem]"
      >
        {trace.map((e, i) => (
          <li key={e.id} className="truncate" style={{ opacity: 1 - i * 0.32 }}>
            <span className="text-faint">{e.at}</span>{" "}
            <span className="text-muted">{e.node.padEnd(15, "\u00a0")}</span>{" "}
            <span className="text-fg/80">{e.op}</span> <span className="text-signal">{e.ms}ms</span>
          </li>
        ))}
      </ol>
    </>
  );
}

export function Throughput({ telemetry }: { telemetry: Telemetry }) {
  const [rate, setRate] = useState(0);
  useEffect(() => telemetry.onThroughput(setRate), [telemetry]);
  return (
    <div aria-hidden>
      <div className="label text-[0.62rem]">throughput</div>
      <div className="mt-1 text-sm text-fg tabular-nums">
        {rate.toFixed(1).padStart(4, "0")} <span className="text-faint">pkt/s</span>
      </div>
    </div>
  );
}
