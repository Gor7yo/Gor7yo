import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import styles from "./CustomCursor.module.css";

const INTERACTIVE = "a, button, [role='button'], summary, label";

/** Decorative cursor for mouse users only; touch and reduced-motion keep the native one. */
export const CustomCursor = () => {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const enabled = finePointer && !reduce;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const scale = useSpring(1, { damping: 20, stiffness: 300 });
  const dotX = useSpring(x, { damping: 30, stiffness: 700 });
  const dotY = useSpring(y, { damping: 30, stiffness: 700 });
  const trailX = useSpring(x, { damping: 20, stiffness: 200 });
  const trailY = useSpring(y, { damping: 20, stiffness: 200 });

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      opacity.set(1);
    };
    const over = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      scale.set(target?.closest(INTERACTIVE) ? 1.7 : 1);
    };
    const hide = () => opacity.set(0);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    root.addEventListener("pointerleave", hide);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", hide);
    };
  }, [enabled, x, y, opacity, scale]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className={styles.trail}
        style={{ x: trailX, y: trailY, opacity, scale }}
      />
      <motion.div
        aria-hidden="true"
        className={styles.dot}
        style={{ x: dotX, y: dotY, opacity }}
      />
    </>
  );
};
