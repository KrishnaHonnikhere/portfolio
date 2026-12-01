import type { PageContent, Profile } from "./types"

export const profile: Profile = {
  name: "Krishna H",
  role: "AI Engineer",
  company: "Tatvaops",
  location: "Bengaluru, India",
  headline: "I take AI products from a business problem to a deployed, monitored service.",
  summary: "Retrieval, document analysis, and applied ML for logistics.",
  resumeSummary: "AI Engineer who takes products from loosely defined business problems to deployed, monitored services. As the sole engineer on AI products at an early-stage startup, I own design, implementation, deployment, and debugging end to end, with a focus on understanding why a model behaved the way it did.",
  email: "honnikherek.098@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/KrishnaHonnikhere" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/krishna-h-ai" },
  ],
  portrait: { src: "/krishna_professional.jpg", width: 2166, height: 1582 },
}

export const pages = {
  home: {
    title: "AI Engineer at Tatvaops",
  description: "Krishna H is an AI Engineer at Tatvaops, taking AI products from business problem to deployed, monitored service across retrieval, document analysis, and logistics.",
  },
  resume: {
    title: "Résumé",
    description: "Krishna H’s AI engineering résumé, including production work at Tatvaops, skills, education, certifications, and achievements.",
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

export const homeWorkDescription: string = "Case studies in retrieval, applied ML, and LLM observability."

export const resumeDocument: { pdf: string; downloadName: string } = {
  pdf: "/krishna_resume.pdf",
  downloadName: "Krishna_H_Resume.pdf",
}

export const aboutBio: readonly string[] = [
  "I’m an AI Engineer at Tatvaops, where I take loosely defined business problems through design, implementation, deployment, and debugging. I work across quotation analysis, fleet optimization, and property recommendations.",
  "I care about understanding why a model behaved the way it did. Here, I share the architecture, evaluation, and limitations behind my AI and applied ML projects.",
]
