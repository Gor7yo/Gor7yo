import { motion } from "framer-motion";
import { Database, Layers, Monitor, Server, Wrench } from "lucide-react";
import { alsoUsed, skillGroups } from "../../data/resume";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./Skills.module.css";

const ICONS = [Monitor, Server, Database, Wrench];

export const Skills = () => (
  <section id="skills" className="section" aria-labelledby="skills-title">
    <div className="container">
      <SectionHeading
        index="03"
        label="Skills"
        id="skills-title"
        intro="The stack I work with day to day, grouped the way I use it."
      >
        Technical <span className="textGradient">Skills</span>
      </SectionHeading>

      <div className={styles.grid}>
        {skillGroups.map((g, i) => {
          const Icon = ICONS[i] ?? Layers;
          return (
            <motion.div
              key={g.title}
              className={styles.group}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <h3 className={styles.groupTitle}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={18} />
                </span>
                {g.title}
              </h3>
              <ul className={styles.chips}>
                {g.items.map((item) => (
                  <li key={item} className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className={styles.also}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h3 className={styles.alsoTitle}>
          <Layers size={16} aria-hidden="true" /> Also used in my projects
        </h3>
        <ul className={styles.chips}>
          {alsoUsed.map((s) => (
            <li key={s} className={`${styles.chip} ${styles.chipMuted}`}>
              {s}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </section>
);
