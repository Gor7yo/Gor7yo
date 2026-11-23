import { useEffect, useState } from "react";

/**
 * Becomes true once the browser is idle after the first paint, so heavy,
 * purely decorative work (the WebGL background) never competes with content.
 */
export const useIdle = (timeout = 1500) => {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setIdle(true), { timeout });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(() => setIdle(true), 300);
    return () => clearTimeout(t);
  }, [timeout]);

  return idle;
};
