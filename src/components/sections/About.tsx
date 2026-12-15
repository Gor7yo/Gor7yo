import { motion } from "framer-motion";
import { highlights, profile } from "../../data/resume";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./About.module.css";

const fade = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const About = () => (
  <section id="about" className="section" aria-labelledby="about-title">
    <div className="container">
      <SectionHeading index="01" label="About" id="about-title">
        About <span className="textGradient">Me</span>
      </SectionHeading>

      <div className={styles.grid}>
        <motion.div
          className={styles.text}
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <p>
            I've worked with clients on <strong>Upwork</strong> since March 2024.
            I build responsive dashboards with{" "}
            <strong>React, Next.js and TypeScript</strong> and connect them to REST APIs.
          </p>
          <p>
            On the backend, I work with <strong>Node.js, NestJS and PostgreSQL</strong>.
            For STALZONE INFO, I used the official EXBO API to help players compare
            current listings with past sales.
          </p>
          <p>
            I've spent about a year working with other developers on pull requests,
            code reviews, debugging and basic tests.
          </p>

          <ul className={styles.availability} aria-label="Location and availability">
            {[profile.location, profile.status].map((a) => (
              <li key={a}>
                <span className={styles.check} aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.ul
          className={styles.stats}
          aria-label="At a glance"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {highlights.map((s) => (
            <li key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  </section>
);
