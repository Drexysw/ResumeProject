import { educationStage } from "@/content/profile";
import { certifications, education } from "@/content/skills";
import { Reveal } from "@/components/ui/reveal";

export function Education() {
  const [num, name] = educationStage.split(" / ");
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="border-t border-line bg-bg-2/40"
    >
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 sm:px-8 sm:py-28 grid-cols-1 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="mb-5 flex items-center gap-3">
            <span className="label text-accent">{num}</span>
            <span className="h-px w-10 bg-line" aria-hidden />
            <span className="label">{name}</span>
          </div>
          <h2 id="education-title" className="display text-[clamp(2.4rem,5vw,4rem)]">
            Education
          </h2>
        </Reveal>

        <ol className="lg:col-span-8">
          {education.map((e, i) => (
            <li key={e.school} className="border-t border-line py-7 first:border-t-0 first:pt-0 sm:first:pt-2">
              <Reveal delay={i * 0.08}>
                <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                  <div>
                    <h3 className="display text-2xl tracking-[-0.03em] sm:text-3xl">{e.school}</h3>
                    <p className="mt-1.5 text-muted">{e.degree}</p>
                  </div>
                  <p className="font-mono text-xs text-faint sm:text-right">{e.period}</p>
                </div>
                {e.detail && (
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
                    <span className="label mr-2">{e.detail.label}</span>
                    {e.detail.value}
                  </p>
                )}
                {e.certificates && (
                  <details className="group mt-5">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
                      <span
                        aria-hidden
                        className="grid size-5 place-items-center rounded-full border border-line transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                      {e.certificates.length} course certificates
                    </summary>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {e.certificates.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/60 hover:text-fg"
                          >
                            {c.label} <span aria-hidden className="ml-1.5 text-faint">PDF</span>
                            <span className="sr-only"> certificate, PDF, opens in a new tab</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </Reveal>
            </li>
          ))}
          <li className="border-t border-line pt-7">
            <Reveal delay={education.length * 0.08}>
              <h3 className="label">Certifications</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <li key={c} className="rounded-full border border-line px-3 py-1.5 text-xs text-muted">
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}
