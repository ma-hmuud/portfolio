"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 border-t border-border/70">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground"
      >
        <p>
          &copy; {currentYear} Mahmoud Ahmed ·{" "}
          <a
            href="mailto:mahmuud.ahmed.cs@gmail.com"
            className="hover:text-accent transition-colors font-mono"
          >
            mahmuud.ahmed.cs@gmail.com
          </a>
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/ma-hmuud"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-foreground transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/mahmuud"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-foreground transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="mailto:mahmuud.ahmed.cs@gmail.com"
            aria-label="Email"
            className="hover:text-foreground transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
