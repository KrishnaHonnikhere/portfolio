import type { Education, Experience, SkillGroup } from "./types"

export const experience: Experience = {
  company: "Tatvaops by EROEI Tech Pvt Ltd",
  location: "Bengaluru, India",
  positions: [
    {
      role: "AI Engineer",
      start: "2026-07",
      summary: "Build and deploy GenAI and applied ML systems for logistics, vision, and business workflows.",
    },
    {
      role: "AI/ML (GenAI) Intern",
      start: "2026-02",
      end: "2026-07",
      summary: "Contributed to applied ML and GenAI projects before joining the AI engineering team.",
    },
  ],
  production: [
    {
      name: "TatvaConnect",
      contribution: "Integrated ML for fleet planning and LLMs for conversational weight calculations. Deployed SAM for object detection and configured MCP integrations and GitHub Actions workflows.",
      outcome: { todo: "Confirm the workflow or operational outcome that can be shared publicly." },
    },
    {
      name: "Quotes-Comparison",
      contribution: "Built vision-language model workflows to extract and compare information from supplier quotations, with a Supabase pipeline and scheduled jobs.",
      outcome: { todo: "Confirm the measurement and baseline for any reduction in manual review time." },
    },
    {
      name: "Property Recommender",
      contribution: "Built a retrieval-augmented property recommendation assistant using small language models and vision-language models.",
      outcome: { todo: "Confirm the audience and how recommendation quality was assessed." },
    },
  ],
}

export const education: Education = {
  degree: "B.E. in Computer Science & Engineering",
  institution: "AMC Engineering College, Visvesvaraya Technological University (VTU)",
  cgpa: "9.01 / 10.0",
  graduation: { text: "Graduated", todo: "Add the graduation month and year." },
}

export const skillGroups: readonly SkillGroup[] = [
  { name: "LLM & GenAI", skills: ["RAG", "Agents", "MCP", "LangGraph", "Prompt engineering", "Evals"] },
  { name: "ML", skills: ["PyTorch", "scikit-learn", "Hugging Face", "OpenCV"] },
  { name: "Engineering", skills: ["Python", "TypeScript", "FastAPI", "SQL", "Supabase"] },
  { name: "Deployment", skills: ["Docker", "GitHub Actions", "Vercel", "Render"] },
]
