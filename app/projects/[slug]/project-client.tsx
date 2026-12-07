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
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Top Bar */}
      <nav className="fixed top-0 w-full z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center font-mono text-xs font-semibold tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform text-foam" />
            Back to Projects
          </Link>

          <div className="flex items-center gap-2">
            <TerminalModal />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="pt-28 pb-24">
        <article className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <header className="mb-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-wrap items-center gap-3 mb-5"
                >
                  <Badge
                    variant="secondary"
                    className="rounded-full px-3 py-0.5 font-mono text-xs border border-border"
                  >
                    {project.timeframe}
                  </Badge>
                  <span className="font-mono text-xs font-semibold tracking-wider uppercase text-foam">
                    {project.tag}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.98]"
                >
                  {project.title}
                </motion.h1>
                <p className="mt-4 font-mono text-xs sm:text-sm text-muted-foreground">
                  Role: {project.role}
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="flex flex-wrap gap-3"
              >
                {project.live !== "#" && (
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full h-11 px-6 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold shadow-lg shadow-accent/25"
                  >
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Site <ArrowUpRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
                {project.github !== "#" && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="rounded-full h-11 px-6 border-border hover:bg-muted bg-card text-xs font-semibold"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" /> Source Code
                    </a>
                  </Button>
                )}
              </motion.div>
            </div>

            {/* Architecture Strip */}
            <div className="mb-8 p-4 rounded-2xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                System Flow
              </span>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                {project.architectureFlow.map((node, idx) => (
                  <div key={node} className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg border border-border bg-background text-foreground">
                      {node}
                    </span>
                    {idx < project.architectureFlow.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-foam shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Preview */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-video w-full rounded-2xl border border-border bg-card p-2 md:p-3 overflow-hidden"
            >
              <div className="relative w-full h-full overflow-hidden rounded-xl border border-border bg-background">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 90vw"
                  priority
                />
              </div>
            </motion.div>
          </header>

          {/* Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="lg:col-span-8 order-2 lg:order-1 space-y-12"
            >
              <section>
                <div className="flex items-center gap-4 mb-5">
                  <Separator className="flex-1 bg-border" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-foam">
                    01 / The Challenge
                  </h2>
                </div>
                <p className="text-xl md:text-2xl font-medium leading-relaxed text-foreground/90">
                  {project.caseStudy.challenge}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-5">
                  <Separator className="flex-1 bg-border" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-foam">
                    02 / Implementation
                  </h2>
                </div>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  {project.caseStudy.solution}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-5">
                  <Separator className="flex-1 bg-border" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-foam">
                    03 / Key Highlights
                  </h2>
                </div>

                <div className="grid gap-4">
                  {project.bullets.map((bullet, i) => (
                    <div
                      key={i}
                      className="p-5 sm:p-6 rounded-2xl bg-card border border-border hover:border-foam/40 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-foam font-mono font-bold text-sm mt-0.5">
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
            </motion.div>

            {/* Right Column: Sticky Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="lg:col-span-4 space-y-5 lg:sticky lg:top-24 order-1 lg:order-2"
            >
              <div className="p-6 rounded-2xl border border-border bg-card">
                <h3 className="font-mono text-xs font-bold mb-3 uppercase tracking-widest text-muted-foreground">
                  Overview
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                  {project.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {project.caseStudy.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-card border border-border flex flex-col justify-center items-center text-center"
                  >
                    <span className="block text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                      {metric.label}
                    </span>
                    <span className="block font-bold text-foreground text-xs sm:text-sm">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-card rounded-2xl border border-border p-6">
                <span className="font-mono text-xs text-muted-foreground block mb-4 uppercase tracking-widest">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-lg px-2.5 py-1 bg-background border-border font-mono text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        </article>
      </main>
    </div>
  );
}
