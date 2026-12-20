/**
 * The hero's "living system": a small, honest map of the kind of pipelines
 * Danislav works on, rendered on a single 2D canvas. Packets flow from sources
 * through workers into sinks. The cursor acts as load: nodes lean toward it,
 * hovered nodes light up their edges, and clicks fire a burst of requests.
 */

export type GraphNode = {
  id: string;
  label: string;
  short: string;
  layer: number;
  y: number; // 0..1 within the layout box
  op: string; // what a "request" through this node looks like in the trace log
  kind: "source" | "worker" | "sink";
};

export type TraceEvent = {
  id: number;
  at: string;
  node: string;
  op: string;
  ms: number;
};

export const NODES: GraphNode[] = [
  { id: "shopify", label: "shopify.api", short: "shopify", layer: 0, y: 0.1, op: "GET orders", kind: "source" },
  { id: "walmart", label: "walmart.api", short: "walmart", layer: 0, y: 0.32, op: "GET items", kind: "source" },
  { id: "kiteworks", label: "kiteworks", short: "kiteworks", layer: 0, y: 0.6, op: "list files", kind: "source" },
  { id: "github", label: "github.schema", short: "schema", layer: 0, y: 0.86, op: "schema diff", kind: "source" },

  { id: "rails", label: "rails.api", short: "rails", layer: 1, y: 0.2, op: "POST /sync", kind: "worker" },
  { id: "filter", label: "filter.rules", short: "filter", layer: 1, y: 0.6, op: "apply rules", kind: "worker" },

  { id: "sidekiq", label: "sidekiq", short: "sidekiq", layer: 2, y: 0.12, op: "perform job", kind: "worker" },
  { id: "redis", label: "redis", short: "redis", layer: 2, y: 0.38, op: "LPUSH queue", kind: "worker" },

  { id: "etl", label: "etl / elt", short: "etl", layer: 3, y: 0.22, op: "transform batch", kind: "worker" },
  { id: "agent", label: "ai.agent · mcp", short: "agent", layer: 3, y: 0.8, op: "draft update", kind: "worker" },

  { id: "snowflake", label: "snowflake", short: "snowflake", layer: 4, y: 0.16, op: "MERGE rows", kind: "sink" },
  { id: "s3", label: "aws.s3", short: "s3", layer: 4, y: 0.52, op: "PUT object", kind: "sink" },
  { id: "gitbook", label: "gitbook", short: "gitbook", layer: 4, y: 0.74, op: "publish page", kind: "sink" },
  { id: "lucid", label: "lucid.erd", short: "erd", layer: 4, y: 0.93, op: "update ERD", kind: "sink" },
];

export const EDGES: [string, string][] = [
  ["shopify", "rails"],
  ["walmart", "rails"],
  ["rails", "sidekiq"],
  ["rails", "redis"],
  ["redis", "sidekiq"],
  ["sidekiq", "etl"],
  ["etl", "snowflake"],
  ["kiteworks", "filter"],
  ["filter", "s3"],
  ["github", "agent"],
  ["agent", "gitbook"],
  ["agent", "lucid"],
];

type Pt = { x: number; y: number };

type Packet = {
  edge: number;
  t: number;
  speed: number;
  warm: boolean;
  born: number;
};

type Palette = {
  bg: string;
  bg2: string;
  fg: string;
  muted: string;
  faint: string;
  line: string;
  accent: string;
  signal: string;
  mono: string;
};

export type GraphOptions = {
  canvas: HTMLCanvasElement;
  reducedMotion: boolean;
  onTrace?: (e: TraceEvent) => void;
  onThroughput?: (perSecond: number) => void;
};

const LAYERS = 5;

/** Module-level so ids stay unique when the graph is recreated (theme / motion changes). */
let traceId = 0;

export function createSystemGraph({ canvas, reducedMotion, onTrace, onThroughput }: GraphOptions) {
  const ctx = canvas.getContext("2d")!;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let compact = false;
  let palette = readPalette(canvas);

  const base = new Map<string, Pt>();
  const pos = new Map<string, Pt>();
  const pulse = new Map<string, number>();
  const counts = new Map<string, number>();
  const outgoing = new Map<string, number[]>();
  EDGES.forEach(([a], i) => outgoing.set(a, [...(outgoing.get(a) ?? []), i]));

  let packets: Packet[] = [];
  const pointer = { x: -9999, y: -9999, inside: false, px: 0, py: 0 };
  let hovered: string | null = null;
  let loadUntil = 0;
  let running = false;
  let raf = 0;
  let last = 0;
  let spawnClock = 0;
  let traceClock = 0;
  let delivered = 0;
  let throughputClock = 0;
  let rate = 0;

  function readPalette(el: HTMLElement): Palette {
    const cs = getComputedStyle(el);
    const v = (n: string, f: string) => cs.getPropertyValue(n).trim() || f;
    return {
      bg: v("--bg", "#0b0d12"),
      bg2: v("--bg-2", "#141821"),
      fg: v("--fg", "#f4f4f5"),
      muted: v("--muted", "#969ba8"),
      faint: v("--faint", "#5d6270"),
      line: v("--line", "#292d38"),
      accent: v("--accent", "#8b9dff"),
      signal: v("--signal", "#f2b872"),
      mono: v("--font-jetbrains", "ui-monospace, monospace"),
    };
  }

  function layout() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    compact = w < 680;
    // leave room for half of the widest pill on each side
    const padX = compact ? 46 : Math.max(84, w * 0.08);
    const padY = compact ? 26 : Math.max(48, h * 0.12);
    for (const n of NODES) {
      const x = padX + (n.layer / (LAYERS - 1)) * (w - padX * 2);
      const y = padY + n.y * (h - padY * 2);
      base.set(n.id, { x, y });
      pos.set(n.id, { x, y });
    }
  }

  function seed() {
    packets = [];
    const count = compact ? 10 : 18;
    for (let i = 0; i < count; i++) {
      packets.push({
        edge: Math.floor(Math.random() * EDGES.length),
        t: Math.random(),
        speed: 0.18 + Math.random() * 0.22,
        warm: Math.random() < 0.22,
        born: 0,
      });
    }
  }

  function bez(a: Pt, b: Pt, t: number): Pt {
    const dx = (b.x - a.x) * 0.55;
    const p1 = { x: a.x + dx, y: a.y };
    const p2 = { x: b.x - dx, y: b.y };
    const u = 1 - t;
    return {
      x: u * u * u * a.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * b.x,
      y: u * u * u * a.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * b.y,
    };
  }

  function edgeEnds(i: number): [Pt, Pt] {
    const [a, b] = EDGES[i];
    return [pos.get(a)!, pos.get(b)!];
  }

  function spawnFrom(nodeId: string, n = 1, warm = false) {
    const outs = outgoing.get(nodeId);
    if (!outs?.length) return;
    for (let i = 0; i < n; i++) {
      packets.push({
        edge: outs[Math.floor(Math.random() * outs.length)],
        t: -i * 0.06,
        speed: 0.32 + Math.random() * 0.25,
        warm,
        born: performance.now(),
      });
    }
  }

  function arrive(nodeId: string, p: Packet) {
    pulse.set(nodeId, 1);
    counts.set(nodeId, (counts.get(nodeId) ?? 0) + 1);
    const outs = outgoing.get(nodeId);
    if (outs?.length) {
      p.edge = outs[Math.floor(Math.random() * outs.length)];
      p.t = 0;
      return true;
    }
    delivered++;
    return false;
  }

  function emitTrace(nodeId: string, ms: number) {
    if (!onTrace) return;
    const node = NODES.find((n) => n.id === nodeId)!;
    const d = new Date();
    const at = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(
      d.getSeconds(),
    ).padStart(2, "0")}.${String(d.getMilliseconds()).padStart(3, "0")}`;
    onTrace({ id: ++traceId, at, node: node.label, op: node.op, ms: Math.round(ms) });
  }

  function update(dt: number, now: number) {
    const loading = now < loadUntil;

    // Nodes lean toward the cursor (magnetic), with a gentle depth parallax.
    const cx = pointer.inside ? pointer.x : w / 2;
    const cy = pointer.inside ? pointer.y : h / 2;
    let nearest: string | null = null;
    let nearestD = compact ? 46 : 64;
    for (const n of NODES) {
      const b = base.get(n.id)!;
      const p = pos.get(n.id)!;
      const dx = cx - b.x;
      const dy = cy - b.y;
      const dist = Math.hypot(dx, dy);
      const pull = pointer.inside ? Math.max(0, 1 - dist / 220) * 14 : 0;
      const depth = (n.layer - 2) * (pointer.inside ? 3 : 0);
      const jitter = loading ? (Math.random() - 0.5) * 2.2 : 0;
      const tx = b.x + (dist ? (dx / dist) * pull : 0) + ((pointer.px - 0.5) * depth) + jitter;
      const ty = b.y + (dist ? (dy / dist) * pull : 0) + ((pointer.py - 0.5) * depth) + jitter;
      p.x += (tx - p.x) * Math.min(1, dt * 7);
      p.y += (ty - p.y) * Math.min(1, dt * 7);
      if (pointer.inside && dist < nearestD) {
        nearestD = dist;
        nearest = n.id;
      }
      const pv = pulse.get(n.id) ?? 0;
      if (pv > 0) pulse.set(n.id, Math.max(0, pv - dt * 2.2));
    }
    if (nearest !== hovered) {
      hovered = nearest;
      canvas.style.cursor = hovered ? "pointer" : "crosshair";
    }

    // Sources keep the system busy; load tests and hovering raise the rate.
    spawnClock -= dt;
    const interval = loading ? 0.04 : compact ? 0.7 : 0.45;
    if (spawnClock <= 0) {
      spawnClock = interval;
      const sources = NODES.filter((n) => n.kind === "source");
      const src = sources[Math.floor(Math.random() * sources.length)];
      spawnFrom(src.id, 1, Math.random() < 0.25 || loading);
    }
    if (hovered && Math.random() < dt * 3) spawnFrom(hovered, 1, false);

    const maxPackets = loading ? 260 : compact ? 34 : 70;
    if (packets.length > maxPackets) packets.splice(0, packets.length - maxPackets);

    const speedMul = loading ? 2.1 : 1;
    const survivors: Packet[] = [];
    for (const p of packets) {
      p.t += p.speed * dt * speedMul;
      if (p.t >= 1) {
        const to = EDGES[p.edge][1];
        const ms = (1 / p.speed) * 1000 * (0.6 + Math.random() * 0.2);
        traceClock -= 1;
        if (traceClock <= 0) {
          emitTrace(to, ms);
          traceClock = loading ? 6 : 2;
        }
        if (arrive(to, p)) survivors.push(p);
      } else survivors.push(p);
    }
    packets = survivors;

    throughputClock += dt;
    if (throughputClock >= 1) {
      // smoothed packets-per-second delivered to sinks
      rate = rate * 0.65 + (delivered / throughputClock) * 0.35;
      onThroughput?.(Math.round(rate * 10) / 10);
      delivered = 0;
      throughputClock = 0;
    }
  }

  function roundRect(x: number, y: number, rw: number, rh: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + rw, y, x + rw, y + rh, r);
    ctx.arcTo(x + rw, y + rh, x, y + rh, r);
    ctx.arcTo(x, y + rh, x, y, r);
    ctx.arcTo(x, y, x + rw, y, r);
    ctx.closePath();
  }

  function draw(now: number) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const loading = now < loadUntil;

    // Edges
    EDGES.forEach(([a, b], i) => {
      const [pa, pb] = edgeEnds(i);
      const lit = hovered && (a === hovered || b === hovered);
      ctx.beginPath();
      const dx = (pb.x - pa.x) * 0.55;
      ctx.moveTo(pa.x, pa.y);
      ctx.bezierCurveTo(pa.x + dx, pa.y, pb.x - dx, pb.y, pb.x, pb.y);
      ctx.strokeStyle = lit ? palette.accent : palette.line;
      ctx.globalAlpha = lit ? 0.9 : loading ? 0.9 : 0.75;
      ctx.lineWidth = lit ? 1.4 : 1;
      ctx.setLineDash(i % 3 === 2 && !lit ? [3, 5] : []);
      ctx.stroke();
      ctx.setLineDash([]);
      void i;
    });
    ctx.globalAlpha = 1;

    // Packets with short trails
    for (const p of packets) {
      if (p.t < 0) continue;
      const [pa, pb] = edgeEnds(p.edge);
      const head = bez(pa, pb, p.t);
      const tail = bez(pa, pb, Math.max(0, p.t - 0.08));
      const color = p.warm ? palette.signal : palette.accent;
      const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(1, color);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tail.x, tail.y);
      ctx.lineTo(head.x, head.y);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nodes
    const fontSize = compact ? 9.5 : 11;
    ctx.font = `500 ${fontSize}px ${palette.mono}`;
    ctx.textBaseline = "middle";
    for (const n of NODES) {
      const p = pos.get(n.id)!;
      const label = compact ? n.short : n.label;
      const tw = ctx.measureText(label).width;
      const padX = compact ? 6 : 9;
      const nh = compact ? 18 : 24;
      const nw = tw + padX * 2 + 10;
      const x = p.x - nw / 2;
      const y = p.y - nh / 2;
      const isHover = hovered === n.id;
      const pv = pulse.get(n.id) ?? 0;

      if (pv > 0) {
        ctx.globalAlpha = pv * 0.5;
        ctx.strokeStyle = n.kind === "sink" ? palette.signal : palette.accent;
        ctx.lineWidth = 1;
        roundRect(x - 4 * (1 - pv) - 2, y - 4 * (1 - pv) - 2, nw + 8 * (1 - pv) + 4, nh + 8 * (1 - pv) + 4, 9);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      roundRect(x, y, nw, nh, compact ? 5 : 7);
      ctx.fillStyle = palette.bg2;
      ctx.fill();
      ctx.strokeStyle = isHover ? palette.accent : palette.line;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle =
        n.kind === "source" ? palette.muted : n.kind === "sink" ? palette.signal : palette.accent;
      ctx.beginPath();
      ctx.arc(x + padX + 1.5, p.y, 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isHover ? palette.fg : palette.muted;
      ctx.fillText(label, x + padX + 8, p.y + 0.5);

      if (isHover) {
        const count = counts.get(n.id) ?? 0;
        const info = `${n.kind} · ${count} handled`;
        ctx.font = `400 ${fontSize - 1}px ${palette.mono}`;
        ctx.fillStyle = palette.faint;
        const iw = ctx.measureText(info).width;
        const ix = Math.min(Math.max(8, p.x - iw / 2), w - iw - 8);
        ctx.fillText(info, ix, y + nh + 12);
        ctx.font = `500 ${fontSize}px ${palette.mono}`;
      }
    }
  }

  function frame(now: number) {
    if (!running) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    update(dt, now);
    draw(now);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || reducedMotion) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  function renderStatic() {
    // One composed still frame for reduced motion.
    update(0.016, performance.now());
    draw(performance.now());
  }

  // --- input -------------------------------------------------------------
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.px = pointer.x / r.width;
    pointer.py = pointer.y / r.height;
    pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height;
    if (reducedMotion) renderStatic();
  };
  const onLeave = () => {
    pointer.inside = false;
    if (reducedMotion) renderStatic();
  };
  const onDown = (e: PointerEvent) => {
    onMove(e);
    // fire a burst from the nearest node, or the nearest source
    let best = NODES[0];
    let bestD = Infinity;
    for (const n of NODES) {
      if (!outgoing.get(n.id)?.length) continue;
      const p = pos.get(n.id)!;
      const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
      if (d < bestD) {
        bestD = d;
        best = n;
      }
    }
    pulse.set(best.id, 1);
    spawnFrom(best.id, 6, true);
    if (reducedMotion) {
      // no animation: still answer the click with a trace line
      emitTrace(best.id, 0);
      renderStatic();
    }
  };

  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("pointerdown", onDown);

  const ro = new ResizeObserver(() => {
    layout();
    if (!running) renderStatic();
  });
  ro.observe(canvas);

  layout();
  seed();
  renderStatic();

  return {
    start,
    stop,
    refreshPalette() {
      palette = readPalette(canvas);
      if (!running) renderStatic();
    },
    loadTest(durationMs = 4200) {
      loadUntil = performance.now() + durationMs;
      for (const n of NODES.filter((x) => x.kind === "source")) spawnFrom(n.id, 8, true);
    },
    destroy() {
      stop();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    },
  };
}
