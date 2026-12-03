export interface Project {
  title: string;
  slug: string;
  description: string;
  category: "Full Stack" | "Frontend" | "AI / Cloud" | "Backend" | string;
  technologies: string[];
  image: string;
  github?: string;
  live?: string;
  featured?: boolean;
  problem?: string;
  solution?: string;
  features?: string[];
  architecture?: string[];
  challenges?: string[];
  outcomes?: string[];
}

export interface ExperienceItem {
  position: string;
  company: string;
  companyUrl?: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  current?: boolean;
}

export interface Skill {
  name: string;
  iconName?: string;
  category: string;
  proficiency?: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface StatItem {
  value: string;
  label: string;
  sublabel?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  username: string;
}

export interface ProfileData {
  name: string;
  role: string;
  headline: string;
  subheading: string;
  location: string;
  email: string;
  bio: string[];
  approach: string;
  philosophy: string;
  availability: {
    status: string;
    isAvailable: boolean;
  };
  stats: StatItem[];
  socialLinks: SocialLink[];
  resumeUrl: string;
  avatarUrl: string;
}

export interface PinnedRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  topics: string[];
}

export interface GithubStats {
  username: string;
  profileUrl: string;
  totalRepos: number;
  totalStars: number;
  totalCommitsThisYear: number;
  longestStreakDays: number;
  pinnedRepos: PinnedRepo[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
  description?: string;
  highlights?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  skills: string[];
}

