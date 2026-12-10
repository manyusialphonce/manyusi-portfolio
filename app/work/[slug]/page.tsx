import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.description } : { title: "Project not found" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="page-shell section-shell case-study">
      <Link className="back-link" href="/work/"><ArrowLeft size={15} /> Back to work</Link>
      <div className={`case-hero project-art project-art-${project.accent} project-art-${project.slug}`}>
        <span className="project-art-grid" />
        <span className="case-monogram">{project.monogram}</span>
        <span className="project-art-caption">{project.category}</span>
      </div>
      <div className="case-heading">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}<span className="hero-period">.</span></h1>
          <p className="case-summary">{project.summary}</p>
        </div>
        <span className="status-label">{project.status}</span>
      </div>
      <div className="case-facts">
        <div><span>MY ROLE</span><p>{project.role}</p></div>
        <div><span>TECHNOLOGIES</span><p>{project.stack.join(" · ")}</p></div>
        <div><span>REPOSITORY</span><a href={project.repository} target="_blank" rel="noreferrer">View source <ArrowUpRight size={14} /></a></div>
      </div>
      <div className="case-content">
        <section><p className="eyebrow">THE CONTEXT</p><h2>Why this exists.</h2><p>{project.context}</p></section>
        <section><p className="eyebrow">THE APPROACH</p><h2>How it is shaped.</h2><ul>{project.approach.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><p className="eyebrow">REPOSITORY EVIDENCE</p><h2>What is documented.</h2><p>{project.evidence}</p></section>
        <section className="case-limitations"><p className="eyebrow">SCOPE & LIMITATIONS</p><h2>What remains clear.</h2><p>{project.limitations}</p></section>
      </div>
      <div className="case-end"><Link className="text-link" href="/work/"><ArrowLeft size={16} /> Explore more work</Link><a className="text-link" href={project.repository} target="_blank" rel="noreferrer"><Github size={16} /> Open repository <ArrowUpRight size={15} /></a></div>
    </div>
  );
}