import { navItems, profile } from "@/content/profile";
import { CopyEmail } from "@/components/ui/copy-email";
import { Reveal } from "@/components/ui/reveal";

const stage = navItems.find((n) => n.id === "contact")!.stage;

export function Contact() {
  const { contact, email, socials, resume } = profile;
  const [num, name] = stage.split(" / ");
  const words = contact.headline.split(" ");

  const links = [
    { label: "GitHub", sub: "github.com/Drexysw", href: socials.github.href },
    { label: "LinkedIn", sub: "in/danislav-kanev", href: socials.linkedin.href },
    { label: "Résumé", sub: "PDF", href: resume },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-line"
    >
      <div className="paper pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/3 left-1/2 -z-10 h-[80vh] w-[90vw] -translate-x-1/2 opacity-[0.16]"
        style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
      />
      <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 sm:py-32">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span className="label text-accent">{num}</span>
            <span className="h-px w-10 bg-line" aria-hidden />
            <span className="label">{name}</span>
          </div>
          <h2 id="contact-title" className="display max-w-[12ch] text-[clamp(3.2rem,10vw,9.5rem)]">
            {words.map((w, i) => (
              <span key={i} className={i === words.length - 1 ? "text-accent" : ""}>
                {w}{" "}
              </span>
            ))}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-xl">{contact.text}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <CopyEmail email={email} />
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mt-16 grid border-t border-line sm:grid-cols-3">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line sm:border-b-0 sm:border-r sm:last:border-r-0">
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 sm:px-6 sm:first:pl-0"
                >
                  <span>
                    <span className="block text-lg font-medium">{l.label}</span>
                    <span className="mt-1 block font-mono text-xs text-faint">{l.sub}</span>
                  </span>
                  <span
                    aria-hidden
                    className="grid size-10 place-items-center rounded-full border border-line text-muted transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                  >
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
