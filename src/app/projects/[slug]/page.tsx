import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteUrl } from "../../../site";
import { ProjectArtwork } from "../artwork";
import { CaseStudyContent, ProjectActions } from "../case-study";
import { caseStudies } from "../case-studies";
import { projects } from "../data";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { title, summary, slug } = await getProject(params);
  const url = new URL(`projects/${slug}/`, siteUrl);
  return {
    title,
    description: summary,
    alternates: { canonical: url.href },
    openGraph: { title: `${title} | Opal Zvieli`, description: summary, type: "article", url },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={
      <div className="project-detail shell">
        <Link className="text-link" href="/#work">All projects</Link>
        <p className="detail-summary" role="status">Loading project…</p>
      </div>
    }>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const study = caseStudies[project.slug];
  const preview = study?.images[0];
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article className="project-detail shell">
      <Link className="text-link" href="/#work">All projects</Link>
      <header className="detail-hero">
        <div>
          <p className="eyebrow">{project.categories.join(" · ")}</p>
          <h1>{project.title}</h1>
          <p className="detail-summary">{project.summary}</p>
          {project.links && <ProjectActions links={project.links} />}
        </div>
        {preview ? (
          <figure className="case-preview">
            <a href={`#${project.slug}-showcase`}>
              <Image src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} loading="eager" unoptimized />
              <span>View project showcase <ArrowRight size={17} aria-hidden="true" /></span>
            </a>
          </figure>
        ) : <ProjectArtwork variant={project.artwork} />}
      </header>
      {study && project.links ? <CaseStudyContent study={study} links={project.links} slug={project.slug} /> : (
        <div className="detail-body">
          <div className="detail-story">
            <section aria-labelledby={`${project.slug}-overview-title`}>
              <h2 id={`${project.slug}-overview-title`}>Overview</h2>
              <p>{project.context}</p>
            </section>
            <section aria-labelledby={`${project.slug}-approach-title`}>
              <h2 id={`${project.slug}-approach-title`}>Approach</h2>
              <ul>
                {project.approach.map((step) => <li key={step}>{step}</li>)}
              </ul>
            </section>
          </div>
          <section className="detail-topics" aria-labelledby={`${project.slug}-topics-title`}>
            <h2 id={`${project.slug}-topics-title`}>Tools &amp; methods</h2>
            <ul className="topic-list" role="list">
              {project.topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </section>
        </div>
      )}
      <nav className="project-pagination" aria-label="More projects">
        {previous && (
          <Link href={`/projects/${previous.slug}`} className="project-prev">
            <span className="eyebrow"><ArrowLeft size={15} aria-hidden="true" /> Previous project</span>
            <span>{previous.title}</span>
          </Link>
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="project-next">
            <span className="eyebrow">Next project <ArrowRight size={15} aria-hidden="true" /></span>
            <span>{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
