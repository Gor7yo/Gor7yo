import { motion } from "framer-motion";
import { experience } from "../../data/resume";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./Experience.module.css";

const Tags = ({ items, label }: { items: string[]; label: string }) => (
  <ul className={styles.tags} aria-label={label}>
    {items.map((t) => (
      <li key={t} className={styles.tag}>
        {t}
      </li>
    ))}
  </ul>
);

export const Experience = () => (
  <section id="experience" className="section" aria-labelledby="experience-title">
    <div className="container">
      <SectionHeading index="04" label="Experience" id="experience-title">
        Work <span className="textGradient">Experience</span>
      </SectionHeading>

      <ol className={styles.timeline}>
        {experience.map((it, i) => (
          <motion.li
            key={it.company + it.period}
            className={styles.item}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.head}>
              <div>
                <h3 className={styles.role}>{it.role}</h3>
                <p className={styles.company}>@ {it.company}</p>
              </div>
              <span className={styles.period}>{it.period}</span>
            </div>
            <Tags items={it.stack} label={`Stack at ${it.company}`} />
            <ul className={styles.points}>
              {it.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);
