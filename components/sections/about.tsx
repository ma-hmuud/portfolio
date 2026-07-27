"use client";

import { motion } from "motion/react";
import Image from "next/image";
import {
  Briefcase,
  Code2,
  GraduationCap,
  Download,
  Github,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const experience = [
  {
    role: "Software Developer",
    company: "Shafei Vehicle Management App",
    period: "Apr 2025 – Aug 2025",
    type: "Freelance",
    description:
      "Architected RESTful APIs with Express.js 5, PostgreSQL, Redis, and Drizzle ORM. Designed 10+ schemas and integrated AWS S3/SendGrid/Wasender. Collaborated on Next.js 15 frontend, improving load time by 40%.",
  },
];

const education = [
  {
    degree: "Bachelor of Data Science",
    institution: "Alexandria University",
    period: "Oct 2022 – Jul 2026",
    details: "Faculty of Computer and Data Science • CGPA: 3.6/4.0",
  },
  {
    degree: ".NET Web Trainee",
    institution: "Digital Egypt Pioneers Initiative",
    period: "Apr 2024 – Oct 2024",
    details:
      "Intensive full-stack training covering ASP.NET Core MVC, Web API, Entity Framework Core, and SQL Server; co-led a team of 3 to build and ship an educational platform.",
  },
];

const volunteer = {
  role: "Instructor & Content Writer",
  organization: "HackerRank Campus Club",
  period: "Feb 2024 – Dec 2025",
  description:
    "Mentored 50+ students in Java and problem-solving, and authored 5+ Java OOP workshops.",
};

const skillCategories = [
  {
    name: "Programming Languages",
    skills: ["TypeScript", "JavaScript", "C#", "SQL", "Python", "Java"],
  },
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TanStack Query", "Tailwind CSS", "shadcn/ui"],
  },
  {
    name: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "Nest.js",
      "ASP.NET Core MVC",
      "ASP.NET Web API",
      "RESTful APIs",
      "GraphQL",
    ],
  },
  {
    name: "Databases & ORM",
    skills: [
      "PostgreSQL",
      "SQL Server",
      "Drizzle ORM",
      "Prisma",
      "Entity Framework Core",
      "Redis",
    ],
  },
  {
    name: "Auth & Cloud",
    skills: ["OAuth2 (BetterAuth)", "AWS S3", "JWT"],
  },
  {
    name: "DevOps & Messaging",
    skills: ["Git", "GitHub Actions", "Vercel", "Docker", "BullMQ"],
  },
  {
    name: "Development Practices",
    skills: [
      "OOP",
      "SOLID Principles",
      "Design Patterns",
      "Clean Architecture",
      "Zod Validation",
      "Agile",
      "Unit testing",
    ],
  },
];

export function About() {
  return (
    <section id="about" className="pt-40 pb-24 relative bg-muted/20">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Bio Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            {/* <div className="mb-8 relative w-48 h-48 md:w-64 md:h-64 group">
              <div className="absolute inset-0 bg-accent/10 translate-x-3 translate-y-3 border border-accent/20 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"></div>
              <Image
                src="/profile.webp"
                alt="Mahmoud Ahmed"
                fill
                className="object-cover border border-border transition-all duration-500 relative z-10"
                priority
                sizes="(max-width: 768px) 192px, 256px"
              />
            </div> */}

            <div className="inline-flex items-center rounded-none border border-border/50 bg-background/50 px-3 py-1.5 text-sm font-medium text-muted-foreground mb-6">
              Hi, I&#39;m
            </div>

            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
              Mahmoud Ahmed.
            </h1>
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8 text-muted-foreground">
              Passionate about{" "}
              <span className="bg-linear-to-r from-accent to-blue-500 bg-clip-text text-transparent font-bold">
                Building new things.
              </span>
            </h2>

            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Results-driven Junior Full Stack Developer with hands-on
                experience building scalable web applications using the
                Next.js/React ecosystem and Node.js. Proven ability to architect
                complex systems, optimize database performance, and collaborate
                effectively in agile environments.
              </p>
              <p>
                Recently graduated with a Bachelor Degree in Data Science with a
                CGPA of 3.6/4.0 from Alexandria University.
              </p>

              <div className="mt-8 flex md:flex-row flex-col gap-4">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-none h-14 px-8 text-base border-border/50 hover:bg-muted/50 hover:text-primary transition-all hover:-translate-y-1"
                >
                  <a href="/Mahmoud_Ahmed_Resume.pdf" download>
                    <Download className="mr-2 h-5 w-5" />
                    Download Resume
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-none h-14 px-8 text-base border-border/50 hover:bg-muted/50 hover:text-primary transition-all hover:-translate-y-1"
                >
                  <a href="https://github.com/ma-hmuud" target="_blank">
                    <Github className="mr-2 h-5 w-5" />
                    GitHub
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-none h-14 px-8 text-base border-border/50 hover:bg-muted/50 hover:text-primary transition-all hover:-translate-y-1"
                >
                  <a
                    href="https://www.linkedin.com/in/ma-hmuud"
                    target="_blank"
                  >
                    <Linkedin className="mr-2 h-5 w-5" />
                    LinkedIn
                  </a>
                </Button>
              </div>

              <div className="glass-panel p-6 rounded-none mt-12">
                <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">
                  Volunteer Work
                </h4>
                <p className="font-medium text-foreground mb-1">
                  {volunteer.role}{" "}
                  <span className="text-muted-foreground">
                    @ {volunteer.organization}
                  </span>
                </p>
                <p className="text-sm opacity-80">{volunteer.description}</p>
              </div>
            </div>
          </motion.div>

          {/* Timeline & Skills Side */}
          <div className="lg:col-span-7 space-y-16">
            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-2.5 rounded-none bg-accent/10 text-accent">
                  <Briefcase size={24} />
                </div>
                <h3 className="text-2xl font-bold">Experience</h3>
              </div>

              <div className="space-y-6">
                {experience.map((exp, i) => (
                  <div
                    key={i}
                    className="glass-panel p-6 sm:p-8 rounded-none hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
                      <div>
                        <h4 className="text-lg font-bold">{exp.role}</h4>
                        <p className="text-accent text-sm font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="px-2.5 py-1 bg-foreground/5 rounded-none border border-border/50"
                      >
                        {exp.type}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mb-4 font-medium">
                      {exp.period}
                    </div>
                    <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-2.5 rounded-none bg-accent/10 text-accent">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-2xl font-bold">Education</h3>
              </div>

              <div className="space-y-6">
                {education.map((edu, i) => (
                  <div
                    key={i}
                    className="glass-panel p-8 rounded-none hover:bg-muted/30 transition-colors"
                  >
                    <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                    <p className="text-accent text-sm font-medium mb-4">
                      {edu.institution}
                    </p>
                    <div className="flex flex-col gap-3 text-sm">
                      <span className="bg-background px-3 py-2 rounded-none border border-border/50 font-medium leading-relaxed">
                        {edu.details}
                      </span>
                      <span className="text-muted-foreground font-medium">
                        {edu.period}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-2.5 rounded-none bg-accent/10 text-accent">
                  <Code2 size={24} />
                </div>
                <h3 className="text-2xl font-bold">Skills & Technologies</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                {skillCategories.map((category) => (
                  <div key={category.name}>
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                      {category.name}
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-sm bg-background px-3 py-1.5 hover:border-accent/50 hover:text-accent transition-colors cursor-default shadow-sm"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
