import type { SkillCategory } from "./types";

export const skillCategories: SkillCategory[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    description: "Semantic markup, component architecture, and responsive UI engineering.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "database",
    index: "02",
    title: "Database",
    description: "Normalized schema modeling, relational queries, and data integrity.",
    skills: ["MySQL"],
  },
  {
    id: "ai-automation",
    index: "03",
    title: "AI & Automation",
    description: "Prompt engineering, structured LLM pipelines, and task orchestration.",
    skills: ["AI", "Automation", "Claude", "Gemini"],
  },
  {
    id: "design-creative",
    index: "04",
    title: "Design & Creative",
    description: "Interface wireframing, grid systems, and clean visual communication.",
    skills: ["Figma", "Canva"],
  },
];
