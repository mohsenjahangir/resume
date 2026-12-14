export type Role = {
  period: string;
  title: string;
  company: string;
  bullets: string[];
  tags: string[];
};

export const roles: Role[] = [
  {
    period: "APR 2024 — MAY 2026",
    title: "Frontend Developer",
    company: "Sina Idea Graph",
    bullets: [
      "Developed scalable web applications with Next.js, TypeScript, App Router, and server-side rendering.",
      "Implemented client and server state patterns using Redux Toolkit, Zustand, and TanStack Query.",
      "Built reusable responsive interfaces and contributed to UX improvements associated with a 25% increase in user engagement.",
    ],
    tags: ["Next.js", "TypeScript", "Redux Toolkit", "Zustand", "TanStack Query"],
  },
  {
    period: "JUL 2021 — APR 2024",
    title: "Frontend Developer",
    company: "Finetel",
    bullets: [
      "Developed web application features with React, Next.js, and TypeScript.",
      "Integrated RESTful APIs and GraphQL services into frontend applications.",
      "Contributed to performance improvements that reduced page load time by approximately 30%.",
    ],
    tags: ["React", "Next.js", "GraphQL", "REST APIs", "Material UI"],
  },
];

export const education = [
  { period: "2023 — PRESENT", lines: ["Master's Degree · International Law"], detail: "Payame Noor University" },
  { period: "2017 — 2020", lines: ["Bachelor's Degree · Information Technology"], detail: "Islamic Azad University" },
  { period: "LANGUAGES", lines: ["Azerbaijani · Native", "English · Professional working proficiency"], detail: "" },
];

export const skillGroups = [
  { title: "Core", items: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "HTML5", "CSS3"] },
  { title: "State & Data", items: ["Redux Toolkit", "Zustand", "Context API", "TanStack Query", "REST APIs", "GraphQL", "Axios"] },
  { title: "UI Engineering", items: ["Tailwind CSS", "Material UI", "Chakra UI", "Responsive Design", "Accessibility"] },
  { title: "Tools & Workflow", items: ["Git", "GitHub", "Vite", "Webpack", "ESLint", "Agile / Scrum", "Code Review"] },
];
