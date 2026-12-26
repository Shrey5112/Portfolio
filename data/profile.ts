import { ProfileData } from "@/types";

export const profileData: ProfileData = {
  name: "Shrey Shah",
  role: "Software Developer",
  headline: "Software Developer at Technostacks Infotech building modern web apps with Next.js, React, NestJS & PostgreSQL.",
  subheading:
    "Full-Stack Engineer at Technostacks Infotech in Ahmedabad, Gujarat. Experienced in building the multimedia Community App, RD Brothers, Techno CRM (Agreement module), and Bajel Projects alongside active open-source GitHub projects.",
  location: "Ahmedabad, Gujarat, India · Technostacks Infotech",
  email: "shahshrey5112@gmail.com",
  bio: [
    "I am a Software Developer at Technostacks Infotech in Ahmedabad, Gujarat, holding a solid computer engineering foundation from Pandit Deendayal Energy University (PDEU) with an 8.89/10 CGPA.",
    "At Technostacks Infotech, I started as a Software Developer Trainee (July 2025 – September 2025) and advanced to Software Developer (October 2025 – Present). I contribute actively to core production platforms including the multimedia Community App (supporting post creation, multi-image uploads up to 10 files, and PDF document attachments), RD Brothers real estate management, the modernized Techno CRM (specialized Agreement module connecting properties and client enquiries), and Bajel Projects.",
    "My hands-on technical stack spans Next.js, React.js, NestJS, TypeScript, PostgreSQL, Prisma ORM, Tailwind CSS, Zustand, TanStack React Query, Redis, AWS, Cloudinary, and Backblaze.",
  ],
  approach:
    "I engineer products with precision: understanding business workflows, structuring type-safe database schemas with Prisma and PostgreSQL, and building responsive, delightful frontend interfaces with Next.js and Tailwind CSS.",
  philosophy:
    "Quality software is born from solid fundamentals, clean component architecture, and continuous learning—from core data structures to modern full-stack frameworks.",
  availability: {
    status: "Software Developer @ Technostacks",
    isAvailable: true,
  },
  stats: [
    {
      value: "8.89",
      label: "B.Tech CGPA",
      sublabel: "Pandit Deendayal Energy University (2021–2025)",
    },
    {
      value: "5+",
      label: "Company Platforms",
      sublabel: "Community App, Techno CRM, RD Brothers, Bajel & BrainKey",
    },
    {
      value: "Technostacks",
      label: "Current Company",
      sublabel: "Ahmedabad, Gujarat (Trainee → Software Developer)",
    },
    {
      value: "25+",
      label: "GitHub Repositories",
      sublabel: "Active open-source projects (@Shrey5112)",
    },
  ],
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/Shrey5112",
      icon: "Github",
      username: "Shrey5112",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/shrey-shah-3a9638258/",
      icon: "Linkedin",
      username: "shrey-shah-3a9638258",
    },
    {
      platform: "Email",
      url: "mailto:shahshrey5112@gmail.com",
      icon: "Mail",
      username: "shahshrey5112@gmail.com",
    },
  ],
  resumeUrl: "/resume.pdf",
  avatarUrl: "/images/profile.png",
};
