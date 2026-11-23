import { motion } from "framer-motion";
import { highlights } from "../../data/resume";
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

const AVAILABILITY = ["Open to work", "Can start within one month", "Open to relocation"];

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
            I'm a <strong>Fullstack Developer</strong> with 3+ years of commercial
            freelance experience, building web applications end-to-end — from
            requirements and architecture to <strong>production deployment</strong>.
          </p>
          <p>
            I'm strongest in <strong>React / Next.js and TypeScript</strong> on the
            frontend and <strong>Node.js / NestJS with PostgreSQL</strong> on the
            backend. I'm used to owning projects solo, talking to clients directly
            and delivering on deadlines.
          </p>
          <p>
            Now I'm looking to join a product team where I can grow and take
            ownership of meaningful features.
          </p>

          <ul className={styles.availability} aria-label="Availability">
            {AVAILABILITY.map((a) => (
              <li key={a}>
                <span className={styles.check} aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.ul
          className={styles.stats}
          aria-label="Results from my work"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {highlights.map((s) => (
            <li key={s.label} className={styles.stat}>
              {s.prefix && <span className={styles.statPrefix}>{s.prefix}</span>}
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  </section>
);
