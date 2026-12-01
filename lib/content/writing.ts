import type { WritingEntry } from "./types"

export const notes: readonly WritingEntry[] = [
  {
    slug: "agentic-gauntlet",
    title: "The Agentic Gauntlet",
    publication: "Hashnode",
    description: "An illustrated look at how a retrieval chatbot evolves into an agent that can take action.",
    link: {
      label: "Read article",
      href: "https://nexora-sentiobot.hashnode.dev/the-agentic-gauntlet-from-amnesia-to-autonomy-in-llm-chatbots",
    },
  },
  {
    slug: "ai-agent-memory",
    title: "Beyond the Context Window: Why AI Agents Need Memory",
    publication: "Hashnode",
    description: "An exploration of short-term, long-term, semantic, episodic, and procedural memory in AI agents.",
    todo: "Add the published Hashnode URL.",
  },
]

export const research: WritingEntry = {
  slug: "image-protection",
  title: "AI Image Protection Using Data Poisoning",
  publication: "Research paper",
  description: "A prototype study on image perturbations and ownership records, including the use of peak signal-to-noise ratio to measure visual fidelity.",
  link: { label: "Read research summary", href: "/research" },
}

export const researchDocument: { pdf: string; summary: readonly string[] } = {
  pdf: "/research_paper.pdf",
  summary: [
    "The paper explores a prototype for artists and other image owners concerned about unauthorized training on their work. It combines image perturbation and watermarking with storage and ownership records.",
    "The study uses peak signal-to-noise ratio (PSNR) to characterize differences between original and modified images. PSNR measures image fidelity. Whether perturbations alter downstream model behavior requires a separate evaluation.",
  ],
}
