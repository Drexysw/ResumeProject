import type { Experience } from "./types";

export const experience: Experience = {
  company: "Engineer Access",
  client: "Daasity",
  role: "Software Engineering Intern",
  context:
    "Working on Daasity's production e-commerce data platform: the backend, the integrations that pull data from commerce platforms, and the infrastructure that moves it into the warehouse.",
  stories: [
    {
      id: "docs-automation",
      title: "AI-Powered Documentation Automation",
      summary: "Schema changes that document themselves.",
      body: "Built a GitHub workflow that identifies database schema changes and uses AI agents with MCP integrations to generate GitBook documentation updates and modify Lucid ERDs, so the docs and diagrams follow the schema instead of drifting behind it.",
      flow: [
        { label: "Schema change", detail: "identified" },
        { label: "GitHub workflow", detail: "picks it up" },
        { label: "AI agents + MCP", detail: "draft the update" },
        { label: "GitBook + Lucid", detail: "docs & ERDs updated" },
      ],
      stack: ["GitHub workflows", "AI agents", "MCP", "GitBook", "Lucid"],
    },
    {
      id: "kiteworks",
      title: "Kiteworks API Integration",
      summary: "From a secure file share to S3, without a human in the loop.",
      body: "Developed an end-to-end integration that automates file retrieval from Kiteworks, applies customer-specific filtering, and delivers the resulting files to AWS S3.",
      flow: [
        { label: "Kiteworks API", detail: "files retrieved" },
        { label: "Filter", detail: "per-customer rules" },
        { label: "AWS S3", detail: "files delivered" },
      ],
      stack: ["Kiteworks API", "AWS S3"],
    },
    {
      id: "modernization",
      title: "Integration Modernization",
      summary: "Moving ~70 integrations off API versions nearing deprecation.",
      body: "Migrated approximately 70 integrations, including Shopify and Walmart, away from API versions approaching deprecation, before the old versions were retired.",
      matrix: {
        count: 70,
        caption: "≈ 70 integrations migrated",
        labels: ["Shopify", "Walmart"],
      },
      stack: ["Shopify", "Walmart", "API versioning"],
    },
    {
      id: "backend",
      title: "Backend Development",
      summary: "Production features on a Rails platform.",
      body: "Built production features using Ruby on Rails, REST and GraphQL APIs, OAuth, Hotwire, and database migrations.",
      flow: [
        { label: "OAuth", detail: "auth" },
        { label: "REST · GraphQL", detail: "APIs" },
        { label: "Rails", detail: "domain logic" },
        { label: "Migrations", detail: "schema" },
      ],
      stack: ["Ruby on Rails", "REST", "GraphQL", "OAuth", "Hotwire"],
    },
    {
      id: "data",
      title: "Data Engineering",
      summary: "The pipes between commerce platforms and the warehouse.",
      body: "Worked with Snowflake, ETL/ELT pipelines, Redis, Sidekiq, and AWS infrastructure.",
      flow: [
        { label: "Sources", detail: "commerce APIs" },
        { label: "Sidekiq + Redis", detail: "background jobs" },
        { label: "ETL / ELT", detail: "transform" },
        { label: "Snowflake", detail: "warehouse" },
      ],
      stack: ["Snowflake", "ETL/ELT", "Redis", "Sidekiq", "AWS"],
    },
  ],
};
