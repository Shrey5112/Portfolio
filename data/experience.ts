import { ExperienceItem } from "@/types";

export const experienceData: ExperienceItem[] = [
  {
    position: "Jr. Software Developer",
    company: "Technostacks Infotech",
    companyUrl: "https://technostacks.com",
    duration: "October 2025 — Present",
    location: "Ahmedabad, Gujarat, India",
    description:
      "Engineering full-stack web applications and robust enterprise solutions across Next.js, React, NestJS, TypeScript, and PostgreSQL. Contributing to core production systems including the multimedia Community App, RD Brothers, Techno CRM, and Bajel Projects.",
    achievements: [
      "Engineered frontend features and media upload pipeline for the Community App, enabling users to create multimedia posts with up to 10 images and PDF document attachments.",
      "Contributed to RD Brothers real estate management system, developing key modules for properties, client enquiries, and broker transactions.",
      "Spearheaded key enhancements on Techno CRM, engineering the dedicated Agreement Module that seamlessly links contracts with properties and active client enquiries.",
      "Contributed to Bajel Projects enterprise infrastructure platform, optimizing tracking workflows, asset allocations, and technical documentation.",
      "Leveraged Prisma ORM, Zustand, TanStack React Query, Redis caching, AWS, Cloudinary, and Backblaze to deliver responsive, type-safe full-stack workflows.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Zustand",
      "React Query",
      "Redis",
      "AWS",
      "Cloudinary",
      "Backblaze",
    ],
    current: true,
  },
  {
    position: "Software Developer Trainee",
    company: "Technostacks Infotech",
    companyUrl: "https://technostacks.com",
    duration: "July 2025 — September 2025",
    location: "Ahmedabad, Gujarat, India",
    description:
      "Completed intensive hands-on software development training on full-stack architecture, React component models, backend REST APIs with Node.js/NestJS, state management, and enterprise engineering workflows.",
    achievements: [
      "Mastered production frontend architectures using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Built and tested RESTful APIs with Node.js, Express, and NestJS connecting to PostgreSQL relational databases.",
      "Developed interactive prototypes and state management flows with Zustand and React Query.",
      "Successfully transitioned from trainee to Jr. Software Developer through outstanding project contributions.",
    ],
    technologies: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Git",
    ],
    current: false,
  },
  {
    position: "Trainee",
    company: "QSpiders",
    duration: "June 2024 — July 2024",
    location: "India",
    description:
      "Completed practical training in SDLC, Object-Oriented Programming, web technologies, Java, and SQL through rigorous project-based learning.",
    achievements: [
      "Completed practical training in SDLC, Object-Oriented Programming, web technologies, Java, and SQL.",
      "Implemented object-oriented principles, modular architecture, and algorithm patterns in Java.",
      "Designed and queried relational databases using SQL with emphasis on schema integrity and query efficiency.",
    ],
    technologies: ["Java", "SQL", "SDLC", "OOP", "JavaScript", "HTML5", "CSS3"],
    current: false,
  },
];
