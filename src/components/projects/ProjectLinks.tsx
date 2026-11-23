import { ArrowUpRight } from "lucide-react";
import type { ProjectLink } from "../../data/projects";
import { GithubIcon } from "../ui/GithubIcon";
import styles from "./ProjectLinks.module.css";

export const ProjectLinks = ({
  links,
  project,
  size = "md",
}: {
  links: ProjectLink[];
  project: string;
  size?: "sm" | "md";
}) => (
  <ul className={`${styles.links} ${size === "sm" ? styles.sm : ""}`}>
    {links.map((l) => (
      <li key={l.href}>
        <a
          className={`${styles.link} ${l.kind === "live" ? styles.live : ""}`}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            l.kind === "live"
              ? `${project}: open the live site`
              : `${project}: ${l.label} source code on GitHub`
          }
        >
          {l.kind === "code" && <GithubIcon size={14} />}
          {l.label}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);
