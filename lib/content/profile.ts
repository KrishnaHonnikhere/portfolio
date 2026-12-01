import type { PageContent, Profile } from "./types"

export const profile: Profile = {
  name: "Krishna H",
  role: "AI Engineer",
  company: "Tatvaops",
  location: "Bengaluru, India",
  headline: "I build AI systems for production.",
  summary: "Retrieval assistants, document analysis pipelines, and applied ML for logistics.",
  email: "honnikherek.098@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Hkrish098" },
    { label: "LinkedIn", href: "https://linkedin.com/in/krishna-h-AIML" },
  ],
  portrait: { src: "/krishna_professional.jpg", width: 2166, height: 1582 },
}

export const pages = {
  home: {
    title: "AI Engineer at Tatvaops",
    description: "Krishna H builds production GenAI and applied ML systems across retrieval, document analysis, and logistics. Explore project case studies, experience, and writing.",
  },
  about: {
    title: "About",
    description: "About Krishna H, an AI Engineer at Tatvaops working on retrieval, vision, and applied machine learning systems.",
  },
  resume: {
    title: "Résumé",
    description: "Krishna H’s AI engineering résumé, including production work at Tatvaops, selected ML projects, skills, education, and certifications.",
  },
  notes: {
    title: "Writing",
    description: "Technical writing by Krishna H on retrieval, AI agents, and applied machine learning.",
  },
  research: {
    title: "AI Image Protection Using Data Poisoning",
    description: "A research paper on adversarial image protection, ownership records, and visual fidelity in the Mirage prototype.",
  },
  certifications: {
    title: "Certifications",
    description: "Krishna H’s credentials in retrieval-augmented generation, Oracle Cloud Infrastructure Generative AI, and related training.",
  },
} satisfies Record<string, PageContent>

export const homeWorkDescription: string = "Case studies in retrieval, applied ML, and GenAI tooling."

export const resumeDocument: { pdf: string; downloadName: string } = {
  pdf: "/krishna_resume.pdf",
  downloadName: "Krishna_H_Resume.pdf",
}

export const aboutBio: readonly string[] = [
  "I’m an AI Engineer at Tatvaops in Bengaluru. I started there as a GenAI intern and now build and deploy AI systems for logistics, quotation analysis, and property recommendations.",
  "My work spans retrieval-augmented generation, vision, and applied ML. I use this portfolio to document the architecture, evaluation, and limits of my projects.",
]
