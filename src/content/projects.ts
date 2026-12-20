import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "guess-the-next-word",
    index: "01",
    name: "GuessTheNextWord",
    tagline: "A word-chain party game you play with your voice.",
    description:
      "A local multiplayer word-chain game with a React Native client, an ASP.NET Core API and speech-to-text for hands-free input. Players say the next word out loud, the rules decide whether it counts, and an elimination timer keeps the pressure on.",
    stack: ["React Native", "ASP.NET Core", "Entity Framework Core", "MSSQL"],
    highlights: [
      "React Native frontend",
      "ASP.NET Core backend",
      "Speech-to-text input",
      "MSSQL schema designed with EF Core",
      "Game state, word history and elimination timers",
      "Rejects repeats and broken word chains",
      "Rejects invalid geographical or personal names",
    ],
    challenges: [
      {
        title: "Voice as the controller",
        text: "Turning a spoken word into a game move means speech-to-text output becomes input to the game rules — so what the microphone hears has to be something the game can judge.",
      },
      {
        title: "A schema for a game",
        text: "I designed the MSSQL schema with EF Core around three things the game has to remember: the game state, the history of every word played, and the elimination timers.",
      },
      {
        title: "Rules that need a referee",
        text: "Every word is checked before the game moves on: repeats are rejected using the word history, broken chains are rejected, and so are invalid geographical or personal names.",
      },
      {
        title: "Time as a rule",
        text: "Elimination timers turn latency into gameplay: a turn has a deadline, and running out of time removes a player.",
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/orgs/GuessTheNextWord/repositories" },
    ],
    visual: "speech",
    tint: "#8B9DFF",
  },
  {
    slug: "bookstore",
    index: "02",
    name: "BookStore",
    tagline: "A bookstore back office with clean layers and real tests.",
    description:
      "A bookstore management application built on ASP.NET Core and Entity Framework: catalogue CRUD, user authentication, and role-based authorization on top of a layered architecture covered by xUnit tests.",
    stack: ["C#", "ASP.NET Core", "Entity Framework", "xUnit"],
    highlights: [
      "CRUD functionality",
      "User authentication",
      "Role-based authorization",
      "Layered architecture",
      "Unit testing",
    ],
    challenges: [
      {
        title: "Layers with clear jobs",
        text: "Web, business logic and data access are separated so each layer can change, and be tested, without dragging the others along.",
      },
      {
        title: "Who is allowed to do what",
        text: "Authentication answers who you are; role-based authorization decides which catalogue operations you can perform.",
      },
      {
        title: "Tests as a safety net",
        text: "Unit testing with xUnit is practical because logic that doesn't depend on the web layer can be tested on its own.",
      },
    ],
    links: [{ label: "GitHub", href: "https://github.com/Drexysw/BookStore" }],
    visual: "layers",
    tint: "#E8B26A",
  },
  {
    slug: "portfolio",
    index: "03",
    name: "Portfolio Website",
    tagline: "v1 was hand-written HTML. v2 is the page you're on.",
    description:
      "My personal portfolio. The first version was plain HTML, CSS and JavaScript with hand-rolled web components, deployed on Vercel. This version rebuilds it from scratch with Next.js, TypeScript and a canvas-driven hero, with all content separated from presentation.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel", "Next.js (v2)"],
    highlights: [
      "v1: static HTML, CSS and vanilla JavaScript",
      "v1: reusable navbar and footer components",
      "v2: Next.js, React, TypeScript and Tailwind CSS",
      "v2: canvas system visualisation and a command palette",
      "Continuous deployment on Vercel from GitHub",
    ],
    challenges: [
      {
        title: "Components without a framework",
        text: "v1 shared its navbar and footer between pages with vanilla JavaScript, which is where the move to a component model started.",
      },
      {
        title: "Content separate from UI",
        text: "In v2, experience and projects live in typed content files, so updating the site doesn't mean touching animation code.",
      },
      {
        title: "Motion with a budget",
        text: "The hero runs on a single canvas, pauses off-screen and respects reduced-motion preferences.",
      },
    ],
    links: [
      { label: "v1 source", href: "https://github.com/Drexysw/ResumeProject/tree/3083769" },
      { label: "Repository", href: "https://github.com/Drexysw/ResumeProject" },
      { label: "Live site", href: "https://danislav-resume-project.vercel.app" },
    ],
    visual: "browser",
    tint: "#7FD1B9",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
