import type { Experience } from "./types";

export const experience: Experience = {
  company: "Engineer Access",
  client: "Daasity",
  role: "Software Engineering Intern",
  period: "Jul 2026 – Nov 2026",
  context:
    "A production Rails platform loading data from 100+ retail, marketing and advertising integrations into Snowflake. I worked across its backend, its integrations and the pipelines behind them.",
  stories: [
    {
      id: "docs-automation",
      title: "AI-Powered Documentation Automation",
      summary: "Schema changes that document themselves.",
      body: "Engineered an AI-powered documentation workflow that automatically detects database schema changes in pull requests and generates GitBook updates and Lucid ERD modifications through MCP integrations, so the docs and diagrams follow the schema instead of drifting behind it.",
      flow: [
        { label: "Schema change", detail: "detected in a PR" },
        { label: "GitHub workflow", detail: "picks it up" },
        { label: "AI agents + MCP", detail: "draft the update" },
        { label: "GitBook + Lucid", detail: "docs & ERDs updated" },
      ],
      stack: ["GitHub Actions", "AI agents", "MCP", "GitBook", "Lucid"],
    },
    {
      id: "kiteworks",
      title: "Kiteworks API Integration",
      summary: "Replacing manual downloads with a pipeline.",
      body: "Built the Kiteworks API integration end to end, replacing manual downloads: files are filtered by each customer's needs and delivered to AWS S3 buckets for downstream workflows.",
      flow: [
        { label: "Kiteworks API", detail: "files retrieved" },
        { label: "Filter", detail: "per-customer needs" },
        { label: "AWS S3", detail: "delivered to buckets" },
        { label: "Downstream", detail: "workflows pick up" },
      ],
      stack: ["Kiteworks API", "AWS S3"],
    },
    {
      id: "modernization",
      title: "Integration Modernization",
      summary: "About 70 of ~150 integrations moved off deprecated API versions.",
      body: "Migrated about 70 of ~150 integrations, including Shopify and Walmart, off API versions nearing deprecation, carrying every field and endpoint into the new version.",
      matrix: {
        count: 150,
        filled: 70,
        caption: "≈ 70 of ~150 integrations migrated",
        labels: ["Shopify", "Walmart"],
      },
      stack: ["Shopify", "Walmart", "API versioning"],
    },
    {
      id: "backend",
      title: "Backend Development",
      summary: "Production Rails features, shipped end to end.",
      body: "Shipped production Rails features end to end: models, controllers, migrations, service objects and Hotwire pages, plus REST/GraphQL integrations with OAuth, pagination and rate limits.",
      flow: [
        { label: "Migrations + models", detail: "schema & domain" },
        { label: "Service objects", detail: "business logic" },
        { label: "Controllers + Hotwire", detail: "pages" },
        { label: "REST · GraphQL", detail: "OAuth, pagination, rate limits" },
      ],
      stack: ["Ruby on Rails", "Hotwire", "REST", "GraphQL", "OAuth"],
    },
    {
      id: "data",
      title: "Data Engineering",
      summary: "The pipelines between integrations and the warehouse.",
      body: "Worked on ETL/ELT pipelines into Snowflake: table design, SQL, cross-warehouse replication and S3 imports, plus Sidekiq/Redis jobs for long-running data syncs.",
      flow: [
        { label: "Integrations", detail: "100+ sources" },
        { label: "Sidekiq + Redis", detail: "long-running syncs" },
        { label: "ETL / ELT", detail: "S3 imports, SQL" },
        { label: "Snowflake", detail: "tables & replication" },
      ],
      stack: ["Snowflake", "SQL", "ETL/ELT", "Sidekiq", "Redis", "AWS S3"],
    },
  ],
};
