import type { EducationItem, SkillContext, SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    description: "Where the business logic lives.",
    skills: ["Ruby on Rails", "ASP.NET Core", "C#", "Ruby", "REST", "GraphQL"],
  },
  {
    id: "data",
    title: "Data & Infrastructure",
    description: "Where the data rests and moves.",
    skills: ["Snowflake", "PostgreSQL", "MSSQL", "Redis", "AWS", "Docker"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Where people meet the system.",
    skills: ["JavaScript", "React", "Hotwire", "HTML", "CSS"],
  },
  {
    id: "automation",
    title: "Automation & DevOps",
    description: "What ships and checks the work.",
    skills: ["GitHub Actions", "CircleCI", "MCP", "Git"],
  },
];

const EA = "Engineer Access · Daasity";

/** Only real, known usages. Skills without an entry show their group description. */
export const skillContext: SkillContext = {
  "Ruby on Rails": [`${EA} — production backend features`],
  Ruby: [`${EA} — Rails backend`],
  REST: [`${EA} — production APIs`],
  GraphQL: [`${EA} — production APIs`],
  "ASP.NET Core": ["GuessTheNextWord — game backend", "BookStore — web app"],
  "C#": ["BookStore", "GuessTheNextWord", "SoftUni — C# Software Engineering path"],
  Snowflake: [`${EA} — data warehouse`],
  Redis: [`${EA} — with Sidekiq background jobs`],
  AWS: [`${EA} — infrastructure, S3 file delivery`],
  MSSQL: ["GuessTheNextWord — game data", "SoftUni — MS SQL course"],
  Hotwire: [`${EA} — production features`],
  JavaScript: ["Portfolio v1 — vanilla JS components"],
  HTML: ["Portfolio v1"],
  CSS: ["Portfolio v1"],
  React: ["Portfolio v2 — this site", "GuessTheNextWord — via React Native"],
  MCP: [`${EA} — AI documentation automation`],
  "GitHub Actions": [`${EA} — schema-change documentation workflow`],
  Git: ["Every project on this page"],
};

export const education: EducationItem[] = [
  {
    school: "Sofia University",
    degree: "Bachelor's Degree in Computer Science",
    period: "2025 – 2029 (expected)",
  },
  {
    school: "Software University (SoftUni)",
    degree: "Software Engineering Diploma, C# Path",
    period: "2023 – 2025",
    certificates: [
      { label: "Programming Basics", href: "/files/certificates/programming-basics.pdf" },
      { label: "Programming Fundamentals with C#", href: "/files/certificates/programming-fundamentals.pdf" },
      { label: "C# Advanced", href: "/files/certificates/csharp-advanced.pdf" },
      { label: "C# OOP", href: "/files/certificates/csharp-oop.pdf" },
      { label: "MS SQL", href: "/files/certificates/ms-sql.pdf" },
      { label: "Entity Framework Core", href: "/files/certificates/entity-framework-core.pdf" },
      { label: "ASP.NET Fundamentals", href: "/files/certificates/aspnet-fundamentals.pdf" },
      { label: "ASP.NET Advanced", href: "/files/certificates/aspnet-advanced.pdf" },
    ],
  },
];
