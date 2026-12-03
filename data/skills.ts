import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Modern, component-driven UI architecture with responsive designs, animations, and top-tier accessibility.",
    skills: [
      { name: "React", category: "Frontend", proficiency: 95 },
      { name: "Next.js", category: "Frontend", proficiency: 92 },
      { name: "TypeScript", category: "Frontend", proficiency: 90 },
      { name: "JavaScript (ES6+)", category: "Frontend", proficiency: 94 },
      { name: "Tailwind CSS", category: "Frontend", proficiency: 95 },
      { name: "HTML5 & Semantic Markup", category: "Frontend", proficiency: 96 },
      { name: "CSS3 & Modern Layouts", category: "Frontend", proficiency: 92 },
      { name: "Motion & Micro-interactions", category: "Frontend", proficiency: 88 },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Scalable server architectures, performant REST/GraphQL APIs, and resilient microservice patterns.",
    skills: [
      { name: "Node.js", category: "Backend", proficiency: 90 },
      { name: "Express.js", category: "Backend", proficiency: 88 },
      { name: "RESTful API Design", category: "Backend", proficiency: 94 },
      { name: "Authentication & OAuth (JWT/Session)", category: "Backend", proficiency: 86 },
      { name: "Microservices Architecture", category: "Backend", proficiency: 82 },
      { name: "WebSockets & Real-time", category: "Backend", proficiency: 84 },
      { name: "System Architecture", category: "Backend", proficiency: 85 },
      { name: "Zod & Data Validation", category: "Backend", proficiency: 90 },
    ],
  },
  {
    id: "database",
    title: "Database & Storage",
    description: "Relational modeling, distributed caches, query optimization, and structured persistence layers.",
    skills: [
      { name: "PostgreSQL", category: "Database", proficiency: 88 },
      { name: "Redis (Caching & Queues)", category: "Database", proficiency: 85 },
      { name: "MongoDB", category: "Database", proficiency: 84 },
      { name: "MySQL", category: "Database", proficiency: 80 },
      { name: "Prisma ORM", category: "Database", proficiency: 90 },
      { name: "Database Indexing & Tuning", category: "Database", proficiency: 82 },
    ],
  },
  {
    id: "devops",
    title: "DevOps, Cloud & Tools",
    description: "Containerization, automated deployment pipelines, cloud hosting, and robust developer workflows.",
    skills: [
      { name: "Git & GitHub Workflows", category: "DevOps", proficiency: 95 },
      { name: "Docker & Containerization", category: "DevOps", proficiency: 84 },
      { name: "CI / CD Pipelines (GitHub Actions)", category: "DevOps", proficiency: 85 },
      { name: "Linux Server Administration", category: "DevOps", proficiency: 82 },
      { name: "Vercel & AWS Deployments", category: "DevOps", proficiency: 88 },
      { name: "Performance Profiling (Lighthouse)", category: "DevOps", proficiency: 90 },
    ],
  },
];
