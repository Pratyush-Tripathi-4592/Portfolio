export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-systems",
    code: "SYS-01",
    title: "AI & Agentic Systems",
    subtitle: "Multi-agent orchestration, retrieval pipelines, and LLM workflows.",
    skills: [
      "Generative AI",
      "LLMs",
      "AI Agents",
      "Multi-Agent Systems",
      "RAG",
      "LangGraph",
      "CrewAI",
      "Prompt Engineering",
      "ChromaDB",
      "Embeddings",
    ],
  },
  {
    id: "product-engineering",
    code: "SYS-02",
    title: "Product & iOS Engineering",
    subtitle: "Native Apple platforms, cross-platform mobile, and modern web interfaces.",
    skills: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Xcode",
      "iOS SDK",
      "React",
      "HTML",
      "CSS",
      "Figma",
    ],
  },
  {
    id: "backend-engineering",
    code: "SYS-03",
    title: "Backend & Data Architecture",
    subtitle: "High-throughput APIs, relational modeling, and row-level security.",
    skills: [
      "Python",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "Supabase",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    id: "foundations-devops",
    code: "SYS-04",
    title: "Foundations, Cloud & DevOps",
    subtitle: "Core computer science, containerization, and automated delivery.",
    skills: [
      "DSA",
      "OOP",
      "System Design",
      "AWS",
      "Docker",
      "CI/CD",
      "Git",
      "GitHub API",
      "Linux",
      "Vagrant",
      "Unit Testing",
      "Agile",
    ],
  },
];

export const languagesList = ["Python", "Java", "C", "C++", "JavaScript", "Swift"];
