"use client";

import { motion } from "motion/react";

const experience = [
  {
    role: "Software Developer (Freelance)",
    org: "Shafei Vehicle Management App",
    period: "Apr – Aug 2025",
    detail:
      "Express 5 + PostgreSQL/Redis APIs, 10+ schemas, AWS S3/SendGrid/WhatsApp, Next.js 15 (-40% load time).",
  },
  {
    role: "Instructor & Content Writer",
    org: "HackerRank Campus Club",
    period: "Feb 2024 – Dec 2025",
    detail:
      "Mentored 50+ students in Java & problem solving; authored 5+ OOP workshops.",
  },
];

const education = [
  {
    title: "B.Sc. in Data Science",
    org: "Alexandria University",
    period: "2022 – 2026",
    detail: "CGPA 3.6/4.0 · Graduation Project: SkillFlow.",
  },
  {
    title: ".NET Web Trainee",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    period: "Apr – Oct 2024",
    detail: "ASP.NET Core MVC, Web API, Entity Framework Core & SQL Server.",
  },
];

const skillGroups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "C#", "SQL", "Python", "Java"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "TanStack Query", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Backend & Data",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "ASP.NET Core",
      "GraphQL",
      "tRPC",
      "PostgreSQL",
      "Drizzle",
      "Prisma",
      "Redis",
    ],
  },
  {
    label: "Auth & Infra",
    items: [
      "Better Auth",
      "JWT",
      "AWS S3",
      "BullMQ",
      "Docker",
      "Git",
      "Vercel",
    ],
  },
];

export function About() {
  return (
    <section id="about" className="py-10 md:py-14 border-b border-border/60">
      <div className="max-w-5xl mx-auto px-6 space-y-9">
        {/* Brief About */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
            About
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 leading-relaxed max-w-3xl">
            Full-stack engineer focused on type-safe APIs, PostgreSQL data
            modeling, and responsive React/Next.js interfaces. Solved 200+
            algorithmic challenges on Codeforces &amp; LeetCode.
          </p>
        </motion.div>

        {/* Experience & Education */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-3 pb-1.5 border-b border-border">
              Experience
            </h3>
            <div className="space-y-3.5">
              {experience.map((item) => (
                <div key={item.role} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-sm text-foreground">
                      {item.role}
                    </h4>
                    <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-accent-secondary">
                    {item.org}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-3 pb-1.5 border-b border-border">
              Education
            </h3>
            <div className="space-y-3.5">
              {education.map((item) => (
                <div key={item.title} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-sm text-foreground">
                      {item.title}
                    </h4>
                    <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-accent-secondary">
                    {item.org}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-3.5 pb-1.5 border-b border-border">
            Skills
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h4 className="font-mono text-[11px] text-muted-foreground mb-2">
                  {group.label}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded border border-border bg-card text-[11px] font-mono text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
