import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected software projects, product explorations and system architecture work by Asimwe Manyusi Alphonce.",
};

export default function WorkPage() {
  return (
    <div className="page-shell section-shell">
      <div className="page-intro">
        <p className="eyebrow">PROJECT ARCHIVE</p>
        <h1>Selected work<span className="hero-period">.</span></h1>
        <p>A collection of products, experiments and systems I have helped shape. Each project is presented with its context, approach and current level of completion.</p>
      </div>
      <div className="archive-note"><span className="eyebrow-dot" /> PROJECT STATUS IS SHOWN TRANSPARENTLY — NOT EVERY PROJECT IS PRODUCTION-READY.</div>
      <div className="project-grid archive-grid">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}