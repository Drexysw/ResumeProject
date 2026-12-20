import Link from "next/link";
import { projects } from "@/content/projects";
import { navItems } from "@/content/profile";
import { ProjectVisual } from "@/components/projects/project-visual";
import { TiltFrame } from "@/components/projects/tilt-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const stage = navItems.find((n) => n.id === "projects")!.stage;

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 sm:py-32"
    >
      <SectionHeading
        id="projects"
        stage={stage}
        title={
          <>
            Selected <span className="text-accent">builds</span>
          </>
        }
        aside={
          <p className="leading-relaxed">
            Things I&apos;ve built outside of work: a voice-driven game, a layered .NET application, and
            the site you&apos;re reading. Open any of them for the engineering behind it.
          </p>
        }
      />

      <div className="flex flex-col gap-28 sm:gap-40">
        {projects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={p.slug} aria-labelledby={`project-${p.slug}`} className="grid items-center gap-10 grid-cols-1 lg:grid-cols-12 lg:gap-14">
              <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                <Link
                  href={`/projects/${p.slug}`}
                  aria-label={`${p.name} case study`}
                  className="block focus-visible:outline-offset-8"
                  tabIndex={-1}
                >
                  <TiltFrame className="aspect-[16/11]">
                    <ProjectVisual kind={p.visual} tint={p.tint} />
                    <span className="absolute left-5 top-4 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                      {p.index} / {String(projects.length).padStart(2, "0")}
                    </span>
                  </TiltFrame>
                </Link>
              </Reveal>

              <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3">
                  <span className="display text-outline text-6xl leading-none sm:text-7xl">{p.index}</span>
                  <span className="h-px flex-1 bg-line" aria-hidden />
                </div>
                <h3 id={`project-${p.slug}`} className="display mt-6 text-[clamp(2.1rem,3.3vw,3.4rem)] tracking-[-0.04em] [overflow-wrap:anywhere]">
                  {p.name}
                </h3>
                <p className="mt-4 text-lg text-fg/90">{p.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{p.description}</p>

                <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-2 text-sm" aria-label="Highlights">
                  {p.highlights.slice(0, 6).map((h) => (
                    <li key={h} className="flex gap-2 text-muted">
                      <span aria-hidden className="mt-[0.55em] size-1 shrink-0 rounded-full" style={{ background: p.tint }} />
                      {h}
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technology stack">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-muted">
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group inline-flex items-center gap-3 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Read the case study
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-draw text-sm text-muted hover:text-fg"
                    >
                      {l.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}
