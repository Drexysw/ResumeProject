import { navItems, profile } from "@/content/profile";
import { Reveal } from "@/components/ui/reveal";

const HIGHLIGHT = "actually happens";
const stage = navItems.find((n) => n.id === "about")!.stage;

export function About() {
  const { about } = profile;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-8 sm:py-32"
    >
      <div className="grid gap-14 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <div className="mb-5 flex items-center gap-3">
              <span className="label text-accent">{stage.split(" / ")[0]}</span>
              <span className="h-px w-10 bg-line" aria-hidden />
              <span className="label">{stage.split(" / ")[1]}</span>
            </div>
            <h2 id="about-title" className="display text-[clamp(2.8rem,6vw,5rem)]">
              About
            </h2>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {about.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="label shrink-0">{f.label}</dt>
                  <dd className="text-right text-sm text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-8 lg:pl-10">
          <Reveal>
            <p className="display text-[clamp(2rem,4.4vw,3.9rem)] leading-[1.02] tracking-[-0.035em]">
              {about.lead.split(HIGHLIGHT).map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <span className="text-accent">{HIGHLIGHT}</span>}
                </span>
              ))}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-x-12">
            {about.paragraphs.map((p, i) => (
              <Reveal
                key={i}
                delay={i * 0.08}
                className={i === 0 ? "sm:col-span-2 sm:max-w-[40rem]" : ""}
              >
                <p
                  className={
                    i === 0
                      ? "text-xl leading-relaxed text-fg sm:text-[1.4rem]"
                      : "leading-relaxed text-muted"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <figure className="mt-16 overflow-hidden rounded-2xl border border-line bg-bg-2">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="label">~/danislav/approach.rb</span>
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2 rounded-full bg-line" />
                  <span className="size-2 rounded-full bg-line" />
                  <span className="size-2 rounded-full bg-line" />
                </span>
              </div>
              <pre className="overflow-x-auto px-5 py-5 font-mono text-[0.8rem] leading-7 text-muted sm:text-sm">
                <code>
                  <span className="text-faint"># how I like to work, more or less</span>
                  {"\n"}
                  <span className="text-accent">def</span> <span className="text-fg">ship</span>(problem)
                  {"\n"}
                  {"  "}understand(problem.system)    <span className="text-faint"># read before writing</span>
                  {"\n"}
                  {"  "}  .then {"{"} |it| build_the_boring_part_well(it) {"}"}
                  {"\n"}
                  {"  "}  .then {"{"} |it| automate(it.repetitive_bits) {"}"}
                  {"\n"}
                  {"  "}  .then {"{"} |it| document(it) {"}"}       <span className="text-faint"># future me says thanks</span>
                  {"\n"}
                  <span className="text-accent">end</span>
                </code>
              </pre>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
