import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { ProjectClient } from "./project-client";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  // We no longer read raw Markdown READMEs. 
  // We pass the rich project data directly to the client for a bespoke UI rendering.
  return <ProjectClient project={project} />;
}
