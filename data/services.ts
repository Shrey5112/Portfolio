import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Modern, responsive web applications built with Next.js, React, and TypeScript. Focused on high-speed rendering, fluid state management, and enterprise-grade maintainability.",
    icon: "Layout",
    deliverables: [
      "Custom Next.js App Router applications",
      "Interactive single-page and multi-page web apps",
      "Complex state management and form handling",
      "Seamless REST/GraphQL client integrations",
      "Full mobile responsiveness across all viewports",
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    description:
      "Scalable API architectures and robust backend services designed for throughput, resilience, security, and clear developer documentation.",
    icon: "Server",
    deliverables: [
      "RESTful API & microservice engineering",
      "Database schema design & migrations (PostgreSQL, MySQL)",
      "Secure authentication & authorization (OAuth, JWT, RBAC)",
      "Distributed caching layers with Redis",
      "Background worker queues and event streaming",
    ],
  },
  {
    id: "ui-ux-development",
    title: "UI / UX Development",
    description:
      "Clean, intuitive, and accessible digital user interfaces crafted with precision, consistent design tokens, and delightful micro-interactions.",
    icon: "Sparkles",
    deliverables: [
      "Design system & reusable component libraries",
      "Figma-to-code pixel-accurate implementation",
      "Fluid micro-animations with Motion",
      "Dark mode and multi-theme architecture",
      "WCAG 2.1 AA accessibility compliance",
    ],
  },
  {
    id: "performance-seo",
    title: "Performance & SEO",
    description:
      "Comprehensive optimization across web performance, Core Web Vitals, accessibility audits, and search engine discoverability.",
    icon: "Gauge",
    deliverables: [
      "Core Web Vitals audit and remediation (LCP, INP, CLS)",
      "Bundle size splitting and dynamic code loading",
      "Technical SEO markup, OpenGraph cards & sitemaps",
      "Database query profiling and cache tuning",
      "95+ Lighthouse score targets",
    ],
  },
];
