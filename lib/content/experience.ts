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
      contribution: "Built AI-assisted fleet optimization workflows combining ML, LLMs, SAM-based object detection, and MCP API integrations; reached 90%+ vehicle space utilization.",
      outcome: {},
      href: "https://devconnect.withtatva.ai/",
    },
    {
      name: "QuoteComparator",
      contribution: "Developed a vision-language pipeline to extract vendor quotes into a structured Supabase schema, reducing manual processing time by approximately 40%.",
      outcome: {},
      href: "https://quotesense.withtatva.ai/login?returnTo=%2F",
    },
    {
      name: "PlaceIQ",
      contribution: "Developed a RAG-based property recommendation system for conversational retrieval and information extraction; automated deployments with GitHub Actions, Vercel, and Render.",
      outcome: {},
      href: "https://devplaceiq.withtatva.ai/",
    },
  ],
}

export const education: Education = {
  degree: "B.E. in Computer Science & Engineering",
  institution: "AMC Engineering College, Visvesvaraya Technological University (VTU)",
  cgpa: "9.01 / 10.0",
  graduation: { text: "Graduated 2022–2026" },
}

export const skillGroups: readonly SkillGroup[] = [
  { name: "LLM & GenAI", skills: ["LLMs", "RAG", "Agents", "LangChain", "LangGraph", "MCP", "Prompt engineering", "Vector databases", "Evals", "LLM observability"] },
  { name: "ML", skills: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "OpenCV", "Model evaluation"] },
  { name: "Engineering", skills: ["Python", "TypeScript", "SQL", "FastAPI", "REST APIs", "Supabase", "Pandas"] },
  { name: "Deployment", skills: ["Docker", "GitHub Actions", "CI/CD", "Vercel", "Render"] },
]

export const achievements: readonly string[] = [
  "Advanced through national rounds of Smart India Hackathon (SIH) and HackFest.",
  "Technical Coordinator and volunteer for HackZion v1.0.",
]
