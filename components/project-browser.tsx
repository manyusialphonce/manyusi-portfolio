"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export function ProjectBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    []
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const searchable = [
        project.name,
        project.category,
        project.description,
        project.summary,
        ...project.stack,
      ].join(" ").toLowerCase();
      return matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [category, query]);

  return (
    <div className="project-browser">
      <div className="project-tools">
        <label className="project-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or technologies"
          />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /></button>}
        </label>
        <p className="result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className="filter-list" role="group" aria-label="Filter projects by category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "filter-chip selected" : "filter-chip"}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {filtered.length > 0 ? (
        <div className="project-grid archive-grid">
          {filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      ) : (
        <div className="no-results">
          <h2>No matching projects.</h2>
          <p>Try a different search term or clear the selected category.</p>
          <button className="text-link" type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters <X size={15} /></button>
        </div>
      )}
    </div>
  );
}