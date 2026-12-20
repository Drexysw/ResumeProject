import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Reveal } from "@/components/ui/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: `${project.tagline} ${project.description}`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — Danislav Kanev`,
      description: project.tagline,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 font-mono text-xs text-muted">
            <Link href="/#projects" className="link-draw hover:text-fg">
              ← All projects
            </Link>
            <span aria-hidden className="text-faint">
              /
            </span>
            <span className="text-faint" aria-current="page">
              {project.index} · {project.slug}
            </span>
          </nav>
        </Reveal>

        <header className="mt-10 grid gap-8 grid-cols-1 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h1 className="display text-[clamp(2.6rem,8.5vw,8rem)] [overflow-wrap:anywhere]">{project.name}</h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:pb-3">
            <p className="text-xl leading-snug text-fg/90">{project.tagline}</p>
          </Reveal>
        </header>

        <Reveal delay={0.15}>
          <div
            className="mt-14 aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-line sm:aspect-[16/8]"
            role="img"
            aria-label={`Abstract illustration for ${project.name}`}
          >
            <ProjectVisual kind={project.visual} tint={project.tint} />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-14 grid-cols-1 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <dl className="divide-y divide-line border-y border-line">
                <div className="py-4">
                  <dt className="label">Stack</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-muted">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="label">Links</dt>
                  <dd className="mt-3 flex flex-col gap-2">
                    {project.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="link-draw w-fit text-sm text-fg/90 hover:text-fg"
                      >
                        {l.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </aside>

          <div className="lg:col-span-8 lg:pl-8">
            <Reveal>
              <h2 className="label">Overview</h2>
              <p className="mt-4 text-xl leading-relaxed text-fg/90 sm:text-2xl">{project.description}</p>
            </Reveal>

            <Reveal>
              <h2 className="label mt-16">What it does</h2>
              <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {project.highlights.map((h, idx) => (
                  <li key={h} className="flex items-baseline gap-4 bg-bg p-5">
                    <span className="font-mono text-xs text-faint">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <h2 className="label mt-16">Engineering focus</h2>
            <ol className="mt-5">
              {project.challenges.map((c, idx) => (
                <li key={c.title} className="border-t border-line py-7 last:border-b">
                  <Reveal delay={idx * 0.05}>
                    <div className="grid gap-3 sm:grid-cols-[3rem_minmax(0,1fr)]">
                      <span className="font-mono text-xs text-accent">{String(idx + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="display text-2xl tracking-[-0.03em] sm:text-3xl">{c.title}</h3>
                        <p className="mt-3 max-w-[40rem] leading-relaxed text-muted">{c.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <Link
        href={`/projects/${next.slug}`}
        className="group mt-32 block border-t border-line"
      >
        <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6 px-5 py-16 sm:px-8 sm:py-24">
          <div>
            <p className="label">Next project</p>
            <p className="display mt-4 text-[clamp(2.6rem,8vw,7rem)] text-fg/60 transition-colors duration-500 group-hover:text-fg">
              {next.name}
            </p>
          </div>
          <span
            aria-hidden
            className="mb-4 grid size-14 shrink-0 place-items-center rounded-full border border-line text-xl transition-all duration-500 group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink sm:size-20"
          >
            →
          </span>
        </div>
      </Link>
    </article>
  );
}
