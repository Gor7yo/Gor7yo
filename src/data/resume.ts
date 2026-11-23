// Source of truth: Gor_Serobyan_CV.pdf. Keep this file in sync with the CV —
// nothing on the site should claim more than the CV does.

export const profile = {
  name: "Gor Serobyan",
  role: "Fullstack Developer",
  stack: "React / Node.js / TypeScript",
  location: "Ararat, Armenia",
  relocation: "Open to relocation",
  email: "gorseroban85@gmail.com",
  phone: "+374 94 111 572",
  github: "https://github.com/Gor7yo",
  githubHandle: "Gor7yo",
  repo: "https://github.com/Gor7yo/Gor7yo",
  siteUrl: "https://gor7yo.vercel.app",
  cv: {
    href: "/Gor_Serobyan_CV.pdf",
    fileName: "Gor_Serobyan_CV.pdf",
  },
  status: "Open to work · available within one month",
  summary: [
    "Fullstack developer with 3+ years of commercial freelance experience building web applications end-to-end, from requirements and architecture to production deployment.",
    "Strong in React/Next.js and TypeScript on the frontend and Node.js/NestJS with PostgreSQL on the backend. Used to owning projects solo, communicating directly with clients and delivering on deadlines.",
    "Looking to join a product team where I can grow and take ownership of meaningful features.",
  ],
  heroLine:
    "I build web applications end-to-end — from requirements and architecture to production deployment. React and Next.js on the front, Node.js, NestJS and PostgreSQL on the back.",
};

export const highlights = [
  {
    prefix: "",
    value: "3+",
    label: "years of commercial freelance work",
  },
  {
    prefix: "",
    value: "20%+",
    label: "backend workload growth absorbed with no extra server cost",
  },
  {
    prefix: "up to",
    value: "30%",
    label: "less manual work for clients through data-flow automation",
  },
  {
    prefix: "up to",
    value: "20%",
    label: "frontend performance gain, with page load time cut by up to 15%",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Redux",
      "MobX",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "REST API design",
      "JWT authentication",
      "WebRTC",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "DevOps & Tools",
    items: ["Docker", "CI/CD", "Git"],
  },
];

// Pulled from the READMEs / package.json of the repositories shown in Projects.
export const alsoUsed = [
  "Prisma",
  "Redis",
  "BullMQ",
  "Socket.IO",
  "LiveKit",
  "TanStack Query",
  "Zustand",
  "Zod",
  "Telegram Mini Apps",
  "Jest",
  "Vitest",
  "Playwright",
  "Turborepo",
  "GitHub Actions",
];

export const experience = [
  {
    company: "Upwork (freelance)",
    role: "Fullstack Developer",
    period: "Mar 2024 — Present",
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Docker",
    ],
    points: [
      "Delivered multiple fullstack web applications from scratch as a solo developer, owning architecture, implementation and production deployment.",
      "Designed and built REST APIs, backend services and integrations with third-party APIs and platforms.",
      "Designed database schemas and implemented secure JWT-based authentication and automated data-processing pipelines.",
      "Refactored a legacy backend to handle 20%+ workload growth without architectural overhaul or additional server costs.",
      "Optimized database queries and frontend-backend communication, reducing API latency in existing applications.",
      "Automated repetitive data workflows, cutting clients' manual effort by up to 30%.",
      "Advised clients on cost-effective, scalable technical solutions and diagnosed and fixed critical production bugs across the stack.",
    ],
  },
  {
    company: "Kwork (freelance)",
    role: "Frontend Developer",
    period: "Jan 2023 — Mar 2025",
    stack: ["JavaScript", "TypeScript", "React", "Redux", "HTML/CSS", "REST API"],
    points: [
      "Built frontend applications from scratch, turning client requirements and designs into responsive, production-ready interfaces.",
      "Developed a library of reusable UI components, speeding up project delivery by 10–20%.",
      "Integrated REST APIs and third-party services with reliable client-side data flow and error handling.",
      "Improved frontend performance by up to 20% and reduced page load time by up to 15% by eliminating redundant API requests and optimizing rendering and resource loading.",
      "Managed projects end-to-end: requirements gathering, development, testing, deployment and handover.",
    ],
  },
];

export const education = {
  place: "Elbakyan",
  program: "Frontend Development Course",
  period: "Mar 2025 — Jan 2026",
  stack: ["HTML", "CSS", "JavaScript", "React"],
};

export const languages = [
  { lang: "Armenian", level: "Native" },
  { lang: "Russian", level: "Fluent" },
  { lang: "English", level: "Professional working proficiency" },
];
