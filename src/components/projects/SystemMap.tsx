import type { CSSProperties } from "react";
import type { Diagram } from "../../data/projects";
import styles from "./SystemMap.module.css";

/** Architecture map of a project, built from the stack described in its README. */
export const SystemMap = ({ diagram }: { diagram: Diagram }) => (
  <div
    className={styles.map}
    style={{ "--cols": diagram.columns.length } as CSSProperties}
    role="img"
    aria-label={`Architecture: ${diagram.columns
      .map((c) => `${c.title} (${c.nodes.map((n) => n.label).join(", ")})`)
      .join(" → ")}`}
  >
    {diagram.columns.map((col) => (
      <div key={col.title} className={styles.col}>
        <div className={styles.colTitle}>{col.title}</div>
        {col.nodes.map((node) => (
          <div
            key={node.label}
            className={`${styles.node} ${node.accent ? styles.nodeAccent : ""}`}
          >
            <div className={styles.nodeLabel}>{node.label}</div>
            {node.sub && <div className={styles.nodeSub}>{node.sub}</div>}
          </div>
        ))}
      </div>
    ))}
  </div>
);
