"use client";

import { motion } from "motion/react";
import { Cpu, Database, Layers, Shield, Workflow } from "lucide-react";

const marqueeItems = [
  "Next.js",
  "TypeScript",
  "React",
  "NestJS",
  "Express.js",
  "PostgreSQL",
  "Drizzle ORM",
  "Prisma",
  "Redis",
  "BullMQ",
  "Docker",
  "AWS S3",
  "Vercel",
  "GitHub",
];

export function Engineering() {
  return (
    <section
      id="toolbox"
      className="pt-20 md:pt-28 pb-10 relative overflow-hidden bg-background"
    >
      {/* Foam backlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[280px] rounded-full blur-[120px] opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--foam) 0%, transparent 75%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center rounded-full border border-foam/30 bg-foam/10 px-3.5 py-1 mb-4 text-xs font-medium text-foam">
            Skills &amp; Tech Stack
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight uppercase">
            My Tech Toolbox
          </h2>
        </motion.div>

        {/* 5-Card Bento Grid matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 mb-20">
          {/* Card 1: Frontend (Top Left, 3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="md:col-span-3 bento-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[260px] hover:border-foam/40 transition-colors"
          >
            {/* Visual Cluster */}
            <div className="flex items-center justify-center py-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-2 rounded-xl border border-border bg-background font-mono text-xs text-muted-foreground">
                  React
                </span>
                <span className="px-3.5 py-2.5 rounded-xl border border-foam/40 bg-foam/10 font-mono text-sm font-bold text-foreground shadow-sm">
                  &lt;/&gt;
                </span>
                <span className="px-3 py-2 rounded-xl border border-border bg-background font-mono text-xs text-muted-foreground">
                  Next.js
                </span>
                <span className="px-3 py-2 rounded-xl border border-border bg-background font-mono text-xs text-muted-foreground hidden sm:inline-block">
                  TS
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-editorial text-2xl text-foam mb-1.5">
                Frontend
              </h3>
              <p className="text-xs font-mono text-foreground/90 mb-2">
                TypeScript, React, Next.js, TanStack Query, Tailwind CSS, shadcn/ui
              </p>
              <p className="text-xs text-muted-foreground">
                Building fast, responsive, and accessible web interfaces.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Databases & Caching (Top Right, 3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="md:col-span-3 bento-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[260px] hover:border-foam/40 transition-colors"
          >
            {/* Concentric DB Ring Visual */}
            <div className="flex items-center justify-center py-4">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-border/70" />
                <div className="absolute inset-3.5 rounded-full border border-border/80" />
                <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-foam">
                  <Database className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-editorial text-2xl text-foam mb-1.5">
                Databases &amp; Caching
              </h3>
              <p className="text-xs font-mono text-foreground/90 mb-2">
                PostgreSQL, Drizzle ORM, Prisma, Redis, SQL Server, Entity Framework
              </p>
              <p className="text-xs text-muted-foreground">
                Designing normalized schemas and low-latency data layers.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Backend & APIs (Bottom Left, 2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="md:col-span-2 bento-card rounded-2xl p-6 flex flex-col justify-between min-h-[220px] hover:border-foam/40 transition-colors"
          >
            <div className="flex items-center justify-center py-5">
              <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-foam">
                <Layers className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="font-editorial text-xl text-foam mb-1.5">
                Backend &amp; APIs
              </h3>
              <p className="text-xs font-mono text-foreground/90 mb-1.5">
                Node.js, NestJS, Express 5, GraphQL, tRPC, ASP.NET Core
              </p>
              <p className="text-xs text-muted-foreground">
                Scalable REST, GraphQL, and type-safe API services.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Auth & Cloud (Bottom Center, 2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="md:col-span-2 bento-card rounded-2xl p-6 flex flex-col justify-between min-h-[220px] hover:border-foam/40 transition-colors"
          >
            <div className="flex items-center justify-center py-5">
              <div className="w-12 h-12 rounded-xl border border-border bg-background flex items-center justify-center text-foam">
                <Shield className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="font-editorial text-xl text-foam mb-1.5">
                Auth &amp; Cloud
              </h3>
              <p className="text-xs font-mono text-foreground/90 mb-1.5">
                Better Auth, OAuth2, JWT, AWS S3, Zod
              </p>
              <p className="text-xs text-muted-foreground">
                Secure sessions, RBAC permissions, and S3 file workflows.
              </p>
            </div>
          </motion.div>

          {/* Card 5: Queues & DevOps (Bottom Right, 2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="md:col-span-2 bento-card rounded-2xl p-6 flex flex-col justify-between min-h-[220px] hover:border-foam/40 transition-colors"
          >
            <div className="flex items-center justify-center py-5">
              <div className="flex items-center gap-2">
                <span className="w-11 h-11 rounded-xl border border-border bg-background flex items-center justify-center text-foam">
                  <Workflow className="w-4 h-4" />
                </span>
                <span className="w-11 h-11 rounded-xl border border-border bg-background flex items-center justify-center text-muted-foreground">
                  <Cpu className="w-4 h-4" />
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-editorial text-xl text-foam mb-1.5">
                Queues &amp; DevOps
              </h3>
              <p className="text-xs font-mono text-foreground/90 mb-1.5">
                BullMQ, Docker, GitHub Actions, Turborepo, Vercel
              </p>
              <p className="text-xs text-muted-foreground">
                Background job pipelines, monorepos, and CI/CD.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Iris marquee */}
      <div className="relative py-8 overflow-hidden">
        <div className="-rotate-2 scale-105 bg-accent text-accent-foreground h-14 flex items-center overflow-hidden shadow-xl">
          <div className="flex flex-row flex-nowrap items-center gap-10 w-max animate-marquee">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <div
                key={`${item}-${i}`}
                className="flex flex-row items-center gap-10 shrink-0 whitespace-nowrap"
              >
                <span className="font-sans font-bold text-base sm:text-lg tracking-tight">
                  {item}
                </span>
                <span className="text-accent-foreground/50 text-xs">◆</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
