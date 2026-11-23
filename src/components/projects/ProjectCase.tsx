import { motion } from "framer-motion";
import { useState } from "react";
import type { FeaturedProject } from "../../data/projects";
import { ProjectLinks } from "./ProjectLinks";
import { SystemMap } from "./SystemMap";
import styles from "./ProjectCase.module.css";

/** Must match the nth-child rule in ProjectCase.module.css. */
const MOBILE_HIGHLIGHTS = 3;

const Visual = ({ project }: { project: FeaturedProject }) => {
  const { image, diagram } = project;
  return (
    <figure className={styles.frame}>
      <div className={styles.frameBar} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>{image ? image.host : diagram?.path}</span>
      </div>
      {image ? (
        <img
          className={styles.shot}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      ) : (
        diagram && <SystemMap diagram={diagram} />
      )}
      <figcaption className="visuallyHidden">
        {image ? "Screenshot of the live site" : "Architecture overview"}
      </figcaption>
    </figure>
  );
};

export const ProjectCase = ({
  project,
  reverse,
}: {
  project: FeaturedProject;
  reverse: boolean;
}) => {
  const titleId = `project-${project.slug}`;
  const listId = `${titleId}-highlights`;
  // On narrow screens only the first highlights are shown until expanded (see CSS).
  const [expanded, setExpanded] = useState(false);
  const hiddenOnMobile = Math.max(0, project.highlights.length - MOBILE_HIGHLIGHTS);

  return (
    <motion.article
      className={`${styles.case} ${reverse ? styles.reverse : ""}`}
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.visual}>
        <Visual project={project} />
      </div>

      <div className={styles.body}>
        <p className={styles.kind}>{project.kind}</p>
        <h3 id={titleId} className={styles.title}>
          {project.title}
        </h3>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.summary}>{project.summary}</p>

        <dl className={styles.facts}>
          {project.facts.map((f) => (
            <div key={f.label} className={styles.fact}>
              <dt className={styles.factLabel}>{f.label}</dt>
              <dd className={styles.factValue}>{f.value}</dd>
            </div>
          ))}
        </dl>

        <h4 className={styles.subhead}>What I built</h4>
        <ul
          id={listId}
          className={`${styles.highlights} ${expanded ? "" : styles.collapsed}`}
        >
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        {hiddenOnMobile > 0 && (
          <button
            type="button"
            className={styles.more}
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show less" : `Show all ${project.highlights.length}`}
          </button>
        )}

        <h4 className="visuallyHidden">Tech stack</h4>
        <ul className={styles.stack}>
          {project.stack.map((t) => (
            <li key={t} className={styles.tag}>
              {t}
            </li>
          ))}
        </ul>

        <div className={styles.links}>
          <ProjectLinks links={project.links} project={project.title} />
        </div>
      </div>
    </motion.article>
  );
};
