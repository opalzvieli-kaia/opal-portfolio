import type { ReactNode } from "react";
import type { CaseStudy } from "./case-studies";
import { ProjectShowcase } from "./showcase";

export type ProjectLink = { label: string; href: string };

export function ProjectActions({ links }: { links: ProjectLink[] }) {
  return (
    <div className="action-row">
      {links.map(({ label, href }, index) => (
        <a key={href} className={index === 0 ? "button" : "button button-outline"} href={href}>{label}</a>
      ))}
    </div>
  );
}

function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="case-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

const sections = [
  ["overview", "Overview"],
  ["challenge", "Challenge"],
  ["solution", "Solution"],
  ["technical-approach", "Technical approach"],
  ["architecture", "Architecture & workflow"],
  ["features", "Key features"],
  ["technology", "Technology stack"],
  ["showcase", "Project showcase"],
  ["takeaways", "Results & key takeaways"],
  ["project-links", "Demo & repository"],
] as const;

export function CaseStudyContent({ study, links, slug }: { study: CaseStudy; links: ProjectLink[]; slug: string }) {
  const sectionId = (id: (typeof sections)[number][0]) => `${slug}-${id}`;

  return (
    <div className="case-layout">
      <nav className="case-index" aria-label="In this case study">
        <p className="eyebrow">In this case study</p>
        <ul>
          {sections.map(([id, label]) => <li key={id}><a href={`#${sectionId(id)}`}>{label}</a></li>)}
        </ul>
      </nav>

      <div className="case-content">
        <CaseSection id={sectionId("overview")} title="Project overview">
          <p>{study.overview}</p>
          <div className="case-contribution">
            <h3>My contribution</h3>
            <p>{study.contribution}</p>
          </div>
        </CaseSection>

        <CaseSection id={sectionId("challenge")} title="The challenge"><p>{study.challenge}</p></CaseSection>
        <CaseSection id={sectionId("solution")} title="The solution"><p>{study.solution}</p></CaseSection>

        <CaseSection id={sectionId("technical-approach")} title="Technical approach">
          <ol className="case-method">
            {study.approach.map(({ title, description }) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection id={sectionId("architecture")} title="System architecture & workflow">
          <figure className="case-workflow">
            <figcaption>
              <h3>{study.workflow.label}</h3>
              <p>{study.workflow.description}</p>
            </figcaption>
            <ol className={study.workflow.layout === "roles" ? "workflow-steps workflow-roles" : "workflow-steps"} role="list">
              {study.workflow.steps.map(({ title, description }) => (
                <li key={title}>
                  <span aria-hidden="true" className="workflow-marker" />
                  <div><h4>{title}</h4><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </figure>
        </CaseSection>

        <CaseSection id={sectionId("features")} title="Key features">
          <ul className="case-features" role="list">
            {study.features.map(({ title, description }) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection id={sectionId("technology")} title="Technology stack">
          <dl className="case-stack">
            {study.stack.map(({ title, description }) => (
              <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        </CaseSection>

        <CaseSection id={sectionId("showcase")} title="Project showcase">
          <ProjectShowcase images={study.images} />
        </CaseSection>

        <CaseSection id={sectionId("takeaways")} title="Results & key takeaways">
          {study.takeaways.map((text) => <p key={text}>{text}</p>)}
        </CaseSection>

        <CaseSection id={sectionId("project-links")} title="Live demo & GitHub repository">
          <ProjectActions links={links} />
          <h3 className="case-sources-heading">Implementation sources</h3>
          <ul className="case-sources" role="list">
            {study.sources.map(({ label, href }) => <li key={href}><a className="text-link" href={href}>{label}</a></li>)}
          </ul>
        </CaseSection>
      </div>
    </div>
  );
}
