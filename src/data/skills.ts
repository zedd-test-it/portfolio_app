import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "HTML / CSS", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "JavaScript", level: 90 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "Python", level: 70 },
      { name: "PostgreSQL", level: 65 },
      { name: "REST API", level: 80 },
      { name: "GraphQL", level: 60 },
    ],
  },
  {
    category: "Tools & Others",
    skills: [
      { name: "Git / GitHub", level: 85 },
      { name: "Figma", level: 80 },
      { name: "Docker", level: 60 },
      { name: "AWS", level: 55 },
      { name: "CI/CD", level: 65 },
    ],
  },
];
