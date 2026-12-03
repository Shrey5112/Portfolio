import { EducationItem, CertificationItem } from "@/types";

export const educationData: EducationItem[] = [
  {
    degree: "B.Tech in Information and Communication Technology",
    institution: "Pandit Deendayal Energy University (PDEU)",
    location: "Gujarat, India",
    duration: "2021 — 2025",
    grade: "CGPA: 8.89 / 10",
    description:
      "Comprehensive engineering curriculum covering full-stack software development, database systems, object-oriented system design, and communication architectures.",
    highlights: [
      "Graduating with high distinction (CGPA 8.89/10)",
      "Core coursework: Data Structures & Algorithms, Database Management Systems, Object-Oriented Programming, Computer Networks, and Web Application Engineering",
      "Applied academic foundations to industry-grade full-stack web and CRM systems",
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Build a Custom E-Commerce Site in React + JavaScript Basics",
    issuer: "Udemy",
    issueDate: "February 2024",
    skills: ["React.js", "JavaScript (ES6+)", "State Management", "E-Commerce Architecture", "Responsive Design"],
  },
  {
    title: "Complete JavaScript with HTML5 and CSS3: From Zero to Expert",
    issuer: "Udemy",
    issueDate: "February 2024",
    skills: ["Modern JavaScript", "HTML5 Semantic Web", "CSS3 Flexbox & Grid", "Async / Await", "DOM Manipulation"],
  },
];
