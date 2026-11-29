"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProjectArtwork } from "./artwork";
import { categories, projects } from "./data";
import { getProjectPreview } from "./media";

const filters = ["All Projects", ...categories] as const;

export function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Projects");
  const visibleProjects = filter === "All Projects"
    ? projects
    : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {filters.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={filter === option}
            aria-controls="project-grid"
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="project-grid" id="project-grid">
        {visibleProjects.map(({ slug, title, categories, summary, artwork, featured, topics }) => {
          const preview = getProjectPreview(slug);
          return (
            <article className={featured ? "project-card featured-card scroll-reveal" : "project-card scroll-reveal"} key={slug}>
              <Link className="project-link" href={`/projects/${slug}`} aria-labelledby={`card-${slug}`}>
                {preview ? (
                  <div className="project-visual">
                    <Image
                      src={preview.src}
                      alt={preview.alt}
                      width={preview.width}
                      height={preview.height}
                      unoptimized
                    />
                  </div>
                ) : <ProjectArtwork variant={artwork} />}
                <div className="project-copy">
                  <div className="card-labels">
                    {featured && <span className="featured-label">Featured project</span>}
                    <p className="eyebrow">{categories[0]}</p>
                  </div>
                  <h3 id={`card-${slug}`}>{title}</h3>
                  <p>{summary}</p>
                  <ul className="topic-list card-topics" aria-label="Tools and methods" role="list">
                    {topics.slice(0, 4).map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                  <span className="project-cta" aria-hidden="true">
                    View project <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </>
  );
}
