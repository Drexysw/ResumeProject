"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { experience } from "@/content/experience";
import { navItems } from "@/content/profile";
import type { ExperienceStory } from "@/content/types";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const stage = navItems.find((n) => n.id === "experience")!.stage;

export function Experience() {
  const [open, setOpen] = useState<string | null>(experience.stories[0].id);
  const baseId = useId();

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative border-t border-line bg-bg-2/40"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 sm:py-32">
        <SectionHeading
          id="experience"
          stage={stage}
          title={
            <>
              In <span className="text-outline">production</span>
            </>
          }
          aside={<p className="leading-relaxed">{experience.context}</p>}
        />

        <div className="grid gap-12 grid-cols-1 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="label">Role</p>
              <h3 className="display mt-3 text-3xl tracking-[-0.03em] sm:text-4xl">{experience.role}</h3>
              <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
                <div className="bg-bg p-4">
                  <p className="label">Company</p>
                  <p className="mt-2 font-medium">{experience.company}</p>
                </div>
                <div className="bg-bg p-4">
                  <p className="label">Client</p>
                  <p className="mt-2 font-medium">{experience.client}</p>
                </div>
                <div className="col-span-2 bg-bg p-4">
                  <p className="label">Period</p>
                  <p className="mt-2 font-medium">{experience.period}</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                {experience.stories.length} threads of work. Open any of them for the technical story.
              </p>
            </div>
          </Reveal>

          <ol className="lg:col-span-8">
            {experience.stories.map((story, i) => {
              const isOpen = open === story.id;
              const panelId = `${baseId}-${story.id}-panel`;
              const buttonId = `${baseId}-${story.id}-button`;
              return (
                <motion.li
                  key={story.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-line last:border-b"
                >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : story.id)}
                        className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-6 text-left sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:py-8"
                      >
                        <span className="font-mono text-xs text-faint transition-colors group-hover:text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span
                            className={`display block text-[1.6rem] tracking-[-0.03em] transition-colors sm:text-[2.3rem] ${
                              isOpen ? "text-fg" : "text-fg/75 group-hover:text-fg"
                            }`}
                          >
                            {story.title}
                          </span>
                          <span className="mt-2 block text-sm text-muted sm:text-base">{story.summary}</span>
                        </span>
                        <span
                          aria-hidden
                          className={`grid size-9 place-items-center rounded-full border transition-all duration-500 ${
                            isOpen
                              ? "rotate-45 border-accent bg-accent text-accent-ink"
                              : "border-line text-muted group-hover:border-fg/40"
                          }`}
                        >
                          +
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <StoryBody story={story} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StoryBody({ story }: { story: ExperienceStory }) {
  return (
    <div className="pb-10 sm:pl-[4.5rem]">
      <p className="max-w-[44rem] text-lg leading-relaxed text-fg/90">{story.body}</p>
      {story.flow && <Flow steps={story.flow} />}
      {story.matrix && <Matrix {...story.matrix} />}
      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
        {story.stack.map((s) => (
          <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-muted">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Flow({ steps }: { steps: NonNullable<ExperienceStory["flow"]> }) {
  return (
    <ol
      aria-label="How it flows"
      className="mt-8 flex flex-col gap-0 sm:flex-row sm:items-stretch"
    >
      {steps.map((step, i) => (
        <li key={step.label} className="flex flex-col sm:flex-1 sm:flex-row sm:items-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.09, duration: 0.5 }}
            className="relative flex-1 rounded-xl border border-line bg-bg px-4 py-3"
          >
            <span className="font-mono text-[0.62rem] text-faint">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-1 text-sm font-medium">{step.label}</p>
            {step.detail && <p className="mt-0.5 text-xs text-muted">{step.detail}</p>}
          </motion.div>
          {i < steps.length - 1 && <Connector delay={0.25 + i * 0.09} />}
        </li>
      ))}
    </ol>
  );
}

function Connector({ delay }: { delay: number }) {
  return (
    <span aria-hidden className="relative mx-auto block h-6 w-px overflow-hidden bg-line sm:mx-0 sm:h-px sm:w-8">
      <motion.span
        className="absolute size-1.5 -translate-x-1/2 rounded-full bg-signal sm:-translate-y-1/2 sm:translate-x-0"
        style={{ left: "50%", top: 0 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ delay, duration: 1.6, repeat: Infinity, repeatDelay: 0.8 }}
      />
    </span>
  );
}

function Matrix({ count, filled = count, caption, labels }: NonNullable<ExperienceStory["matrix"]>) {
  return (
    <figure className="mt-8">
      <div
        className="grid max-w-[34rem] gap-1.5"
        style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
        aria-hidden
      >
        {Array.from({ length: count }, (_, i) =>
          i < filled ? (
            <motion.span
              key={i}
              className="aspect-square rounded-[3px] border border-line"
              initial={{ backgroundColor: "rgba(0,0,0,0)" }}
              animate={{ backgroundColor: "var(--accent)" }}
              transition={{ delay: 0.2 + i * 0.018, duration: 0.3 }}
              style={{ opacity: i < labels.length ? 1 : 0.55 }}
            />
          ) : (
            <span key={i} className="aspect-square rounded-[3px] border border-line" />
          ),
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
        <span className="text-fg">{caption}</span>
        <span className="text-faint">including</span>
        {labels.map((l) => (
          <span key={l} className="text-accent">
            {l}
          </span>
        ))}
        <span className="text-faint">· one square ≈ one integration{filled < count ? " · filled = migrated" : ""}</span>
      </figcaption>
    </figure>
  );
}
