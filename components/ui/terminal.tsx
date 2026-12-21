"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";

type HistoryEntry = {
  input: string;
  output: React.ReactNode;
};

export function Terminal() {
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      input: "whoami",
      output: (
        <div className="space-y-1">
          <div className="text-[#e0def4] font-semibold">
            Mahmoud Ahmed — Full-Stack Software Engineer
          </div>
          <div className="text-[#908caa] text-xs sm:text-sm">
            B.Sc. Data Science (Alexandria University, &apos;26) · Type
            &apos;help&apos; for commands.
          </div>
        </div>
      ),
    },
  ]);
  const [input, setInput] = useState("");
  const [cursorPos, setCursorPos] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode = "";

    switch (cmd) {
      case "help":
        output = (
          <div className="space-y-2 mt-1 mb-2">
            <div className="text-[#e0def4] font-bold">Available commands:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[#908caa]">
              <div>
                <span className="text-[#c4a7e7] font-bold">whoami</span> —
                Profile overview
              </div>
              <div>
                <span className="text-[#c4a7e7] font-bold">skills</span> —
                Technical stack
              </div>
              <div>
                <span className="text-[#c4a7e7] font-bold">projects</span> —
                Featured builds
              </div>
              <div>
                <span className="text-[#c4a7e7] font-bold">experience</span> —
                Work &amp; education
              </div>
              <div>
                <span className="text-[#c4a7e7] font-bold">contact</span> —
                Email &amp; links
              </div>
              <div>
                <span className="text-[#c4a7e7] font-bold">clear</span> — Reset
                terminal
              </div>
            </div>
          </div>
        );
        break;
      case "whoami":
        output = (
          <div className="space-y-1 text-[#e0def4]">
            <div>
              Mahmoud Ahmed · Alexandria, Egypt · Full-Stack Software Engineer
            </div>
            <div className="text-[#908caa]">
              B.Sc. in Data Science (3.6/4.0, Jul 2026) · TypeScript, React,
              Next.js, NestJS, Express, PostgreSQL.
            </div>
          </div>
        );
        break;
      case "stack":
      case "skills":
        output = (
          <div className="space-y-1.5 mt-1 text-[#e0def4]">
            <div>
              <span className="text-[#9ccfd8] font-bold">Frontend:</span>{" "}
              TypeScript, React, Next.js, TanStack Query, Tailwind CSS,
              shadcn/ui
            </div>
            <div>
              <span className="text-[#ebbcba] font-bold">Backend:</span>{" "}
              Node.js, NestJS, Express.js 5, GraphQL, tRPC, ASP.NET Core
            </div>
            <div>
              <span className="text-[#c4a7e7] font-bold">Data &amp; Cloud:</span>{" "}
              PostgreSQL, Drizzle ORM, Prisma, Redis, BullMQ, Docker, AWS S3
            </div>
          </div>
        );
        break;
      case "projects":
        output = (
          <div className="space-y-1.5 mt-1">
            <div>
              <span className="text-[#ebbcba]">01.</span>{" "}
              <a
                href="https://skillflow-web-nu.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9ccfd8] hover:underline font-bold"
              >
                SkillFlow
              </a>{" "}
              — Full-stack React Flow + NestJS GraphQL app (graduation project)
            </div>
            <div>
              <span className="text-[#ebbcba]">02.</span>{" "}
              <a
                href="https://graphora-visualizer.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9ccfd8] hover:underline font-bold"
              >
                Graphora
              </a>{" "}
              — Full-stack graph visualization monorepo with BullMQ workers
            </div>
            <div>
              <span className="text-[#ebbcba]">03.</span>{" "}
              <a
                href="https://swiftshift-scheduler.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9ccfd8] hover:underline font-bold"
              >
                Swift Shift
              </a>{" "}
              — Employee scheduling platform (Next.js, tRPC, Drizzle)
            </div>
            <div>
              <span className="text-[#ebbcba]">04.</span>{" "}
              <a
                href="https://shafei.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9ccfd8] hover:underline font-bold"
              >
                Shafei Vehicle Management
              </a>{" "}
              — Production Express 5 / PostgreSQL / Redis fleet app
            </div>
          </div>
        );
        break;
      case "experience":
        output = (
          <div className="space-y-2 mt-1">
            <div>
              <div className="font-bold text-[#e0def4]">
                Software Developer (Freelance) — Shafei Vehicle Management
              </div>
              <div className="text-[#908caa] text-xs">
                Apr – Aug 2025 · Express 5, PostgreSQL, Redis, AWS S3, Next.js 15
              </div>
            </div>
            <div>
              <div className="font-bold text-[#e0def4]">
                Instructor &amp; Content Writer — HackerRank Campus Club
              </div>
              <div className="text-[#908caa] text-xs">
                Feb 2024 – Dec 2025 · Mentored 50+ students in Java &amp; OOP
              </div>
            </div>
            <div>
              <div className="font-bold text-[#e0def4]">
                .NET Web Trainee — Digital Egypt Pioneers Initiative
              </div>
              <div className="text-[#908caa] text-xs">
                Apr – Oct 2024 · ASP.NET Core MVC, Web API, SQL Server
              </div>
            </div>
          </div>
        );
        break;
      case "github":
      case "contact":
        output = (
          <div className="space-y-1">
            <div>
              Email:{" "}
              <a
                href="mailto:mahmuud.ahmed.cs@gmail.com"
                className="text-[#9ccfd8] hover:underline font-bold"
              >
                mahmuud.ahmed.cs@gmail.com
              </a>
            </div>
            <div>
              GitHub:{" "}
              <a
                href="https://github.com/ma-hmuud"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9ccfd8] hover:underline font-bold"
              >
                github.com/ma-hmuud
              </a>
            </div>
            <div>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/mahmuud"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9ccfd8] hover:underline font-bold"
              >
                linkedin.com/in/mahmuud
              </a>
            </div>
          </div>
        );
        break;
      case "clear":
        setHistory([]);
        setInput("");
        setCursorPos(0);
        return;
      case "sudo":
      case "su":
        output = (
          <span className="text-[#eb6f92]">
            Permission denied: you don&apos;t have root privileges here.
          </span>
        );
        break;
      case "date":
        output = new Date().toUTCString();
        break;
      default:
        output = `Command not found: ${cmd}. Type 'help' to list commands.`;
    }

    setHistory((prev) => [...prev, { input: cmd, output }]);
    setInput("");
    setCursorPos(0);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleSelect = (e: React.SyntheticEvent<HTMLInputElement, Event>) => {
    setCursorPos(e.currentTarget.selectionStart || 0);
  };

  return (
    <div className="border border-[#2c283d] rounded-xl bg-[#0d0c13] font-mono text-xs sm:text-sm flex flex-col h-[62vh] sm:h-[460px] relative w-full overflow-hidden shadow-2xl">
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#14121d] border-b border-[#2c283d]">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#eb6f92]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#f6c177]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#9ccfd8]" />
          </div>
          <span className="text-xs text-[#908caa] tracking-wider uppercase">
            mahmoud@dev:~
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          {["help", "skills", "projects", "experience", "clear"].map(
            (quickCmd) => (
              <button
                key={quickCmd}
                type="button"
                onClick={() => runCommand(quickCmd)}
                className="px-2.5 py-0.5 rounded-full text-[11px] border border-[#2c283d] bg-[#0d0c13] text-[#908caa] hover:text-[#ebbcba] hover:border-[#ebbcba]/50 transition-colors cursor-pointer"
              >
                {quickCmd}
              </button>
            )
          )}
        </div>
      </div>

      {/* Scrollback */}
      <div
        ref={containerRef}
        onClick={() => inputRef.current?.focus()}
        className="flex-1 overflow-y-auto space-y-3.5 p-4 sm:p-5 scroll-smooth text-[#e0def4] cursor-text"
      >
        {history.map((cmd, i) => (
          <div key={i}>
            <div className="flex gap-2">
              <span className="text-[#ebbcba] shrink-0">mahmoud@dev:~$</span>
              <span className="text-[#e0def4] break-all">{cmd.input}</span>
            </div>
            <div className="text-[#908caa] pl-4 mt-1.5 leading-relaxed">
              {cmd.output}
            </div>
          </div>
        ))}

        <form onSubmit={handleCommand} className="flex gap-2 pt-1 relative">
          <span className="text-[#ebbcba] shrink-0">mahmoud@dev:~$</span>
          <div className="relative flex-1 flex items-center min-h-6">
            <span className="text-[#e0def4] whitespace-pre">
              {input.slice(0, cursorPos)}
            </span>
            <motion.span
              layout
              initial={{ opacity: 1 }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{
                opacity: { duration: 1.1, repeat: Infinity, ease: "easeInOut" },
                layout: { type: "tween", duration: 0.08, ease: "easeOut" },
              }}
              className="inline-block w-2 h-4 bg-[#c4a7e7] shrink-0"
            />
            <span className="text-[#e0def4] whitespace-pre">
              {input.slice(cursorPos)}
            </span>
            {!input && (
              <span className="text-[#6e6a86] ml-2 pointer-events-none text-xs">
                type &apos;help&apos;...
              </span>
            )}

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setCursorPos(e.target.selectionStart || 0);
              }}
              onSelect={handleSelect}
              onKeyUp={handleSelect}
              onMouseUp={handleSelect}
              className="absolute inset-0 opacity-0 cursor-text w-full"
              autoComplete="off"
              spellCheck="false"
              aria-label="Interactive terminal command input"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
