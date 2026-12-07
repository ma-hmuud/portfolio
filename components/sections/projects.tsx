"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-28 relative bg-background border-b border-border/60"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Centered Header matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center rounded-full border border-foam/30 bg-foam/10 px-3.5 py-1 mb-4 text-xs font-medium text-foam">
            Featured Projects
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight uppercase">
            Software That{" "}
            <span className="font-editorial font-normal capitalize text-foam">
              Performs
            </span>{" "}
            in Production
          </h2>
        </motion.div>

        {/* 2x2 Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group"
            >
              {/* Screenshot Frame */}
              <Link
                href={`/projects/${project.slug}`}
                className="block relative aspect-[16/10] rounded-2xl overflow-hidden border border-border bg-card mb-4"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>

              {/* Title + Summary + Arrow Row */}
              <div className="flex items-start justify-between gap-4 px-1">
                <div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-block"
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-foam transition-colors">
                      {project.title}{" "}
                      <span className="text-sm font-normal text-muted-foreground">
                        ({project.year})
                      </span>
                    </h3>
                  </Link>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    {project.summaryLine}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 pt-1">
                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code`}
                      className="p-2 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      className="p-2 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read ${project.title} case study`}
                    className="p-2 rounded-full border border-border bg-card text-foreground group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
