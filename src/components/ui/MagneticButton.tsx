import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { scrollToSection } from "../../hooks/useLenis";
import styles from "./MagneticButton.module.css";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "default" | "primary";
  onClick?: () => void;
  /** File name for download links. */
  download?: string;
  ariaLabel?: string;
};

export const MagneticButton = ({
  children,
  href,
  variant = "default",
  onClick,
  download,
  ariaLabel,
}: Props) => {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 15, stiffness: 200 });
  const sy = useSpring(y, { damping: 15, stiffness: 200 });

  const move = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.3);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const cls = `${styles.btn} ${variant === "primary" ? styles.primary : ""}`;

  if (href) {
    const external = href.startsWith("http");
    const hash = href.startsWith("#");

    return (
      <motion.a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download}
        aria-label={ariaLabel}
        onClick={(e) => {
          if (hash) {
            e.preventDefault();
            scrollToSection(href.slice(1));
          }
          onClick?.();
        }}
        onMouseMove={move}
        onMouseLeave={leave}
        style={{ x: sx, y: sy }}
        className={cls}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ x: sx, y: sy }}
      className={cls}
    >
      {children}
    </motion.button>
  );
};
