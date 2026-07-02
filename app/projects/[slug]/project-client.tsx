"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

type Project = {
  slug: string;
  title: string;
  description: string;
  bullets: string[];
  github: string;
  live: string;
  image: string;
  year: string;
  featured: boolean;
  category?: string;
  stack?: string[];
  caseStudy?: {
    challenge: string;
    solution: string;
    metrics?: { label: string; value: string }[];
  };
};

export function ProjectClient({ project }: { project: Project }) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
          <Link
            href="/#work"
            className="inline-flex items-center text-sm font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-3 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-24">
        <article className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <header className="mb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center gap-4 mb-6"
                >
                  <span className="text-sm font-mono px-3 py-1 bg-muted border border-border text-muted-foreground">
                    {project.year}
                  </span>
                  <span className="text-sm font-bold tracking-widest uppercase text-accent">
                    Case Study
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-5xl md:text-7xl lg:text-[7rem] font-bold tracking-tighter leading-[0.9] uppercase"
                >
                  {project.title}
                </motion.h1>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                {project.live !== "#" && (
                  <Button
                    asChild
                    size="lg"
                    className="rounded-none h-14 px-8 text-base bg-accent text-accent-foreground hover:bg-accent/90 shadow-md"
                  >
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Live Site <ArrowUpRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                )}
                {project.github !== "#" && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="rounded-none h-14 px-8 text-base border-border hover:bg-muted/50 bg-background"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-5 w-5" /> Source Code
                    </a>
                  </Button>
                )}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: "circOut" }}
              className="h-px w-full bg-linear-to-r from-accent via-blue-500 to-transparent origin-left mb-12"
            />

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative aspect-video w-full border border-border bg-muted/20 p-2 md:p-4 group"
            >
              <div className="absolute inset-0 bg-linear-to-tr from-accent/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl" />
              <div className="relative w-full h-full overflow-hidden border border-border bg-background">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top grayscale-30 dark:grayscale-50 hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 90vw"
                  priority
                />
              </div>
            </motion.div>
          </header>

          {/* Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            {/* Left Column: Bespoke Case Study Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="lg:col-span-8 order-2 lg:order-1 space-y-20"
            >
              {project.caseStudy ? (
                <>
                  <section>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="h-px flex-1 bg-border/50"></div>
                      <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-accent">
                        01 / The Challenge
                      </h2>
                    </div>
                    <p className="text-2xl md:text-3xl font-medium leading-relaxed text-foreground/90">
                      {project.caseStudy.challenge}
                    </p>
                  </section>

                  <section>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="h-px flex-1 bg-border/50"></div>
                      <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-accent">
                        02 / The Solution
                      </h2>
                    </div>
                    <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
                      {project.caseStudy.solution}
                    </p>
                  </section>
                </>
              ) : (
                <p className="text-xl text-muted-foreground">
                  Detailed case study coming soon.
                </p>
              )}

              <section>
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-border/50"></div>
                  <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-accent">
                    {project.caseStudy ? "03" : "01"} / Core Features
                  </h2>
                </div>

                <div className="grid gap-4">
                  {project.bullets.map((bullet, i) => (
                    <div
                      key={i}
                      className="p-6 md:p-8 bg-muted/30 border border-border group hover:border-accent/50 transition-colors"
                    >
                      <div className="flex items-start gap-6">
                        <span className="text-accent font-mono font-bold text-xl opacity-50 group-hover:opacity-100 transition-opacity">
                          {(i + 1).toString().padStart(2, "0")}
                        </span>
                        <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                          {bullet}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>

            {/* Right Column: Sticky Sidebar Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="lg:col-span-4 space-y-8 lg:sticky lg:top-32 order-1 lg:order-2"
            >
              <div className="p-8 border border-border bg-muted/10">
                <h3 className="text-sm font-bold mb-4 uppercase tracking-[0.2em] text-muted-foreground">
                  Overview
                </h3>
                <p className="text-lg leading-relaxed text-foreground/90 font-medium">
                  {project.description}
                </p>
              </div>

              {/* Aesthetic brutalism stats block */}
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                {/* Project Metrics */}
                {project.caseStudy?.metrics && (
                  <div className="col-span-2 lg:col-span-1 grid grid-cols-3 gap-2">
                    {project.caseStudy.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="p-4 bg-background border border-border flex flex-col justify-center items-center text-center"
                      >
                        <span className="block text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                          {metric.label}
                        </span>
                        <span className="block font-bold text-foreground text-sm">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="bg-muted/30 border border-border p-6 flex flex-col justify-between group hover:bg-muted/50 transition-colors">
                  <span className="font-mono text-xs text-muted-foreground block mb-4">
                    STACK
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.stack?.map((tech) => (
                      <span
                        key={tech}
                        className="text-sm font-medium px-2.5 py-1 bg-background border border-border text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="aspect-square bg-accent/5 border border-accent/20 p-6 flex flex-col justify-end relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('/noise.png')] dark:opacity-20 opacity-5 mix-blend-overlay"></div>
                  <span className="font-mono text-xs text-accent block mb-2 relative z-10">
                    YEAR
                  </span>
                  <div className="text-5xl md:text-6xl font-bold text-accent relative z-10 tracking-tighter group-hover:scale-110 transition-transform origin-bottom-left">
                    {project.year}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </article>
      </main>
    </div>
  );
}
