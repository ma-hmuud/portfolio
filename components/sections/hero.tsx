"use client";

import { motion } from "motion/react";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-16 border-b border-border/60 overflow-hidden"
    >
      {/* Full-width wide Hinata GIF backdrop with smooth fade transitions */}
      <div className="relative w-full h-[320px] sm:h-[370px] md:h-[400px] overflow-hidden">
        <motion.img
          src="/luffy.gif"
          alt="Hinata Shoyo from Haikyuu"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 0.45, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="w-full h-full object-cover object-[center_35%]"
        />

        {/* Smooth edge fade transitions into Rosé Pine background */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent pointer-events-none" />

        {/* Intro content anchored cleanly inside the wide banner */}
        <div className="absolute inset-0 flex items-end pb-8 sm:pb-10">
          <div className="max-w-5xl w-full mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-xl"
            >
              <p className="font-mono text-xs text-accent mb-2 tracking-wide">
                Alexandria, Egypt · Full-Stack Software Engineer
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3">
                Mahmoud Ahmed
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                Data Science graduate building fast, maintainable web
                applications with TypeScript, React, Next.js, Node.js, and
                PostgreSQL.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  asChild
                  size="sm"
                  className="rounded-md h-8 px-3.5 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold"
                >
                  <a href="/Mahmoud_Ahmed_Resume.pdf" download>
                    <Download className="mr-1.5 h-3.5 w-3.5" />
                    Resume
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-md h-8 px-3 border-border bg-card/85 hover:bg-muted text-xs"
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
                  variant="outline"
                  size="sm"
                  className="rounded-md h-8 px-3 border-border bg-card/85 hover:bg-muted text-xs"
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
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-md h-8 px-3 border-border bg-card/85 hover:bg-muted text-xs"
                >
                  <a href="mailto:mahmuud.ahmed.cs@gmail.com">
                    <Mail className="mr-1.5 h-3.5 w-3.5" />
                    Email
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
