import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, moreProjects } from "../../data/projects";
import { profile } from "../../data/resume";
import { ProjectCase } from "../projects/ProjectCase";
import { ProjectLinks } from "../projects/ProjectLinks";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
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

      <h3 className={styles.moreTitle}>More on GitHub</h3>

      <ul className={styles.grid}>
        {moreProjects.map((p, i) => (
          <motion.li
            key={p.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className={styles.card}>
              <p className={styles.kind}>{p.kind}</p>
              <h4 className={styles.name}>{p.title}</h4>
              <p className={styles.desc}>{p.summary}</p>
              <ul className={styles.tags} aria-label="Tech stack">
                {p.stack.map((t) => (
                  <li key={t} className={styles.tag}>
                    {t}
                  </li>
                ))}
              </ul>
              <ProjectLinks links={p.links} project={p.title} size="sm" />
            </TiltCard>
          </motion.li>
        ))}
      </ul>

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
