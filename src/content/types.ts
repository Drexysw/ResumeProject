export type ExternalLink = {
  label: string;
  href: string;
};

export type NavItem = {
  id: string;
  label: string;
  /** Short pipeline-stage label rendered in mono next to section headings. */
  stage: string;
};

export type Profile = {
  name: string;
  firstName: string;
  role: string;
  location: string;
  timezone: string;
  email: string;
  siteUrl: string;
  resume: string;
  socials: {
    github: ExternalLink;
    linkedin: ExternalLink;
  };
  hero: {
    eyebrow: string;
    headline: string;
    /** Word in the headline that gets the accent treatment. */
    highlight: string;
    summary: string;
  };
  about: {
    lead: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  contact: {
    headline: string;
    text: string;
  };
};

/** One step in a small flow diagram: rendered as a chain of nodes. */
export type FlowStep = {
  label: string;
  detail?: string;
};

export type ExperienceStory = {
  id: string;
  title: string;
  summary: string;
  body: string;
  flow?: FlowStep[];
  /** Optional dot-matrix visual: `count` cells, the first `filled` highlighted. */
  matrix?: { count: number; filled?: number; caption: string; labels: string[] };
  stack: string[];
};

export type Experience = {
  company: string;
  client: string;
  role: string;
  period: string;
  context: string;
  stories: ExperienceStory[];
};

export type ProjectVisual = "speech" | "layers" | "browser";

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  /** Engineering focus areas — derived from the project's real features. */
  challenges: { title: string; text: string }[];
  links: ExternalLink[];
  visual: ProjectVisual;
  /** Accent hue for the project's abstract artwork (CSS color). */
  tint: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  skills: string[];
};

/** Where a skill has been used. Keys are skill names. */
export type SkillContext = Record<string, string[]>;

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  /** e.g. { label: "Coursework", value: "..." } */
  detail?: { label: string; value: string };
  certificates?: ExternalLink[];
};
