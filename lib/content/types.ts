export interface LinkItem {
  label: string
  href: string
}

export interface ContentNote {
  text?: string
  todo?: string
}

export interface PageContent {
  title: string
  description: string
}

export interface Profile {
  name: string
  role: string
  company: string
  location: string
  headline: string
  summary: string
  email: string
  links: readonly LinkItem[]
  portrait: { src: string; width: number; height: number }
}

export interface ProductionProject {
  name: string
  contribution: string
  outcome: ContentNote
}

export interface Position {
  role: string
  start: string
  end?: string
  summary: string
}

export interface Experience {
  company: string
  location: string
  positions: readonly Position[]
  production: readonly ProductionProject[]
}

export interface Education {
  degree: string
  institution: string
  cgpa: string
  graduation: ContentNote
}

export interface SkillGroup {
  name: string
  skills: readonly string[]
}

export interface WritingEntry {
  slug: string
  title: string
  publication: string
  description: string
  link?: LinkItem
  todo?: string
}

export interface Credential {
  slug: string
  title: string
  issuer: string
  category: "Specialization" | "Professional certification" | "Training" | "Job simulation"
  description: string
  image: { src: string; width: number; height: number }
}

export type ProjectSlug = "sentio-bot" | "procurement-price-intelligence" | "oci-prompt-playground" | "mirage"

export interface ProjectSummary {
  slug: ProjectSlug
  title: string
  specialty: string
  description: string
  stack: readonly string[]
  image: { src: string; alt: string }
}

export interface ArchitectureFlow {
  label: string
  steps: readonly string[]
}

export interface Decision extends ContentNote {
  label: string
}

export interface CaseStudy {
  problem: readonly string[]
  architecture: {
    description: string
    flows: readonly ArchitectureFlow[]
    todo?: string
  }
  decisions: readonly Decision[]
  evaluation: {
    dataset: ContentNote
    metrics: ContentNote
    method: ContentNote
    results: ContentNote
    evidence?: readonly LinkItem[]
  }
  outcome: ContentNote
  limitations: ContentNote
  next: readonly string[]
  links: readonly LinkItem[]
  linksTodo?: string
}
