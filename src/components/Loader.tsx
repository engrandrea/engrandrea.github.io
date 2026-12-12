import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { loaderQuote } from "../content";

const COUNT_MS = 1100;
const QUOTE_MS = 4000;
/** Extra seconds the quote adds to the intro; the hero waits this long before animating in. */
export const INTRO_EXTRA = QUOTE_MS / 1000;

/** Opening screen: a counter runs to 100, a quote holds for ~4 s, then the curtain lifts. */
export function Loader() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"count" | "quote" | "done">(reduce ? "done" : "count");
  useEffect(() => {
    if (reduce) return;
    const start = performance.now();
    let raf = 0;
    let t1 = 0;
    let t2 = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / COUNT_MS);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        t1 = window.setTimeout(() => setPhase("quote"), 150);
        t2 = window.setTimeout(() => setPhase("done"), 150 + QUOTE_MS);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduce]);
  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[100] bg-forest px-6 pb-8 text-ivory sm:px-12 sm:pb-12"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="flex h-full items-center justify-center">
            <AnimatePresence>
              {phase === "quote" && (
                <motion.figure
                  className="max-w-[880px] text-center"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="display text-[clamp(1.7rem,4.4vw,3.6rem)] leading-[1.12]">
                    “{loaderQuote.before}
                    <span className="italic text-sage">{loaderQuote.accent}</span>
                    {loaderQuote.after}”
                  </blockquote>
                  <figcaption className="label mt-6 text-[10px] text-ivory/50">— {loaderQuote.by}</figcaption>
                </motion.figure>
              )}
            </AnimatePresence>
          </div>
          <div className="absolute inset-x-6 bottom-8 flex items-end justify-between sm:inset-x-12 sm:bottom-12">
            <div>
              <div className="label text-sage">AKD-001</div>
              <div className="display mt-2 text-3xl sm:text-5xl">Andrea Kate Dinopol</div>
            </div>
            <motion.div
              className="display text-6xl tabular-nums sm:text-8xl"
              animate={{ opacity: phase === "quote" ? 0.25 : 1 }}
              transition={{ duration: 0.5 }}
            >
              {n}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
