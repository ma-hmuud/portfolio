export const projects = [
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
      challenge: "Processing and visualizing massive graph networks in real-time requires significant computational overhead that standard monolithic web servers cannot handle efficiently without blocking the main thread.",
      solution: "Engineered a distributed monorepo architecture. The frontend leverages React Force Graph for high-performance WebGL rendering, while a dedicated Python worker handles the heavy algorithmic computation (NetworkX, NumPy). These workers are orchestrated seamlessly by a Redis-backed BullMQ queue communicating with a NestJS backend.",
      metrics: [
        { label: "Architecture", value: "Monorepo" },
        { label: "Rendering", value: "WebGL" },
        { label: "Queue", value: "BullMQ" }
      ]
    }
  },
  {
    slug: "swiftshift",
    title: "Swift Shift",
    description: "Employee scheduling platform facilitating role-based workflows and shift requests.",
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
      challenge: "Managing complex employee schedules, shift swaps, and role-based permissions manually is error-prone and leads to significant administrative overhead and scheduling conflicts.",
      solution: "Developed a comprehensive type-safe platform using tRPC to guarantee end-to-end type safety between the database and the UI. Implemented an interactive calendar system for visual scheduling, combined with robust role-based access control (RBAC) to securely manage manager approvals and employee shift requests.",
      metrics: [
        { label: "API Layer", value: "tRPC" },
        { label: "Database", value: "PostgreSQL" },
        { label: "State", value: "TanStack" }
      ]
    }
  },
  {
    slug: "ma-drive",
    title: "MA Drive",
    description: "Full-stack Google Drive clone with user authentication and hierarchical folders.",
    bullets: [
      "Implemented secure authentication using Clerk OAuth2.",
      "Executed database operations with Drizzle ORM.",
      "Deployed to Netlify with an automated CI/CD pipeline achieving 99% uptime.",
    ],
    github: "https://github.com/ma-hmuud/google-drive-tutorial/",
    live: "https://ma-drive-tutorial.netlify.app/",
    image: "/projects/ma-drive.webp",
    year: "2026",
    featured: true,
    stack: ["Next.js", "Clerk", "Drizzle", "Netlify"],
    caseStudy: {
      challenge: "Replicating the complex nested hierarchical folder structure and secure file access management of Google Drive requires careful relational database design and fast storage retrieval.",
      solution: "Modeled a recursive hierarchical database structure using Drizzle ORM to support infinite folder nesting. Integrated secure OAuth2 authentication via Clerk to ensure absolute file privacy, and built a drag-and-drop highly responsive frontend to mimic native desktop file explorer experiences.",
      metrics: [
        { label: "Auth", value: "Clerk Auth" },
        { label: "ORM", value: "Drizzle" },
        { label: "Uptime", value: "99.9%" }
      ]
    }
  },
  {
    slug: "shafei",
    title: "Shafei Vehicle Management",
    description: "Enterprise vehicle management system with real-time tracking, automated notifications, and comprehensive reporting dashboards.",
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
      challenge: "Enterprise fleets generate massive amounts of telemetry, maintenance, and allocation data that becomes impossible to track using standard spreadsheets, leading to lost revenue and vehicle downtime.",
      solution: "Architected a scalable, high-throughput backend using Express and Redis caching to process real-time vehicle status updates. Built a comprehensive analytics dashboard that provides instant insights into fleet health, while utilizing AWS S3 for secure document storage (licenses, insurance) and automated email alerts for expiring documents.",
      metrics: [
        { label: "Cache", value: "Redis" },
        { label: "Storage", value: "AWS S3" },
        { label: "Performance", value: "+40%" }
      ]
    }
  },
];
