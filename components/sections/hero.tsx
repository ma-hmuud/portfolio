"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-24 md:pt-28 pb-10 md:pb-0 overflow-hidden border-b border-border/60"
    >
      {/* Atmospheric Rosé Pine Glow + Grid */}
      <div className="absolute inset-0 bg-grid-subtle opacity-70 pointer-events-none" />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full blur-[120px] pointer-events-none opacity-25 dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, var(--pine) 0%, color-mix(in srgb, var(--accent-secondary) 25%, transparent) 45%, transparent 75%)",
        }}
      />

      {/* Giant subtle </> watermark */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center justify-center absolute right-[5%] top-[14%] font-mono text-[16rem] font-bold tracking-tighter text-foreground/[0.035] select-none pointer-events-none"
      >
        &lt;/&gt;
      </div>

      {/* Left Vertical Social Rail scoped to Hero */}
      <div className="hidden xl:flex flex-col items-center gap-3.5 absolute left-6 top-1/2 -translate-y-1/2 z-30">
        <a
          href="#about"
          aria-label="Scroll to About"
          className="text-muted-foreground hover:text-accent-secondary transition-colors mb-1"
        >
          <ArrowDown className="w-4 h-4" />
        </a>
        <div className="w-px h-8 bg-border" />
        <a
          href="https://github.com/ma-hmuud"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="p-2 rounded-full border border-border/70 bg-card/80 text-muted-foreground hover:text-foreground hover:border-accent/60 transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
        </a>
        <a
          href="https://www.linkedin.com/in/mahmuud"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="p-2 rounded-full border border-border/70 bg-card/80 text-muted-foreground hover:text-foreground hover:border-accent/60 transition-colors"
        >
          <Linkedin className="w-3.5 h-3.5" />
        </a>
        <a
          href="mailto:mahmuud.ahmed.cs@gmail.com"
          aria-label="Email"
          className="p-2 rounded-full border border-border/70 bg-card/80 text-muted-foreground hover:text-foreground hover:border-accent/60 transition-colors"
        >
          <Mail className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-4 items-end">
          {/* Left Column: Headline + Stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 lg:pb-24 pt-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-secondary/35 bg-accent-secondary/10 px-3.5 py-1 mb-6 text-xs font-medium text-accent-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary" />
              Full-Stack Developer · Alexandria, Egypt
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.06] mb-8">
              From <span className="font-editorial font-normal">Concept</span>{" "}
              to Scale — I Build the Web You{" "}
              <span className="font-editorial font-normal text-accent-secondary">
                Imagine
              </span>
            </h1>

            {/* Verified Metrics Row */}
            <div className="flex flex-wrap items-center gap-8 sm:gap-12 mb-8">
              <div>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight">
                  4+
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Production &amp; Monorepo Builds
                </div>
              </div>
              <div className="w-px h-10 bg-border hidden sm:block" />
              <div>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight">
                  3.6
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  B.Sc. Data Science CGPA
                </div>
              </div>
              <div className="w-px h-10 bg-border hidden sm:block" />
              <div>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight">
                  200+
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  DSA &amp; SQL Challenges
                </div>
              </div>
            </div>

            {/* Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                variant="outline"
                className="rounded-full h-10 px-5 border-border bg-card/80 hover:bg-muted text-xs font-semibold"
              >
                <a href="/Mahmoud_Ahmed_Resume.pdf" download>
                  <Download className="mr-2 h-3.5 w-3.5" />
                  Download Resume
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="rounded-full h-10 px-4 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <a
                  href="https://github.com/ma-hmuud"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-1.5 h-3.5 w-3.5" />
                  GitHub
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="rounded-full h-10 px-4 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <a
                  href="https://www.linkedin.com/in/mahmuud"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-1.5 h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Framed Portrait + Overlapping Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 relative flex flex-col items-center lg:items-end"
          >
            {/* Soft spotlight behind cutout */}
            <div
              className="absolute bottom-10 right-8 w-80 h-80 rounded-full blur-[90px] opacity-30 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, var(--pine) 0%, color-mix(in srgb, var(--accent) 45%, transparent) 60%, transparent 100%)",
              }}
            />

            {/* Cropped portrait frame removing empty top padding from profile.png */}
            <div className="relative w-full max-w-[420px] lg:max-w-[460px] h-[420px] sm:h-[470px] lg:h-[500px] overflow-hidden mx-auto lg:ml-auto lg:mr-0">
              <Image
                src="/profile.png"
                alt="Mahmoud Ahmed"
                fill
                priority
                className="object-cover object-[50%_88%] drop-shadow-[0_20px_45px_rgba(0,0,0,0.5)]"
                sizes="(max-width: 768px) 400px, 460px"
              />
              {/* Bottom gradient fade into background */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/70 to-transparent pointer-events-none" />
            </div>

            {/* Floating Glass Intro Card anchored bottom-left of portrait */}
            <div className="w-full sm:w-[300px] lg:absolute lg:bottom-8 lg:-left-20 z-20 -mt-10 lg:mt-0 rounded-2xl border border-border/80 bg-card/85 backdrop-blur-xl p-5 shadow-2xl">
              <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed mb-4">
                I&apos;m{" "}
                <span className="text-foreground font-semibold">
                  Mahmoud Ahmed
                </span>
                , a Full-Stack Developer crafting responsive React/Next.js
                interfaces and scalable Node.js, NestJS, and PostgreSQL
                backends.
              </p>
              <Button
                asChild
                size="sm"
                className="rounded-full h-9 px-4 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold shadow-md shadow-accent/20"
              >
                <Link href="/#projects">
                  View Projects
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
