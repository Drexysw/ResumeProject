"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/content/profile";
import { usePalette } from "@/components/providers";
import { useModKey } from "@/lib/use-platform";

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  const [start, setStart] = useState(0);
  useEffect(() => {
    const first = setTimeout(() => {
      setStart(Date.now());
      setNow(new Date());
    }, 0);
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  const sofia = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
      }).format(now)
    : "--:--";
  const up = now && start ? Math.max(0, Math.floor((now.getTime() - start) / 1000)) : 0;
  const uptime = `${String(Math.floor(up / 3600)).padStart(2, "0")}:${String(Math.floor((up % 3600) / 60)).padStart(2, "0")}:${String(up % 60).padStart(2, "0")}`;
  const year = now ? now.getFullYear() : 2026;
  return { sofia, uptime, year };
}

export function Footer() {
  const { sofia, uptime, year } = useClock();
  const { setOpen } = usePalette();
  const mod = useModKey();

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 pt-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="label">Status</p>
            <p className="mt-3 flex items-center gap-2.5 text-sm">
              <span className="live-dot" aria-hidden />
              All systems operational
            </p>
            <p className="mt-1.5 font-mono text-xs text-faint" aria-label="Time on this page">
              session uptime {uptime}
            </p>
          </div>
          <div>
            <p className="label">Local time</p>
            <p className="mt-3 text-sm">
              Sofia <span className="font-mono text-muted tabular-nums">{sofia}</span>
            </p>
            <p className="mt-1.5 font-mono text-xs text-faint">Europe/Sofia</p>
          </div>
          <nav aria-label="Footer">
            <p className="label">Index</p>
            <ul className="mt-3 grid grid-cols-2 gap-y-1.5 text-sm">
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className="link-draw text-muted hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="link-draw text-muted hover:text-fg">
                  Résumé
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="label">Shortcut</p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-3 flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
            >
              <span className="kbd">{mod}</span>
              <span className="kbd">K</span>
              opens everything
            </button>
            <p className="mt-1.5 font-mono text-xs text-faint">psst: ↑↑↓↓←→←→ B A</p>
          </div>
        </div>
      </div>

      <div className="relative mt-14 select-none" aria-hidden>
        <p className="display whitespace-nowrap text-center text-[19vw] leading-[0.78] tracking-[-0.06em] text-outline">
          Danislav&nbsp;Kanev
        </p>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 pb-8 pt-4 font-mono text-[0.7rem] text-faint sm:flex-row sm:justify-between sm:px-8">
        <p>© {year} {profile.name}. Designed &amp; built in Sofia.</p>
        <p>Next.js · TypeScript · Canvas · deployed on Vercel</p>
      </div>
    </footer>
  );
}
