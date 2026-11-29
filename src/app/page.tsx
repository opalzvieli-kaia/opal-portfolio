import { ArrowDownRight, GraduationCap } from "lucide-react";
import { DataNetwork } from "./data-network";
import { profileLinks, skills } from "./profile";
import { projects } from "./projects/data";
import { ProjectGallery } from "./projects/gallery";

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Data Science &amp; Engineering · Technion</p>
          <h1 id="hero-title">Hi, I&apos;m Opal. <em>Data, AI &amp; Beyond.</em></h1>
          <p className="intro">
            I&apos;m a Data Science and Engineering student at the Technion, interested in
            how AI and data analytics can inform the intelligent systems and products we build.
          </p>
          <p className="availability">Open to full-time &amp; student opportunities.</p>
          <div className="action-row">
            <a className="button" href="#work">Explore My Projects <ArrowDownRight size={16} aria-hidden="true" /></a>
            <a className="button button-outline" href={profileLinks.github}>GitHub</a>
          </div>
        </div>
        <DataNetwork />
      </section>

      <dl className="portfolio-stats shell" aria-label="Academic snapshot">
        <div><dt>Academic projects</dt><dd>{projects.length}</dd></div>
        <div><dt>Expected graduation</dt><dd>2027</dd></div>
        <div><dt>Technion</dt><dd>B.Sc.</dd></div>
      </dl>

      <section className="section shell" id="work" aria-labelledby="work-title">
        <div className="section-heading scroll-reveal">
          <h2 id="work-title">Academic <em>projects.</em></h2>
        </div>
        <ProjectGallery />
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="shell about-inner">
          <div className="about-copy scroll-reveal">
            <h2 id="about-title">A little <em>about me.</em></h2>
            <p>
              I&apos;m a Data Science and Engineering student at the Technion&apos;s Faculty of
              Data and Decision Sciences, with hands-on academic experience in AI agents,
              LLM-powered applications, and data-driven solutions.
            </p>
            <p>
              I enjoy exploring complex problems, understanding how systems work, and
              transforming data into meaningful insights and practical solutions. I&apos;m
              particularly interested in the intersection of data, artificial intelligence,
              and product development.
            </p>
          </div>
          <div className="education-card scroll-reveal">
            <div className="education-label eyebrow">
              <GraduationCap size={20} aria-hidden="true" />
              Education
            </div>
            <h3>Technion – Israel Institute of Technology</h3>
            <p>B.Sc. in Data Science and Engineering</p>
            <p>Faculty of Data and Decision Sciences</p>
            <p className="education-date">Expected graduation: 2027</p>
          </div>
        </div>
      </section>

      <section className="section shell" id="skills" aria-labelledby="skills-title">
        <div className="section-heading scroll-reveal">
          <h2 id="skills-title">Skills &amp; <em>tools.</em></h2>
        </div>
        <div className="skills-grid">
          {skills.map(({ title, topics }) => (
            <div className="skill-group scroll-reveal" key={title}>
              <h3>{title}</h3>
              <ul className="topic-list" role="list">{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="contact shell scroll-reveal" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let&apos;s build <em>something meaningful.</em></h2>
        <p>Open to full-time and student opportunities in Data, AI, Product &amp; Technology.</p>
        <div className="action-row">
          <a className="button" href={profileLinks.linkedin}>LinkedIn</a>
          <a className="button button-outline" href={profileLinks.github}>GitHub</a>
        </div>
      </section>
    </>
  );
}
