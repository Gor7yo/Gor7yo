import { ArrowUp, Mail, Phone } from "lucide-react";
import { profile } from "../../data/resume";
import { scrollToSection } from "../../hooks/useLenis";
import { GithubIcon } from "../ui/GithubIcon";
import styles from "./Footer.module.css";

export const Footer = () => (
  <footer className={styles.footer}>
    <div className="container">
      <div className={styles.inner}>
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and
          Framer Motion —{" "}
          <a
            className={styles.source}
            href={profile.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            source on GitHub
          </a>
          .
        </p>
        <div className={styles.socials}>
          <a
            className={styles.social}
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon size={16} />
          </a>
          <a className={styles.social} href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
          <a
            className={styles.social}
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            aria-label="Phone"
          >
            <Phone size={16} />
          </a>
          <button
            type="button"
            className={styles.social}
            onClick={() => scrollToSection("hero")}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </div>
  </footer>
);
