"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import { TerminalModal } from "@/components/ui/terminal-modal";
import type { Project } from "@/lib/projects";

export function ProjectClient({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="min-h-screen text-foreground font-sans selection:bg-accent selection:text-accent-foreground"
    >
      {/* Top Bar */}
      <nav className="fixed top-0 w-full z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center font-mono text-xs font-semibold tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform text-accent" />
            Back to Projects
          </Link>

          <div className="flex items-center gap-2">
            <TerminalModal />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="pt-28 pb-20">
        <article className="max-w-5xl mx-auto px-6">
          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-wrap items-center gap-3 mb-3"
                >
                  <Badge
                    variant="secondary"
                    className="rounded-md px-2.5 py-0.5 font-mono text-xs border border-border"
                  >
                    {project.timeframe}
                  </Badge>
                  <span className="font-mono text-xs font-semibold tracking-wider uppercase text-accent">
                    {project.tag}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="text-4xl sm:text-5xl font-bold tracking-tight"
                >
                  {project.title}
                </motion.h1>
                <p className="mt-2 font-mono text-xs sm:text-sm text-muted-foreground">
                  Role: {project.role}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.live !== "#" && (
                  <Button
                    asChild
                    size="sm"
                    className="rounded-md h-9 px-4 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold"
                  >
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Site <ArrowUpRight className="ml-1.5 h-4 w-4" />
                    </a>
                  </Button>
                )}
                {project.github !== "#" && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="rounded-md h-9 px-4 border-border hover:bg-muted bg-card text-xs font-semibold"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-1.5 h-4 w-4" /> Source Code
                    </a>
                  </Button>
                )}
              </div>
            </div>

            {/* Architecture Flow Strip */}
            <div className="mb-6 p-4 rounded-xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                System Flow
              </span>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                {project.architectureFlow.map((node, idx) => (
                  <div key={node} className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md border border-border bg-background text-foreground">
                      {node}
                    </span>
                    {idx < project.architectureFlow.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="relative aspect-video w-full rounded-xl border border-border bg-card p-2 overflow-hidden">
              <div className="relative w-full h-full overflow-hidden rounded-lg border border-border bg-background">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 90vw"
                  priority
                />
              </div>
            </div>
          </header>

          {/* Structured Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 order-2 lg:order-1 space-y-9">
              {/* 01 Brief & Utility */}
              <section>
                <div className="flex items-center gap-4 mb-3">
                  <Separator className="flex-1 bg-border" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    01 / Brief &amp; Utility
                  </h2>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
                  {project.description}
                </p>
              </section>

              {/* 02 Problem Solved */}
              <section>
                <div className="flex items-center gap-4 mb-3">
                  <Separator className="flex-1 bg-border" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    02 / Problem Solved
                  </h2>
                </div>
                <p className="text-base font-medium leading-relaxed text-foreground/90 mb-2">
                  {project.problem}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {project.caseStudy.challenge}
                </p>
              </section>

              {/* 03 Services & Implementation */}
              <section>
                <div className="flex items-center gap-4 mb-3">
                  <Separator className="flex-1 bg-border" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    03 / Services &amp; Architecture
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5 mb-4">
                  {project.services.map((service, idx) => (
                    <div
                      key={service}
                      className="px-3.5 py-2.5 rounded-lg border border-border bg-card flex items-center gap-2.5"
                    >
                      <span className="font-mono text-xs text-accent font-bold">
                        {(idx + 1).toString().padStart(2, "0")}
                      </span>
                      <span className="font-mono text-xs text-foreground">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {project.caseStudy.solution}
                </p>
              </section>

              {/* 04 Key Highlights */}
              <section>
                <div className="flex items-center gap-4 mb-3">
                  <Separator className="flex-1 bg-border" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    04 / Key Highlights
                  </h2>
                </div>

                <div className="grid gap-3">
                  {project.bullets.map((bullet, i) => (
                    <div
                      key={i}
                      className="p-4 sm:p-5 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="text-accent font-mono font-bold text-sm mt-0.5">
                          {(i + 1).toString().padStart(2, "0")}
                        </span>
                        <p className="text-sm sm:text-base text-foreground/85 leading-relaxed">
                          {bullet}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar: Metrics + All Technologies */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24 order-1 lg:order-2">
              <div className="grid grid-cols-3 gap-2">
                {project.caseStudy.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-card border border-border flex flex-col justify-center items-center text-center"
                  >
                    <span className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                      {metric.label}
                    </span>
                    <span className="block font-bold text-foreground text-xs">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-card rounded-xl border border-border p-5">
                <span className="font-mono text-xs text-muted-foreground block mb-3 uppercase tracking-widest">
                  Technologies Used
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-md px-2.5 py-0.5 bg-background border-border font-mono text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>
    </motion.div>
  );
}
