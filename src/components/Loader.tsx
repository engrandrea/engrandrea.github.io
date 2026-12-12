import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** Short opening screen: a counter runs to 100, then the curtain lifts. */
export function Loader() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [done, setDone] = useState(!!reduce);
  useEffect(() => {
    if (reduce) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 200);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-between bg-forest px-6 pb-8 text-ivory sm:px-12 sm:pb-12"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div>
            <div className="label text-sage">AKD-001</div>
            <div className="display mt-2 text-3xl sm:text-5xl">Andrea Kate Dinopol</div>
          </div>
          <div className="display text-6xl tabular-nums sm:text-8xl">{n}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
