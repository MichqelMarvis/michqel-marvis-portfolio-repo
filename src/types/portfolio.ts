export type ProjectDomain = 'software' | 'operations' | 'community';

export interface ProjectScreenshot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  label: string;
  aspectRatio: string;
  sourceNote?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  domain: ProjectDomain;
  status: string;
  summary: string;
  overview: string;
  objective: string;
  responsibilities: string[];
  tools: string[];
  detailedSections: {
    heading: string;
    body: string;
  }[];
  screenshots: ProjectScreenshot[];
  visualKey?: 'pushnest' | 'nexora' | 'one-pound' | 'earth-atlas' | 'godot-game' | 'pushnest-ios';
  externalLinks?: ProjectLink[];
  featured?: boolean;
  disclosureNote?: string;
  ctaLabel?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  inquirySubject: string;
}

export interface OperationsCategory {
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  relatedProjectSlug?: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}
