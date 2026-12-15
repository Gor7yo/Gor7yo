import { motion } from "framer-motion";
import { ArrowUpRight, ContactRound, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { languages, profile } from "../../data/resume";
import { GithubIcon } from "../ui/GithubIcon";
import { MagneticButton } from "../ui/MagneticButton";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./Contact.module.css";

const fade = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

type ContactRow = {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
};

const CONTACTS: ContactRow[] = [
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: <Phone size={18} />,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: <GithubIcon size={18} />,
    label: "GitHub",
    value: `github.com/${profile.githubHandle}`,
    href: profile.github,
  },
  {
    icon: <ContactRound size={18} />,
    label: "LinkedIn",
    value: profile.name,
    href: profile.linkedin,
  },
  {
    icon: <MapPin size={18} />,
    label: "Location",
    value: `${profile.location} · ${profile.status}`,
  },
];

export const Contact = () => (
  <section id="contact" className="section" aria-labelledby="contact-title">
    <div className="container">
      <SectionHeading index="05" label="Contact" id="contact-title">
        Get in <span className="textGradient">Touch</span>
      </SectionHeading>

      <div className={styles.grid}>
        <motion.div
          className={styles.cta}
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <p className={styles.ctaLead}>Have a role or a project in mind?</p>
          <p className={styles.ctaText}>
            I'm available for on-site work in Yerevan. Email me or get in touch
            on LinkedIn.
          </p>
          <a className={styles.bigMail} href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
          <div className={styles.actions}>
            <MagneticButton href={`mailto:${profile.email}`} variant="primary">
              <Mail size={16} aria-hidden="true" /> Email me
            </MagneticButton>
            <MagneticButton
              href={profile.linkedin}
              ariaLabel="LinkedIn profile (opens in a new tab)"
            >
              LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticButton>
          </div>

          <div className={styles.langBlock}>
            <h3 className={styles.langTitle}>Languages</h3>
            <ul className={styles.langs}>
              {languages.map((l) => (
                <li key={l.lang} className={styles.lang}>
                  <span>{l.lang}</span>
                  <span className={styles.langLevel}>{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.ul
          className={styles.list}
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.15 }}
        >
          {CONTACTS.map((c) => {
            const inner = (
              <>
                <span className={styles.icon} aria-hidden="true">
                  {c.icon}
                </span>
                <span>
                  <span className={styles.label}>{c.label}</span>
                  <span className={styles.value}>{c.value}</span>
                </span>
              </>
            );
            const external = c.href?.startsWith("http");
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    className={styles.row}
                    href={c.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={styles.row}>{inner}</div>
                )}
              </li>
            );
          })}
        </motion.ul>
      </div>
    </div>
  </section>
);
