"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL = "mahmuud.ahmed.cs@gmail.com";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable; mailto remains active.
    }
  };

  return (
    <section id="contact" className="py-10 md:py-14 border-t border-border/60">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="rounded-xl border border-border bg-card/90 backdrop-blur-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent mb-1.5">
              Contact
            </h2>
            <p className="text-xl sm:text-2xl font-bold tracking-tight mb-1">
              Get in touch
            </p>
            <p className="text-sm text-muted-foreground">
              Open to full-stack &amp; backend roles, or building something new
              together.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              asChild
              size="sm"
              className="rounded-md h-9 px-4 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold"
            >
              <a href={`mailto:${EMAIL}`}>
                <Mail className="mr-1.5 h-3.5 w-3.5" />
                Email Me
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="rounded-md h-9 px-3.5 border-border bg-background hover:bg-muted font-mono text-xs"
            >
              {copied ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5 text-foam" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5 text-muted-foreground" />
                  {EMAIL}
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
