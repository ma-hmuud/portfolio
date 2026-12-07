"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const orbitNodes = [
  { label: "React", pos: "top-4 left-1/2 -translate-x-1/2" },
  { label: "Next.js", pos: "top-16 right-6 sm:right-10" },
  { label: "NestJS", pos: "bottom-16 right-6 sm:right-10" },
  { label: "TS", pos: "bottom-4 left-1/2 -translate-x-1/2" },
  { label: "PG", pos: "bottom-16 left-6 sm:left-10" },
  { label: "Node", pos: "top-16 left-6 sm:left-10" },
];

const credentials = [
  {
    title: "Shafei Vehicle Management",
    meta: "Freelance · 2025",
    detail: "Express 5, PostgreSQL, Redis & Next.js 15 (-40% load time).",
  },
  {
    title: "B.Sc. in Data Science",
    meta: "Alexandria University · 2022–2026",
    detail: "CGPA 3.6/4.0 · Graduation Project: SkillFlow.",
  },
  {
    title: "HackerRank Campus Club",
    meta: "Instructor · 2024–2025",
    detail: "Mentored 50+ students in Java & OOP workshops.",
  },
  {
    title: ".NET Web Trainee",
    meta: "DEPI · 2024",
    detail: "ASP.NET Core MVC, Web API & SQL Server.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 relative bg-background border-b border-border/60"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 7 cols */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center rounded-full border border-foam/30 bg-foam/10 px-3.5 py-1 mb-5 text-xs font-medium text-foam">
              About Me
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6">
              Everything About{" "}
              <span className="font-editorial font-normal capitalize text-foam">
                Mahmoud
              </span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mb-8">
              <p>
                Hi, I&apos;m{" "}
                <span className="text-foreground font-semibold">
                  Mahmoud Ahmed
                </span>
                —a Full-Stack Developer and Data Science graduate building
                reliable web applications with{" "}
                <span className="text-foam font-medium">
                  React, Next.js, Node.js, NestJS, and PostgreSQL
                </span>
                .
              </p>
              <p>
                From freelance fleet platforms to type-safe monorepos and
                GraphQL gateways integrating with team services, I focus on
                clean architecture, database performance, and maintainable user
                experiences.
              </p>
            </div>

            {/* Compact Experience & Education Grid */}
            <div className="grid sm:grid-cols-2 gap-3 mb-7">
              {credentials.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card/80 p-4"
                >
                  <div className="text-xs font-mono text-foam mb-1">
                    {item.meta}
                  </div>
                  <div className="text-sm font-bold text-foreground mb-1">
                    {item.title}
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/Mahmoud_Ahmed_Resume.pdf"
              download
              className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-foam hover:underline"
            >
              Download Full Resume
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Right 5 cols: Concentric Tech Orbit Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
              {/* Soft inner glow */}
              <div
                className="absolute inset-12 rounded-full blur-2xl opacity-25 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, var(--foam) 0%, transparent 70%)",
                }}
              />

              {/* Concentric rings */}
              <div className="absolute inset-0 rounded-full border border-border/60" />
              <div className="absolute inset-8 rounded-full border border-border/70" />
              <div className="absolute inset-16 rounded-full border border-border/80" />
              <div className="absolute inset-24 rounded-full border border-foam/30" />

              {/* Center Node */}
              <div className="relative z-10 w-16 h-16 rounded-2xl border border-foam/40 bg-card shadow-lg flex items-center justify-center font-mono text-lg font-bold text-foreground">
                &lt;/&gt;
              </div>

              {/* Floating Stack Tiles */}
              {orbitNodes.map((node) => (
                <div
                  key={node.label}
                  className={`absolute ${node.pos} z-10 px-3 py-2 rounded-xl border border-border bg-card/95 backdrop-blur-sm shadow-md font-mono text-xs font-semibold text-foreground hover:border-foam/60 transition-colors`}
                >
                  {node.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
