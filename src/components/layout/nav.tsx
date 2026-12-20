"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "@/content/profile";
import { usePalette } from "@/components/providers";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useActiveSection } from "@/lib/use-active-section";
import { useModKey } from "@/lib/use-platform";

const sectionIds = navItems.map((n) => n.id);

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(sectionIds);
  const { setOpen: openPalette } = usePalette();
  const mod = useModKey();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll, trap focus and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = menuPanel.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab") {
        const items = [menuButton.current!, ...focusables()];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const solid = scrolled || !isHome || menuOpen;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid
          ? "border-b border-line/70 bg-bg/75 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 transition-[height] duration-500 sm:px-8 ${
          scrolled ? "h-14" : "h-16 sm:h-20"
        }`}
      >
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${profile.name}, home`}
          onClick={() => setMenuOpen(false)}
        >
          <Monogram />
          <span className="hidden whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted transition-colors group-hover:text-fg xl:inline">
            Danislav Kanev
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item, i) => {
            const isActive = isHome && active === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-baseline gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm xl:px-3.5 transition-colors ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <span className="font-mono text-[0.6rem] text-faint">0{i + 1}</span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-bg-3"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openPalette(true)}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-line py-1.5 pl-1.5 pr-1.5 text-xs xl:pl-3 text-muted transition-colors hover:border-fg/30 hover:text-fg sm:flex"
            aria-label="Open command palette"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <span className="hidden xl:inline">Commands</span>
            <span className="kbd">{mod} K</span>
          </button>
          <ThemeToggle className="hidden sm:grid" />
          <Link
            href="/#contact"
            className="hidden whitespace-nowrap rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            Get in touch
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="relative grid size-10 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span
              className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${
                menuOpen ? "rotate-45" : "-translate-y-[3px]"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${
                menuOpen ? "-rotate-45" : "translate-y-[3px]"
              }`}
            />
          </button>
        </div>
      </nav>

    </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuPanel}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-bg px-5 pb-8 pt-24 sm:px-8 lg:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.5 }}
                  className="border-b border-line"
                >
                  <Link
                    href={`/#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="display text-[2.6rem]">{item.label}</span>
                    <span className="font-mono text-xs text-faint">{item.stage}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openPalette(true);
                  }}
                  className="flex flex-1 items-center justify-between rounded-full border border-line px-4 py-3 text-sm text-muted"
                >
                  Command palette <span className="kbd">{mod} K</span>
                </button>
                <ThemeToggle className="size-11" />
              </div>
              <a href={`mailto:${profile.email}`} className="font-mono text-sm text-accent">
                {profile.email}
              </a>
              <div className="flex gap-5 text-sm text-muted">
                <a href={profile.socials.github.href} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={profile.socials.linkedin.href} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a href={profile.resume} target="_blank" rel="noreferrer">
                  Résumé ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Monogram() {
  return (
    <span className="relative grid size-9 place-items-center rounded-[10px] border border-line bg-bg-2 transition-colors group-hover:border-accent/60">
      <svg viewBox="0 0 32 32" className="size-5" aria-hidden>
        {/* D + K drawn as a tiny circuit: a stem, two edges, two nodes */}
        <path d="M4 7h5a7 7 0 0 1 0 14H4Z" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg" />
        <path d="M20 6v16M20 14l6-6.5M20 14l6 6.5" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="27" cy="7" r="2" fill="var(--accent)" />
        <circle cx="27" cy="21" r="2" fill="var(--signal)" />
      </svg>
    </span>
  );
}
