import type { NavItem, Profile } from "./types";

export const profile: Profile = {
  name: "Danislav Kanev",
  firstName: "Danislav",
  role: "Software Engineer",
  location: "Sofia, Bulgaria",
  timezone: "Europe/Sofia",
  email: "knevdani@gmail.com",
  siteUrl: "https://danislav-resume-project.vercel.app",
  resume: "/files/Danislav-Kanev-CV.pdf",
  socials: {
    github: { label: "GitHub", href: "https://github.com/Drexysw" },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/danislav-kanev-78828b373",
    },
  },
  hero: {
    eyebrow: "Software Engineer · Sofia, Bulgaria",
    headline: "I build the systems behind the experience.",
    highlight: "systems",
    summary:
      "Software Engineer working across backend systems, API integrations, data infrastructure, and intelligent automation.",
  },
  about: {
    lead: "I like knowing what actually happens after someone clicks a button.",
    paragraphs: [
      "I'm Danislav, a software engineer who enjoys taking complex systems apart, understanding how they behave, and finding better ways to build them.",
      "Most of my work happens behind the interface: backend APIs, integrations with platforms that keep changing their contracts, data pipelines, and automation that uses AI to take repetitive work off people's plates. That's the part of software that decides whether a product is reliable, so it's the part I want to be good at.",
      "I'm studying Computer Science at Sofia University, I finished the C# Software Engineering program at SoftUni, and I work on Daasity's production e-commerce data platform through Engineer Access.",
    ],
    facts: [
      { label: "Based in", value: "Sofia, Bulgaria" },
      { label: "Studying", value: "Computer Science, Sofia University" },
      { label: "Working on", value: "Daasity's e-commerce data platform" },
      { label: "Works mostly in", value: "Ruby on Rails · C# / ASP.NET Core" },
    ],
  },
  contact: {
    headline: "Let's build something interesting.",
    text: "Have an interesting engineering challenge, project, or opportunity? I'd love to hear about it.",
  },
};

export const navItems: NavItem[] = [
  { id: "about", label: "About", stage: "01 / origin" },
  { id: "experience", label: "Experience", stage: "02 / production" },
  { id: "projects", label: "Projects", stage: "03 / builds" },
  { id: "skills", label: "Skills", stage: "04 / toolchain" },
  { id: "contact", label: "Contact", stage: "06 / handshake" },
];

export const educationStage = "05 / foundation";
