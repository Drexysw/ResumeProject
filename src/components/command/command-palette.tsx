"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { navItems, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { usePalette, useToast } from "@/components/providers";
import { copyText } from "@/lib/clipboard";
import { LOAD_TEST_EVENT, getTheme, toggleTheme } from "@/lib/theme";
import { useModKey } from "@/lib/use-platform";

type Command = {
  id: string;
  group: "Navigate" | "Projects" | "Links" | "Actions" | "Secret";
  label: string;
  hint?: string;
  icon: string;
  keywords?: string;
  /** Hidden commands only appear when the query matches their keywords exactly. */
  hidden?: boolean;
  run: () => void;
};

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function CommandPalette() {
  const { open, setOpen, toggle } = usePalette();
  const { notify } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const mod = useModKey();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const listId = useId();

  const goToSection = useCallback(
    (id: string) => {
      if (pathname === "/") {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          history.replaceState(null, "", `#${id}`);
          // move focus for keyboard and screen reader users
          el.setAttribute("tabindex", "-1");
          el.focus({ preventScroll: true });
          return;
        }
      }
      router.push(`/#${id}`);
    },
    [pathname, router],
  );

  const openExternal = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

  const runLoadTest = useCallback(() => {
    if (pathname !== "/") {
      router.push("/");
      notify("Back to the hero — run the load test again from there");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.dispatchEvent(new CustomEvent(LOAD_TEST_EVENT));
    notify("Load test started · 10× traffic for 4 seconds");
  }, [notify, pathname, router]);

  const commands: Command[] = useMemo(
    () => [
      ...navItems.map<Command>((n) => ({
        id: `nav-${n.id}`,
        group: "Navigate",
        label: n.id === "contact" ? "Contact me" : `Go to ${n.label}`,
        hint: n.stage,
        icon: "→",
        keywords: `${n.label} section scroll`,
        run: () => goToSection(n.id),
      })),
      {
        id: "nav-education",
        group: "Navigate",
        label: "Go to Education",
        hint: "05 / foundation",
        icon: "→",
        keywords: "university softuni school degree certificates",
        run: () => goToSection("education"),
      },
      ...projects.map<Command>((p) => ({
        id: `project-${p.slug}`,
        group: "Projects",
        label: `Open ${p.name}`,
        hint: "case study",
        icon: "◇",
        keywords: `${p.stack.join(" ")} project case study`,
        run: () => router.push(`/projects/${p.slug}`),
      })),
      {
        id: "resume",
        group: "Links",
        label: "Download résumé",
        hint: "PDF",
        icon: "↓",
        keywords: "resume cv pdf download",
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resume;
          a.download = "Danislav-Kanev-CV.pdf";
          a.click();
        },
      },
      {
        id: "github",
        group: "Links",
        label: "Open GitHub",
        hint: "github.com/Drexysw",
        icon: "↗",
        keywords: "code repos source",
        run: () => openExternal(profile.socials.github.href),
      },
      {
        id: "linkedin",
        group: "Links",
        label: "Open LinkedIn",
        hint: "in/danislav-kanev",
        icon: "↗",
        keywords: "profile network",
        run: () => openExternal(profile.socials.linkedin.href),
      },
      {
        id: "email",
        group: "Links",
        label: "Write an email",
        hint: profile.email,
        icon: "✉",
        keywords: "mail contact message",
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: "⧉",
        keywords: "clipboard mail",
        run: async () => {
          const ok = await copyText(profile.email);
          notify(ok ? `Copied ${profile.email}` : "Couldn't copy — the address is in the contact section");
        },
      },
      {
        id: "theme",
        group: "Actions",
        label: "Toggle theme",
        hint: "dark / light",
        icon: "◐",
        keywords: "dark light mode appearance color",
        run: () => {
          toggleTheme();
          notify(`Switched to ${getTheme()} theme`);
        },
      },
      {
        id: "load-test",
        group: "Actions",
        label: "Run a load test on the hero",
        hint: "10× traffic",
        icon: "⚡",
        keywords: "stress traffic chaos easter egg fun",
        run: runLoadTest,
      },
      {
        id: "hire",
        group: "Secret",
        label: "hire danislav",
        hint: "excellent choice",
        icon: "★",
        keywords: "hire",
        hidden: true,
        run: () => {
          notify("Excellent decision. Taking you to the handshake…");
          goToSection("contact");
        },
      },
      {
        id: "sudo",
        group: "Secret",
        label: "sudo rm -rf /",
        hint: "please don't",
        icon: "!",
        keywords: "sudo rm",
        hidden: true,
        run: () => notify("Permission denied. This portfolio is production."),
      },
    ],
    [goToSection, notify, router, runLoadTest],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.filter((c) => !c.hidden);
    const tokens = q.split(/\s+/);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.keywords ?? ""} ${c.group}`.toLowerCase();
      if (c.hidden) return (c.keywords ?? "").split(" ").some((k) => q.startsWith(k));
      return tokens.every((t) => hay.includes(t));
    });
  }, [commands, query]);

  // Global shortcuts: Ctrl/⌘+K toggles; the Konami code triggers a load test.
  useEffect(() => {
    let konami = 0;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
        return;
      }
      const target = e.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, [contenteditable='true']");
      if (typing) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      konami = key === KONAMI[konami] ? konami + 1 : key === KONAMI[0] ? 1 : 0;
      if (konami === KONAMI.length) {
        konami = 0;
        runLoadTest();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, runLoadTest]);

  // Open / close side effects.
  useEffect(() => {
    if (open) {
      restoreFocus.current = document.activeElement as HTMLElement | null;
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => inputRef.current?.focus());
      return () => {
        document.body.style.overflow = prev;
      };
    }
    restoreFocus.current?.focus?.();
  }, [open]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function execute(cmd: Command | undefined) {
    if (!cmd) return;
    restoreFocus.current = null;
    setOpen(false);
    // let the dialog close before navigating / scrolling
    requestAnimationFrame(() => cmd.run());
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(Math.max(0, results.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      // keep focus inside the dialog
      e.preventDefault();
      inputRef.current?.focus();
    }
  }

  return (
    <AnimatePresence
      onExitComplete={() => {
        setQuery("");
        setActive(0);
      }}
    >
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-[12vh] sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div
            className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
            aria-hidden
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[40rem] overflow-hidden rounded-2xl border border-line bg-bg-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6)]"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <span className="font-mono text-sm text-accent" aria-hidden>
                ❯
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent text-[0.95rem] text-fg outline-none placeholder:text-faint focus-visible:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
                aria-autocomplete="list"
                autoComplete="off"
                spellCheck={false}
              />
              <button type="button" onClick={() => setOpen(false)} className="kbd" aria-label="Close command palette">
                esc
              </button>
            </div>

            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label="Commands"
              className="max-h-[min(26rem,60vh)] overflow-y-auto overscroll-contain p-2"
            >
              {results.length === 0 && (
                <li className="px-4 py-10 text-center text-sm text-muted" role="presentation">
                  No command matches “{query}”. Try <span className="text-fg">projects</span>,{" "}
                  <span className="text-fg">resume</span> or <span className="text-fg">theme</span>.
                </li>
              )}
              {results.map((cmd, i) => {
                const showGroup = i === 0 || results[i - 1].group !== cmd.group;
                const isActive = i === active;
                return (
                  <li key={cmd.id} role="presentation">
                    {showGroup && (
                      <p className="label px-3 pb-1.5 pt-3 text-[0.62rem]" role="presentation">
                        {cmd.group}
                      </p>
                    )}
                    <div
                      id={`${listId}-${cmd.id}`}
                      role="option"
                      aria-selected={isActive}
                      data-index={i}
                      onPointerMove={() => setActive(i)}
                      onClick={() => execute(cmd)}
                      className={`relative flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                        isActive ? "bg-bg-3 text-fg" : "text-muted"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="palette-active"
                          className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent"
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}
                      <span
                        aria-hidden
                        className={`grid size-7 shrink-0 place-items-center rounded-lg border font-mono text-xs ${
                          isActive ? "border-accent/50 text-accent" : "border-line text-faint"
                        }`}
                      >
                        {cmd.icon}
                      </span>
                      <span className="flex-1 truncate">{cmd.label}</span>
                      {cmd.hint && (
                        <span className="hidden truncate font-mono text-[0.68rem] text-faint sm:block">{cmd.hint}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 font-mono text-[0.66rem] text-faint">
              <span className="flex items-center gap-1.5">
                <span className="kbd">↑</span>
                <span className="kbd">↓</span> move <span className="kbd ml-2">↵</span> run
              </span>
              <span className="hidden sm:inline">
                <span className="kbd">{mod} K</span> toggle · try typing “hire”
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
