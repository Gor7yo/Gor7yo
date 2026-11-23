import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../../data/projects";
import { profile } from "../../data/resume";
import { ProjectCase } from "../projects/ProjectCase";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./Projects.module.css";

export const Projects = () => (
  <section id="projects" className="section" aria-labelledby="projects-title">
    <div className="container">
      <SectionHeading
        index="02"
        label="Projects"
        id="projects-title"
        intro="Real projects from my GitHub: what each one does, how it is built, and links to the live site and the source code."
      >
        Selected <span className="textGradient">Work</span>
      </SectionHeading>

      {featuredProjects.map((p, i) => (
        <ProjectCase key={p.slug} project={p} reverse={i % 2 === 1} />
      ))}

      <a
        className={styles.all}
        href={`${profile.github}?tab=repositories`}
        target="_blank"
        rel="noopener noreferrer"
      >
        All repositories on GitHub <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  </section>
);
