import type { Credential } from "./types"

export const credentials: readonly Credential[] = [
  {
    slug: "coursera-rag",
    title: "Retrieval-Augmented Generation (RAG) Specialization",
    issuer: "DeepLearning.AI · Coursera",
    category: "Specialization",
    description: "Retrieval-augmented generation pipelines and vector search integrations.",
    image: { src: "/certificates/coursera.png", width: 1590, height: 1234 },
  },
  {
    slug: "oracle-genai",
    title: "OCI 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    category: "Professional certification",
    description: "Generative AI services and solution development on Oracle Cloud Infrastructure.",
    image: { src: "/certificates/Oracle.png", width: 1654, height: 1280 },
  },
  {
    slug: "zscaler-cloud-security",
    title: "Cloud Security",
    issuer: "Zscaler · EduSkills (AICTE)",
    category: "Training",
    description: "Cloud security and zero-trust fundamentals.",
    image: { src: "/certificates/Zscalar.png", width: 1230, height: 1740 },
  },
  {
    slug: "uipath-rpa",
    title: "RPA Developer Training",
    issuer: "UiPath",
    category: "Training",
    description: "Designing and implementing automated workflows.",
    image: { src: "/certificates/UI_path.png", width: 1124, height: 798 },
  },
  {
    slug: "jpmorgan-quantitative-research",
    title: "Quantitative Research Job Simulation",
    issuer: "J.P. Morgan",
    category: "Job simulation",
    description: "Practice in quantitative analysis and mathematical modeling.",
    image: { src: "/certificates/JPMorganChase&Co.png", width: 1692, height: 1198 },
  },
  {
    slug: "deloitte-stem",
    title: "STEM Job Simulation",
    issuer: "Deloitte",
    category: "Job simulation",
    description: "Applied STEM problem-solving in a professional services scenario.",
    image: { src: "/certificates/Deloitte.png", width: 1654, height: 1234 },
  },
]

export function getCredential(slug: string) {
  return credentials.find((credential) => credential.slug === slug)
}
