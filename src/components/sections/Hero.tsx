import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "../../data/resume";
import { GithubIcon } from "../ui/GithubIcon";
import { MagneticButton } from "../ui/MagneticButton";
import styles from "./Hero.module.css";

const ROLES = [
  "Fullstack Developer",
  "React / Node.js / TypeScript",
  "Next.js / NestJS / PostgreSQL",
] as const;

const useTypewriter = (
  words: readonly string[],
  enabled: boolean,
  speed = 70,
  pause = 1600,
) => {
  const [state, setState] = useState({ i: 0, len: 0, del: false });

  useEffect(() => {
    if (!enabled) return;
    const word = words[state.i % words.length];
    const atEnd = !state.del && state.len === word.length;
    const atStart = state.del && state.len === 0;
    const delay = atEnd ? pause : state.del ? speed / 2 : speed;

    const t = setTimeout(() => {
      setState((s) => {
        if (atEnd) return { ...s, del: true };
        if (atStart) return { i: s.i + 1, len: 0, del: false };
        return { ...s, len: s.len + (s.del ? -1 : 1) };
      });
    }, delay);
    return () => clearTimeout(t);
  }, [state, enabled, words, speed, pause]);

  if (!enabled) return words[0];
  return words[state.i % words.length].slice(0, state.len);
};

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export const Hero = () => {
  const reduce = useReducedMotion();
  const typed = useTypewriter(ROLES, !reduce);

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <motion.div className={styles.inner} initial="hidden" animate="show">
          <motion.p className={styles.badge} variants={fade} custom={0}>
            <span className={styles.dot} aria-hidden="true" />
            {profile.status}
          </motion.p>

          <motion.h1
            id="hero-title"
            className={styles.title}
            variants={fade}
            custom={1}
          >
            <span>Hi, I'm</span>
            <span className="textGradient">{profile.name}</span>
          </motion.h1>

          <motion.p className={styles.role} variants={fade} custom={2}>
            <span className="visuallyHidden">
              {profile.role} — {profile.stack}
            </span>
            <span aria-hidden="true">
              {typed}
              <span className={styles.cursor} />
            </span>
          </motion.p>

          <motion.p className={styles.summary} variants={fade} custom={3}>
            {profile.heroLine}
          </motion.p>

          <motion.div className={styles.actions} variants={fade} custom={4}>
            <MagneticButton href="#projects" variant="primary">
              View projects <ArrowRight size={16} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href={profile.cv.href} download={profile.cv.fileName}>
              <Download size={16} aria-hidden="true" /> Download CV
            </MagneticButton>
            <MagneticButton href={profile.github} ariaLabel="GitHub profile (opens in a new tab)">
              <GithubIcon size={16} /> GitHub
            </MagneticButton>
          </motion.div>

          <motion.ul className={styles.meta} variants={fade} custom={5}>
            <li className={styles.metaItem}>
              <MapPin size={14} aria-hidden="true" /> {profile.location} ·{" "}
              {profile.relocation}
            </li>
            <li>
              <a className={styles.metaItem} href={`mailto:${profile.email}`}>
                <Mail size={14} aria-hidden="true" /> {profile.email}
              </a>
            </li>
          </motion.ul>
        </motion.div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span>SCROLL</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
};
