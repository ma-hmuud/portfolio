export type Project = {
  slug: string;
  title: string;
  tag: string;
  role: string;
  timeframe: string;
  description: string;
  summaryLine: string;
  architectureFlow: string[];
  bullets: string[];
  github: string;
  live: string;
  image: string;
  year: string;
  featured: boolean;
  stack: string[];
  caseStudy: {
    challenge: string;
    solution: string;
    metrics: { label: string; value: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "skillflow",
    title: "SkillFlow",
    tag: "Full-Stack · GraphQL & React Flow",
    role: "Full-Stack Developer (Graduation Project)",
    timeframe: "Jan 2026 – Jun 2026",
    description:
      "Full-stack web app and GraphQL gateway powering an interactive learning roadmap platform built alongside the team's RAG service.",
    summaryLine: "React, Vite, React Flow, NestJS, GraphQL, Drizzle, PostgreSQL.",
    architectureFlow: [
      "React Flow UI",
      "NestJS GraphQL Gateway",
      "Team RAG Service",
      "Drizzle + PostgreSQL",
    ],
    bullets: [
      "Collaborated on frontend and backend development, connecting a React/Vite client to a NestJS (Fastify, Mercurius GraphQL) API gateway.",
      "Built the API integration layer connecting the GraphQL gateway to the team's Python FastAPI RAG service for roadmap generation, quizzes, and remedial flows.",
      "Implemented the interactive DAG roadmap canvas with React Flow, Better Auth authentication, and Drizzle ORM/PostgreSQL user progress storage.",
    ],
    github: "https://github.com/seif3113/skillFlow",
    live: "https://skillflow-web-nu.vercel.app",
    image: "/projects/skillflow.png",
    year: "2026",
    featured: true,
    stack: [
      "React",
      "Vite",
      "React Flow",
      "NestJS",
      "GraphQL",
      "Drizzle ORM",
      "PostgreSQL",
      "Better Auth",
    ],
    caseStudy: {
      challenge:
        "The team needed a responsive, interactive roadmap interface and a clean API gateway capable of coordinating user authentication, persistent progress tracking, and multi-step requests to a separate backend RAG service.",
      solution:
        "Built the full-stack product layer: an interactive React Flow canvas in Vite/React, a NestJS GraphQL gateway (Fastify + Mercurius) bridging client requests with the team's FastAPI service, and Better Auth + Drizzle ORM/PostgreSQL for persistent user roadmaps and quiz state.",
      metrics: [
        { label: "Role", value: "Full-Stack" },
        { label: "Gateway", value: "NestJS GQL" },
        { label: "Canvas", value: "React Flow" },
      ],
    },
  },
  {
    slug: "graphora",
    title: "Graphora",
    tag: "Monorepo · Graph Visualization",
    role: "Full-Stack Developer",
    timeframe: "Apr 2026 – Jun 2026",
    description:
      "Full-stack graph visualization monorepo combining Next.js, NestJS GraphQL, Redis/BullMQ queues, and Python compute workers.",
    summaryLine: "Next.js, NestJS, GraphQL, Prisma, BullMQ, Redis, AWS S3.",
    architectureFlow: [
      "Next.js + WebGL",
      "NestJS GraphQL",
      "Redis / BullMQ",
      "Python Workers + S3",
    ],
    bullets: [
      "Architected a full-stack graph visualization monorepo using Next.js, NestJS (GraphQL), Prisma ORM, and PostgreSQL.",
      "Orchestrated background computation workers (NetworkX, NumPy) via Redis-backed BullMQ queues so heavy graph processing stays off the API thread.",
      "Integrated AWS S3 dataset storage and Better Auth authentication across apps.",
    ],
    github: "https://github.com/ma-hmuud/graphora",
    live: "https://graphora-visualizer.vercel.app",
    image: "/projects/graphora.png",
    year: "2026",
    featured: true,
    stack: [
      "Next.js",
      "NestJS",
      "GraphQL",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "AWS S3",
      "Python",
    ],
    caseStudy: {
      challenge:
        "Processing and visualizing large graph datasets directly inside a web server blocks request threads and degrades responsiveness.",
      solution:
        "Separated web rendering (Next.js + React Force Graph) from heavy graph computation by queuing jobs through BullMQ and Redis to dedicated Python workers, while persisting dataset metadata in PostgreSQL via Prisma and files in AWS S3.",
      metrics: [
        { label: "Architecture", value: "Monorepo" },
        { label: "Queue", value: "BullMQ" },
        { label: "Rendering", value: "WebGL" },
      ],
    },
  },
  {
    slug: "swiftshift",
    title: "Swift Shift",
    tag: "Type-Safe SaaS · Scheduling",
    role: "Full-Stack Developer",
    timeframe: "Feb 2026 – Apr 2026",
    description:
      "Employee scheduling platform with role-based workflows, availability tracking, and interactive calendar management.",
    summaryLine: "Next.js, tRPC, Drizzle ORM, PostgreSQL, FullCalendar, Better Auth.",
    architectureFlow: [
      "Next.js + FullCalendar",
      "tRPC + Zod",
      "Better Auth RBAC",
      "Drizzle + PostgreSQL",
    ],
    bullets: [
      "Built end-to-end type-safe APIs using tRPC and TanStack Query connected to PostgreSQL via Drizzle ORM.",
      "Implemented role-based manager and employee workflows for community onboarding, shift creation, availability, and shift request approvals.",
      "Created responsive calendar interfaces using FullCalendar and Radix UI.",
    ],
    github: "https://github.com/ma-hmuud/swiftshift-scheduler",
    live: "https://swiftshift-scheduler.vercel.app/",
    image: "/projects/swiftshift.png",
    year: "2026",
    featured: true,
    stack: [
      "Next.js",
      "tRPC",
      "TanStack Query",
      "Drizzle ORM",
      "PostgreSQL",
      "Better Auth",
      "FullCalendar",
    ],
    caseStudy: {
      challenge:
        "Coordinating employee availability, overlapping shifts, and manager approvals manually creates scheduling conflicts and administrative overhead.",
      solution:
        "Built a type-safe scheduling system using tRPC, Zod, and Drizzle ORM with role-gated Better Auth sessions and interactive FullCalendar views for managers and employees.",
      metrics: [
        { label: "API Layer", value: "tRPC" },
        { label: "ORM", value: "Drizzle" },
        { label: "Database", value: "PostgreSQL" },
      ],
    },
  },
  {
    slug: "shafei",
    title: "Shafei Vehicle Management",
    tag: "Freelance · Production Backend",
    role: "Software Developer (Freelance)",
    timeframe: "Apr 2025 – Aug 2025",
    description:
      "Production vehicle management platform with Redis-cached Express 5 APIs, automated email/WhatsApp alerts, and S3 storage.",
    summaryLine: "Next.js 15, Express.js 5, Drizzle ORM, PostgreSQL, Redis, AWS S3.",
    architectureFlow: [
      "Next.js 15 Client",
      "Express 5 + Redis",
      "AWS S3 + SendGrid",
      "Wasender + Postgres",
    ],
    bullets: [
      "Architected RESTful APIs with Express.js 5, PostgreSQL, Redis, and Drizzle ORM across 10+ vehicle, user, and notification schemas.",
      "Integrated AWS S3 for document storage, SendGrid for transactional emails, and Wasender for automated WhatsApp notifications.",
      "Collaborated on the Next.js 15 / React 19 frontend, improving page load time by 40%.",
    ],
    github: "#",
    live: "https://shafei.vercel.app/",
    image: "/projects/shafei.webp",
    year: "2025",
    featured: false,
    stack: [
      "Next.js 15",
      "Express.js 5",
      "Drizzle ORM",
      "PostgreSQL",
      "Redis",
      "AWS S3",
      "SendGrid",
    ],
    caseStudy: {
      challenge:
        "Tracking fleet documents, maintenance logs, and allocations in spreadsheets led to missed expiry alerts and slow operational lookups.",
      solution:
        "Built a Turborepo full-stack platform pairing Express 5 + PostgreSQL + Redis caching with AWS S3 presigned storage, SendGrid/Wasender alerts, and a faster Next.js 15 dashboard.",
      metrics: [
        { label: "Load Time", value: "-40%" },
        { label: "Schemas", value: "10+" },
        { label: "Storage", value: "AWS S3" },
      ],
    },
  },
];
