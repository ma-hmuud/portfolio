"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/projects";

export function Projects() {
  return (
    <section id="projects" className="py-10 md:py-14 border-b border-border/60">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="max-w-5xl mx-auto px-6"
      >
        <div className="mb-7">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent mb-1.5">
            Projects
          </h2>
          <p className="text-xl sm:text-2xl font-bold tracking-tight">
            Selected Work
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between hover:border-accent/60 transition-colors"
            >
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="block relative aspect-[16/10] overflow-hidden border-b border-border bg-muted"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Link>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.year}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded border border-border bg-background text-[11px] font-mono text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-border bg-muted/30 flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center font-mono text-xs font-medium text-accent hover:underline"
                >
                  Case Study
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-3 text-muted-foreground">
                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code`}
                      className="hover:text-foreground transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      className="hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
