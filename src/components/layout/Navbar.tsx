import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { profile } from "../../data/resume";
import { scrollToSection } from "../../hooks/useLenis";
import styles from "./Navbar.module.css";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const SECTIONS = ["hero", ...LINKS.map((l) => l.id)];

export const Navbar = () => {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  const linkList = (variant: "desktop" | "mobile") =>
    LINKS.map((l) => {
      const isActive = active === l.id;
      return (
        <li key={l.id}>
          <a
            href={`#${l.id}`}
            className={`${styles.link} ${isActive ? styles.linkActive : ""}`}
            aria-current={isActive ? "true" : undefined}
            onClick={(e) => go(e, l.id)}
          >
            {variant === "desktop" && isActive && (
              <motion.span
                layoutId="nav-pill"
                className={styles.pill}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              />
            )}
            {l.label}
          </a>
        </li>
      );
    });

  return (
    <>
      <motion.div className={styles.progress} style={{ scaleX }} aria-hidden="true" />
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main">
          <a
            href="#hero"
            className={styles.logo}
            onClick={(e) => go(e, "hero")}
            aria-label={`${profile.name} — back to top`}
          >
            &lt;GS /&gt;
          </a>

          <ul className={styles.links}>{linkList("desktop")}</ul>

          <a
            className={styles.cv}
            href={profile.cv.href}
            download={profile.cv.fileName}
          >
            <Download size={14} aria-hidden="true" /> CV
          </a>

          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className={styles.sheet}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <ul className={styles.sheetLinks}>{linkList("mobile")}</ul>
              <a
                className={styles.sheetCv}
                href={profile.cv.href}
                download={profile.cv.fileName}
                onClick={() => setOpen(false)}
              >
                <Download size={16} aria-hidden="true" /> Download CV
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
