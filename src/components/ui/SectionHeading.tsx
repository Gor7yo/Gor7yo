import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  index: string;
  label: string;
  id: string;
  children: ReactNode;
  intro?: ReactNode;
};

export const SectionHeading = ({ index, label, id, children, intro }: Props) => (
  <motion.header
    className="sectionHead"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
  >
    <p className="sectionSub">
      {index} / {label}
    </p>
    <h2 id={id} className="sectionTitle">
      {children}
    </h2>
    {intro && <p className="sectionIntro">{intro}</p>}
  </motion.header>
);
