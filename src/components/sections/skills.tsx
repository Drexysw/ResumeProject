"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { navItems } from "@/content/profile";
import { skillContext, skillGroups } from "@/content/skills";
import { SectionHeading } from "@/components/ui/section-heading";

const stage = navItems.find((n) => n.id === "skills")!.stage;

const sourceOf = (usage: string) => usage.split(" — ")[0];

/** Skills that share at least one place of use with the given skill. */
function relatedTo(skill: string) {
  const mine = new Set((skillContext[skill] ?? []).map(sourceOf));
  const out = new Set<string>();
  if (!mine.size) return out;
  for (const [other, usages] of Object.entries(skillContext)) {
    if (other !== skill && usages.some((u) => mine.has(sourceOf(u)))) out.add(other);
  }
  return out;
}

export function Skills() {
  const [pinned, setPinned] = useState("Ruby on Rails");
  const [preview, setPreview] = useState<string | null>(null);
  const current = preview ?? pinned;
  const related = useMemo(() => relatedTo(current), [current]);
  const pinnedRelated = useMemo(() => relatedTo(pinned), [pinned]);

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 sm:py-36">
        <SectionHeading
          id="skills"
          stage={stage}
          title={
            <>
              The <span className="text-outline">toolchain</span>
            </>
          }
          aside={
            <p className="leading-relaxed">
              No percentages, no progress bars. Pick a tool to see where I&apos;ve actually used it, and
              which other tools showed up in the same place.
            </p>
          }
        />

        <div className="grid gap-10 grid-cols-1 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7" onPointerLeave={() => setPreview(null)}>
            {skillGroups.map((g, gi) => (
              <div key={g.id} className="border-t border-line py-7">
                <div className="grid gap-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8">
                  <div>
                    <p className="font-mono text-xs text-faint">{String(gi + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-medium tracking-tight">{g.title}</h3>
                    <p className="mt-1 text-sm text-muted">{g.description}</p>
                  </div>
                  <ul className="flex flex-wrap content-start gap-2" aria-label={g.title}>
                    {g.skills.map((s) => {
                      const isCurrent = s === current;
                      const isRelated = related.has(s);
                      return (
                        <li key={s}>
                          <button
                            type="button"
                            aria-pressed={s === pinned}
                            onClick={() => setPinned(s)}
                            onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(s)}
                            onFocus={() => setPreview(s)}
                            onBlur={() => setPreview(null)}
                            className={`relative min-h-10 rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                              isCurrent
                                ? "border-accent bg-accent text-accent-ink"
                                : isRelated
                                  ? "border-accent/60 text-fg"
                                  : "border-line text-muted hover:border-fg/30 hover:text-fg"
                            }`}
                          >
                            {isRelated && !isCurrent && (
                              <span
                                aria-hidden
                                className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-signal"
                              />
                            )}
                            {s}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                {/* On small screens the inspector opens inline, under the group you tapped. */}
                {g.skills.includes(pinned) && (
                  <div className="mt-6 lg:hidden">
                    <Inspector skill={pinned} related={pinnedRelated} onPick={setPinned} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="lg:sticky lg:top-28">
              <Inspector skill={current} related={related} onPick={setPinned} live />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Inspector({
  skill,
  related,
  onPick,
  live = false,
}: {
  skill: string;
  related: Set<string>;
  onPick: (s: string) => void;
  live?: boolean;
}) {
  const group = skillGroups.find((g) => g.skills.includes(skill))!;
  const usages = skillContext[skill];
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line bg-bg-2 p-6 sm:p-8"
      aria-live={live ? "polite" : undefined}
    >
      <div className="flex items-center justify-between">
        <span className="label">inspect</span>
        <span className="font-mono text-[0.68rem] text-faint">{group.title.toLowerCase()}</span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={skill}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
        >
          <p className="display mt-6 break-words text-[clamp(2.2rem,5vw,3.6rem)] tracking-[-0.04em]">
            {skill}
          </p>
          <p className="label mt-8">Where I&apos;ve used it</p>
          {usages ? (
            <ul className="mt-3 space-y-2.5">
              {usages.map((u) => {
                const [where, what] = u.split(" — ");
                return (
                  <li key={u} className="flex gap-3 text-sm">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>
                      <span className="text-fg">{where}</span>
                      {what && <span className="text-muted"> — {what}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Part of my toolkit, but not tied to anything shown on this page, so I won&apos;t pretend
              otherwise.
            </p>
          )}
          <p className="label mt-8">Seen alongside</p>
          <p className="mt-3 text-sm leading-7 text-muted">
            {related.size ? (
              [...related].map((r, i) => (
                <span key={r}>
                  <button type="button" onClick={() => onPick(r)} className="link-draw text-fg/90 hover:text-fg">
                    {r}
                  </button>
                  {i < related.size - 1 ? <span className="text-faint"> · </span> : null}
                </span>
              ))
            ) : (
              <span>—</span>
            )}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
