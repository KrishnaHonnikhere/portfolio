import type { ProjectSummary } from "./types"

export const projectRepos = {
  sentio: "https://github.com/KrishnaHonnikhere/sentiobot-rag-assistant",
  procurement: "https://github.com/KrishnaHonnikhere/AI-Procurement-Price-Intelligence-Platform",
  amazonHelp: "https://github.com/KrishnaHonnikhere/amazonhelp-llm-observability",
  mirage: "https://github.com/KrishnaHonnikhere/Mirage",
} as const

export const projects: readonly ProjectSummary[] = [
  {
    slug: "amazonhelp-llm-observability",
    title: "AmazonHelp LLM Observability",
    specialty: "LLM Observability & Evaluation",
    description: "A customer-support prototype that shows how each request is classified, routed, and answered, with a trace for every step that runs.",
    stack: ["FastAPI", "RAG", "LLM evaluation"],
    image: { src: "/projects/amazonhelp-trace.webp", alt: "AmazonHelp return-policy request and execution trace with a latency warning" },
    links: [
      { label: "Live demo", href: "https://ai-observability-phi.vercel.app/" },
      { label: "GitHub", href: projectRepos.amazonHelp },
    ],
  },
  {
    slug: "sentio-bot",
    title: "Sentio Bot",
    specialty: "Retrieval-Augmented Generation",
    description: "A support assistant that retrieves from a domain knowledge base to ground its answers.",
    stack: ["RAG", "Retrieval evaluation", "Prompt engineering"],
    image: { src: "/projects/sentio-retrieval.webp", alt: "" },
    links: [
      { label: "GitHub", href: projectRepos.sentio },
      { label: "Related write-up", href: "https://nexora-sentiobot.hashnode.dev/the-agentic-gauntlet-from-amnesia-to-autonomy-in-llm-chatbots" },
    ],
  },
  {
    slug: "procurement-price-intelligence",
    title: "AI Procurement Price Intelligence",
    specialty: "Applied Machine Learning",
    description: "A procurement price estimator that pairs a Random Forest model trained on supply chain records with MCP-connected market signals.",
    stack: ["Random Forest", "scikit-learn", "MCP"],
    image: { src: "/projects/procurement-workspace.webp", alt: "Procurement Intelligence Module purchasing workspace" },
    links: [
      { label: "Live demo", href: "https://supply-chain-price-prediction.vercel.app/" },
      { label: "GitHub", href: projectRepos.procurement },
    ],
  },
  {
    slug: "mirage",
    title: "Mirage",
    specialty: "Adversarial ML Research",
    description: "A team prototype exploring image perturbations, visual fidelity, and records of digital ownership.",
    stack: ["PyTorch", "OpenCV", "IPFS"],
    image: { src: "/projects/mirage-research.webp", alt: "Original and watermarked image examples from Mirage" },
    links: [
      { label: "Video demo", href: "https://www.youtube.com/watch?v=Wr8zyiau6_U" },
      { label: "GitHub", href: projectRepos.mirage },
    ],
  },
]
