# Danislav Kanev — Portfolio (v2)

Personal site of **Danislav Kanev, Software Engineer**.
Live: **https://danislav-resume-project.vercel.app**

> v1 of this site (static HTML/CSS/JS) lives in the git history at commit
> [`3083769`](https://github.com/Drexysw/ResumeProject/tree/3083769).

## Concept — "Request Lifecycle"

The page treats a portfolio like the systems I work on. The hero is a live, honest
map of that kind of work, drawn on one `<canvas>`: commerce APIs, Kiteworks and
schema changes flow through Rails, Sidekiq/Redis, ETL and an AI agent into
Snowflake, S3, GitBook and Lucid. Packets move along the edges, the cursor acts as
load (nodes lean toward it, hovered edges light up, clicks fire a burst of
requests), and a simulated trace log streams underneath.

Each section is labelled like a pipeline stage: `01 / origin`, `02 / production`,
`03 / builds`, `04 / toolchain`, `05 / foundation`, `06 / handshake`.

**Design system:** near-black `#0B0D12` with a periwinkle accent `#8B9DFF` and a warm
"signal" amber used only for live / in-flight states; a warm off-white light theme.
Space Grotesk for oversized display type, Inter for reading, JetBrains Mono for
technical labels. All tokens live in `src/app/globals.css`.

## Features

- **Living system hero:** canvas graph with cursor interaction, click bursts, trace
  log and throughput readout. Pauses off-screen and in background tabs, and only
  starts animating once the page is idle.
- **Command palette:** <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> opens a fully keyboard-driven
  palette for navigation, projects, résumé download, GitHub/LinkedIn, copy email
  and theme toggle. It is a combobox/listbox with focus restore, so it doesn't
  interfere with other shortcuts.
- **Easter eggs:** type `hire` or `sudo` in the palette, or enter the Konami code
  (↑ ↑ ↓ ↓ ← → ← → B A) to run a load test on the hero.
- **Experience as technical stories:** each piece of work expands into a flow
  diagram or a dot-matrix (≈70 migrated integrations) plus its stack.
- **Projects as products:** editorial cards with abstract generated artwork (no
  fake screenshots), cursor tilt, and dedicated case-study pages at
  `/projects/[slug]`.
- **Toolchain explorer:** pick a technology to see where it was actually used and
  which tools appeared alongside it. No percentages or progress bars.
- **Contact:** copy-to-clipboard email with feedback, plus links to GitHub,
  LinkedIn and the résumé.
- Dark/light theme with no flash, sticky nav that firms up on scroll, accessible
  mobile menu, page transitions, scroll reveals.
- **Accessibility:** semantic landmarks, skip link, a correct heading order, focus
  styles, `prefers-reduced-motion` support (the hero becomes a still frame with an
  opt-in "Play it anyway"), and colour contrast that passes WCAG AA.
- **SEO:** metadata, Open Graph image generated at build time, JSON-LD `Person`,
  `sitemap.xml`, `robots.txt`, canonical URLs. Old v1 URLs (`/index.html`,
  `/pages/*.html`) redirect to the new sections.

## Stack

Next.js 16 (App Router, static prerendering) · React 19 · TypeScript · Tailwind CSS 4 ·
Motion for React. No Three.js, GSAP or smooth-scroll library: a single canvas and CSS
cover everything.

## Project structure

```
src/
  app/                 routes, layout, metadata (sitemap, robots, OG image), global CSS
    projects/[slug]/   case-study pages (statically generated)
  content/             ← edit these to update the site: profile, experience, projects, skills/education
  components/
    hero/              canvas system graph, telemetry readouts
    sections/          About, Experience, Projects, Skills, Education, Contact
    command/           command palette
    layout/            nav, footer
    projects/          project artwork + tilt frame
    ui/                small shared pieces
  lib/                 theme, clipboard and media-query hooks
public/files/          résumé and SoftUni certificates
```

All copy lives in `src/content/*.ts` and is typed by `src/content/types.ts`, so you can
add a project or change experience without touching any UI code.

## Development

Requires Node.js **20.9+**.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build      # production build (prerenders every page)
npm start          # serve the production build
```

## Deployment (Vercel)

The repository is connected to Vercel, so every push to `main` deploys automatically.
`vercel.json` pins the framework to Next.js, so the project's old static-site
settings don't apply.

To deploy a fresh copy elsewhere:

1. Push the repo to GitHub.
2. In Vercel: **Add New → Project → Import** the repository (framework is detected as Next.js).
3. Deploy. No environment variables are needed.

If you use a custom domain, update `siteUrl` in `src/content/profile.ts` so canonical
URLs, the sitemap and Open Graph tags point at it.
