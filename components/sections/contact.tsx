"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy } from "lucide-react";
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
    <section id="contact" className="py-24 md:py-32 relative bg-background">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 leading-[1.08]">
            Let&apos;s Build
            <br />
            Something{" "}
            <span className="font-editorial font-normal">Amazing</span>
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
            Have a product, engineering role, or collaboration in mind? Let&apos;s
            build something solid together.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full h-11 px-7 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold shadow-lg shadow-accent/25"
            >
              <a href={`mailto:${EMAIL}`}>
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleCopy}
              className="rounded-full h-11 px-5 border-border bg-card hover:bg-muted text-xs font-mono"
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-3.5 w-3.5 text-foam" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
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
