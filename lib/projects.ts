export const projects = [
  {
    slug: "skillflow",
    title: "SkillFlow",
    description:
      "AI-powered learning platform generating personalized, DAG-structured learning roadmaps.",
    bullets: [
      "Collaborated on frontend and backend development, connecting a React/Vite client to a NestJS (Fastify, Mercurius GraphQL) API gateway.",
      "Built the API layer integrating the GraphQL gateway with the team's Python FastAPI RAG service, wiring up roadmap generation, quiz, and remedial-learning flows end-to-end.",
      "Implemented the interactive roadmap canvas with React Flow, alongside Better Auth authentication and Drizzle ORM/PostgreSQL for user and progress data.",
    ],
    github: "https://github.com/seif3113/skillFlow",
    live: "https://skillflow-web-nu.vercel.app",
    image: "/projects/skillflow.png",
    year: "2026",
    featured: true,
    stack: ["React", "Vite", "NestJS", "GraphQL", "Python", "Drizzle", "Better Auth"],
    caseStudy: {
      challenge:
        "Traditional learning platforms provide static, one-size-fits-all curricula. Students often struggle when they lack prerequisites, but platforms don't dynamically adapt to specific knowledge gaps.",
      solution:
        "Developed an AI-powered educational engine using RAG (Retrieval-Augmented Generation) to generate dynamic, DAG-structured learning roadmaps. When a student fails a quiz, the system analyzes the incorrect answers and automatically injects the necessary prerequisite topics into their visual learning path using React Flow.",
      metrics: [
        { label: "AI Engine", value: "RAG" },
        { label: "Vector DB", value: "Qdrant" },
        { label: "Visuals", value: "React Flow" },
      ],
    },
  },
  {
    slug: "graphora",
    title: "Graphora",
    description: "Architected a full-stack graph visualization monorepo.",
    bullets: [
      "Engineered background workers (NetworkX, NumPy) orchestrated via BullMQ.",
      "Built a scalable PostgreSQL backend with Prisma ORM and AWS S3.",
      "Utilized Next.js, NestJS (GraphQL), and Python computation workers.",
    ],
    github: "https://github.com/ma-hmuud/graphora",
    live: "https://graphora-visualizer.vercel.app",
    image: "/projects/graphora.png",
    year: "2026",
    featured: true,
    stack: ["Next.js", "NestJS", "Prisma", "Python", "Redis", "BullMQ"],
    caseStudy: {
      challenge:
        "Processing and visualizing massive graph networks in real-time requires significant computational overhead that standard monolithic web servers cannot handle efficiently without blocking the main thread.",
      solution:
        "Engineered a distributed monorepo architecture. The frontend leverages React Force Graph for high-performance WebGL rendering, while a dedicated Python worker handles the heavy algorithmic computation (NetworkX, NumPy). These workers are orchestrated seamlessly by a Redis-backed BullMQ queue communicating with a NestJS backend.",
      metrics: [
        { label: "Architecture", value: "Monorepo" },
        { label: "Rendering", value: "WebGL" },
        { label: "Queue", value: "BullMQ" },
      ],
    },
  },
  {
    slug: "swiftshift",
    title: "Swift Shift",
    description:
      "Employee scheduling platform facilitating role-based workflows and shift requests.",
    bullets: [
      "Built end-to-end type-safe APIs using tRPC and TanStack Query.",
      "Integrated Next.js with PostgreSQL via Drizzle ORM.",
      "Created dynamic calendar interfaces utilizing FullCalendar and Radix UI.",
    ],
    github: "https://github.com/ma-hmuud/swiftshift-scheduler",
    live: "https://swiftshift-scheduler.vercel.app/",
    image: "/projects/swiftshift.png",
    year: "2026",
    featured: true,
    stack: ["Next.js", "tRPC", "Drizzle", "PostgreSQL", "Tailwind"],
    caseStudy: {
      challenge:
        "Managing complex employee schedules, shift swaps, and role-based permissions manually is error-prone and leads to significant administrative overhead and scheduling conflicts.",
      solution:
        "Developed a comprehensive type-safe platform using tRPC to guarantee end-to-end type safety between the database and the UI. Implemented an interactive calendar system for visual scheduling, combined with robust role-based access control (RBAC) to securely manage manager approvals and employee shift requests.",
      metrics: [
        { label: "API Layer", value: "tRPC" },
        { label: "Database", value: "PostgreSQL" },
        { label: "State", value: "TanStack" },
      ],
    },
  },
  {
    slug: "shafei",
    title: "Shafei Vehicle Management",
    description:
      "Enterprise vehicle management system with real-time tracking, automated notifications, and comprehensive reporting dashboards.",
    bullets: [
      "Architected RESTful APIs with Express.js, PostgreSQL, Redis, and Drizzle ORM.",
      "Integrated AWS S3 for file storage and SendGrid for transactional emails.",
      "Collaborated on Next.js frontend, improving page load time by 40%.",
    ],
    github: "#",
    live: "https://shafei.vercel.app/",
    image: "/projects/shafei.webp",
    year: "2025",
    featured: false,
    stack: ["Express.js", "Redis", "Drizzle", "AWS S3", "Next.js"],
    caseStudy: {
      challenge:
        "Enterprise fleets generate massive amounts of telemetry, maintenance, and allocation data that becomes impossible to track using standard spreadsheets, leading to lost revenue and vehicle downtime.",
      solution:
        "Architected a scalable, high-throughput backend using Express and Redis caching to process real-time vehicle status updates. Built a comprehensive analytics dashboard that provides instant insights into fleet health, while utilizing AWS S3 for secure document storage (licenses, insurance) and automated email alerts for expiring documents.",
      metrics: [
        { label: "Cache", value: "Redis" },
        { label: "Storage", value: "AWS S3" },
        { label: "Performance", value: "+40%" },
      ],
    },
  },
];
