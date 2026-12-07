import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-background border-t border-border/70">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-border/60">
          <Link href="/" className="inline-flex items-center gap-3 w-fit">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-border bg-card">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="text-foreground"
              >
                <path
                  d="M4 19V5L12 13L20 5V19"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </svg>
            </span>
          </Link>

          <p className="text-2xl sm:text-3xl font-bold tracking-tight max-w-md md:text-right">
            Is there a fascinating{" "}
            <span className="font-editorial font-normal">project</span> brewing
            in your mind?
          </p>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-6">
            <Link href="/#projects" className="hover:text-foreground transition-colors">
              Projects
            </Link>
            <Link href="/#about" className="hover:text-foreground transition-colors">
              About Me
            </Link>
            <Link href="/#toolbox" className="hover:text-foreground transition-colors">
              Toolbox
            </Link>
            <Link href="/#contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>

          <a
            href="mailto:mahmuud.ahmed.cs@gmail.com"
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors font-mono"
          >
            <Mail className="w-3.5 h-3.5" />
            mahmuud.ahmed.cs@gmail.com
          </a>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/ma-hmuud"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/mahmuud"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={15} />
            </a>
            <a
              href="mailto:mahmuud.ahmed.cs@gmail.com"
              aria-label="Email"
              className="p-2 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail size={15} />
            </a>
          </div>

          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Mahmoud Ahmed. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
