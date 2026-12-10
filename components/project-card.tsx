import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link className={`project-art project-art-${project.accent} project-art-${project.slug}`} href={`/work/${project.slug}/`} aria-label={`View ${project.name} case study`}>
        <span className="project-art-grid" />
        <span className="project-monogram">{project.monogram}</span>
        <span className="project-art-caption">{project.category}</span>
        <span className="project-art-arrow"><ArrowUpRight size={19} /></span>
      </Link>
      <div className="project-card-meta">
        <div>
          <p className="project-category">{project.category}</p>
          <h3><Link href={`/work/${project.slug}/`}>{project.name}</Link></h3>
        </div>
        <span className="status-label">{project.status}</span>
      </div>
      <p className="project-description">{project.description}</p>
      <p className="project-role">{project.role}</p>
      <div className="tag-list">{project.stack.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div>
    </article>
  );
}