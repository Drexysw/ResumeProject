import type { EducationItem, SkillContext, SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    description: "Where the business logic lives.",
    skills: ["Ruby on Rails", "Ruby", "ASP.NET Core", "C#", "Entity Framework", "Sidekiq", "C++"],
  },
  {
    id: "apis",
    title: "APIs & Integrations",
    description: "How systems talk to each other.",
    skills: ["REST", "GraphQL", "OAuth", "MCP", "Postman"],
  },
  {
    id: "data",
    title: "Data & Infrastructure",
    description: "Where the data rests and moves.",
    skills: ["Snowflake", "SQL", "ETL/ELT", "PostgreSQL", "MSSQL", "Redis", "AWS", "GCP", "Docker"],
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
    skills: ["GitHub Actions", "CircleCI", "Git"],
  },
];

const EA = "Engineer Access · Daasity";

/** Only real, known usages. Skills without an entry show an honest fallback. */
export const skillContext: SkillContext = {
  "Ruby on Rails": [`${EA} — models, controllers, migrations, service objects`],
  Ruby: [`${EA} — Rails backend`],
  Sidekiq: [`${EA} — jobs for long-running data syncs`],
  REST: [`${EA} — integrations with pagination and rate limits`],
  GraphQL: [`${EA} — integrations with pagination and rate limits`],
  OAuth: [`${EA} — authenticated REST/GraphQL integrations`],
  MCP: [`${EA} — AI documentation workflow (GitBook, Lucid)`],
  "ASP.NET Core": ["GuessTheNextWord — game API", "BookStore — web app"],
  "C#": ["BookStore", "GuessTheNextWord", "SoftUni — C# Software Engineering path"],
  "Entity Framework": ["GuessTheNextWord — MSSQL schema with EF Core", "BookStore — data layer"],
  Snowflake: [`${EA} — table design, cross-warehouse replication, S3 imports`],
  SQL: [`${EA} — Snowflake pipelines`, "SoftUni — MS SQL course"],
  "ETL/ELT": [`${EA} — pipelines into Snowflake`],
  Redis: [`${EA} — with Sidekiq for long-running syncs`],
  AWS: [`${EA} — S3 delivery (Kiteworks) and S3 imports`],
  MSSQL: ["GuessTheNextWord — game state, word history, timers", "SoftUni — MS SQL course"],
  Hotwire: [`${EA} — production Rails pages`],
  JavaScript: ["Portfolio v1 — vanilla JS components"],
  HTML: ["Portfolio v1"],
  CSS: ["Portfolio v1"],
  React: ["Portfolio v2 — this site", "GuessTheNextWord — via React Native"],
  "GitHub Actions": [`${EA} — schema-change documentation workflow`],
  Git: ["Every project on this page"],
};

export const certifications: string[] = [
  "C# Software Engineer — SoftUni (May 2025)",
  "Cambridge B2 English Certificate",
  "IELTS Academic Certificate",
];

export const education: EducationItem[] = [
  {
    school: "Sofia University",
    degree: "Bachelor's Degree in Computer Science",
    period: "Oct 2025 – Jul 2029 (expected)",
    detail: {
      label: "Coursework",
      value:
        "Data Structures & Algorithms, Object-Oriented & Functional Programming, Databases, Computer Networks, Operating Systems, Artificial Intelligence",
    },
  },
  {
    school: "Software University (SoftUni)",
    degree: "Diploma in Software Engineering, C# Path",
    period: "Sep 2023 – May 2025",
    detail: {
      label: "Focus",
      value: "C#, ASP.NET, .NET development, SQL, Entity Framework, object-oriented design, clean code",
    },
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
