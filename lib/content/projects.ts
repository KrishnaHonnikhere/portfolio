import type { ProjectSummary } from "./types"

export const projects: readonly ProjectSummary[] = [
  {
    slug: "sentio-bot",
    title: "Sentio Bot",
    specialty: "Retrieval-Augmented Generation",
    description: "A support assistant that retrieves from a domain knowledge base to ground its answers.",
    stack: ["RAG", "Retrieval evaluation", "Prompt engineering"],
    image: { src: "/projects/project-sentio.jpg", alt: "" },
  },
  {
    slug: "procurement-price-intelligence",
    title: "AI Procurement Price Intelligence",
    specialty: "Applied Machine Learning",
    description: "A procurement price estimator that pairs a Random Forest model trained on supply chain records with MCP-connected market signals.",
    stack: ["Random Forest", "scikit-learn", "MCP"],
    image: { src: "/projects/project-procurement.jpg", alt: "" },
  },
  {
    slug: "oci-prompt-playground",
    title: "OCI Prompt Playground",
    specialty: "Generative AI Tooling",
    description: "An interface for trying prompts, changing model settings, and inspecting responses from OCI Generative AI.",
    stack: ["OCI Generative AI", "Python", "Prompt engineering"],
    image: { src: "/projects/project-oci.jpg", alt: "" },
  },
  {
    slug: "mirage",
    title: "Mirage",
    specialty: "Adversarial ML Research",
    description: "A team prototype exploring image perturbations, visual fidelity, and records of digital ownership.",
    stack: ["PyTorch", "OpenCV", "IPFS"],
    image: { src: "/projects/project-mirage.jpg", alt: "" },
  },
]
