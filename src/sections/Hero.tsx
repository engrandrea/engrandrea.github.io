import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero, profile } from "../content";
import { IdCardFront } from "../components/IdCard";
import { SpringDamper } from "../components/Drawings";
import { INTRO_EXTRA } from "../components/Loader";

const ease = [0.22, 1, 0.36, 1] as const;

/** Types the last headline word, deletes it, types the next one. */
function TypedWord({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(reduce ? words[0] : "");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (reduce || words.length === 0) return;
    const word = words[i % words.length];
    let t: number;
    if (!deleting && text === word) t = window.setTimeout(() => setDeleting(true), 2400);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => n + 1);
      return;
    } else
      t = window.setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 55 : 110,
      );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, reduce]);
  return (
    <span className="text-sage-deep italic">
      {text}
      <span className="caret ml-0.5 inline-block w-[3px] translate-y-[0.08em] bg-sage-deep align-baseline" style={{ height: "0.8em" }} aria-hidden />
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const D = reduce ? 0 : INTRO_EXTRA;
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });

  // different depths → parallax
  const cardX = useTransform(sx, (v) => v * 22);
  const cardY = useTransform(sy, (v) => v * 16);
  const cardRY = useTransform(sx, (v) => -16 + v * 14);
  const cardRX = useTransform(sy, (v) => 8 - v * 10);
  const springX = useTransform(sx, (v) => v * -30);
  const springY = useTransform(sy, (v) => v * -20);
  const tagX = useTransform(sx, (v) => v * 40);
  const tagY = useTransform(sy, (v) => v * 30);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="blueprint relative flex min-h-[100svh] flex-col overflow-hidden pt-24"
    >
      <div className="wrap grid flex-1 items-center gap-10 pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
        {/* LEFT */}
        <div className="relative z-10 max-w-[680px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: D + 1.3, ease }}
            className="label flex items-center gap-3 text-muted"
          >
            <span className="h-px w-8 bg-muted" />
            {hero.label}
          </motion.div>

          <h1 className="display mt-7 text-[clamp(3rem,8.2vw,7.4rem)] text-forest">
            {hero.headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: D + 1.35 + i * 0.1, ease }}
                >
                  {line}
                  {i === hero.headline.length - 1 && (
                    <>
                      {" "}
                      <TypedWord words={hero.typedWords} />
                    </>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: D + 1.75, ease }}>
            <p className="mt-8 max-w-[520px] text-[17px] leading-relaxed text-charcoal sm:text-lg">{hero.intro}</p>
            <p className="mt-4 max-w-[440px] text-[14px] leading-relaxed text-muted">{hero.support}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="btn-dark group">
                Explore my work
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href="#about" className="btn-line">
                About me
              </a>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — floating composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: D + 1.5, ease }}
          className="relative mx-auto h-[480px] w-full max-w-[460px] sm:h-[560px] lg:h-[600px]"
          style={{ perspective: 1400 }}
        >
          {/* spring-damper drawing behind */}
          <motion.div style={{ x: springX, y: springY }} className="absolute -left-2 bottom-4 w-[150px] text-charcoal opacity-90 sm:-left-8 sm:w-[190px]">
            <SpringDamper className="h-auto w-full" />
          </motion.div>

          {/* circle + crosshair */}
          <div className="absolute right-0 top-6 h-[300px] w-[300px] rounded-full border border-charcoal/10 sm:h-[380px] sm:w-[380px]" aria-hidden />
          <div className="absolute right-[150px] top-6 h-[300px] w-px bg-charcoal/10 sm:right-[190px] sm:h-[380px]" aria-hidden />

          {/* floating ID card */}
          <motion.div
            style={{ x: cardX, y: cardY, rotateY: cardRY, rotateX: cardRX, transformStyle: "preserve-3d" }}
            className="absolute right-4 top-10 sm:right-10"
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -14, 0], rotateZ: [-3, -1.5, -3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="h-[385px] w-[230px] overflow-hidden rounded-[14px] ring-1 ring-charcoal/10 sm:h-[425px] sm:w-[262px]"
              style={{ boxShadow: "0 60px 80px -40px rgba(16,42,37,0.5), 0 20px 30px -20px rgba(16,42,37,0.3)" }}
            >
              <IdCardFront compact photo={profile.heroPortrait} photoPos="50% 22%" />
            </motion.div>
          </motion.div>

          {/* restrained technical labels */}
          <motion.div style={{ x: tagX, y: tagY }} className="pointer-events-none absolute inset-0" aria-hidden>
            <FloatTag className="left-0 top-4" delay={0}>
              ID / {profile.portfolioId}
            </FloatTag>
            <FloatTag className="-right-2 bottom-24 sm:right-0" delay={1.2}>
              HVAC · MEP
            </FloatTag>
            <FloatTag className="bottom-2 right-24" delay={2.1}>
              14.5995° N, 120.9842° E
            </FloatTag>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D + 2.3 }}
        className="label absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] text-muted"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-charcoal/15">
          <motion.span
            className="absolute left-0 top-0 h-4 w-px bg-forest"
            animate={reduce ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <ArrowDown size={12} className="sr-only" />
      </motion.a>
    </section>
  );
}

function FloatTag({ children, className, delay }: { children: React.ReactNode; className: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
      className={`label absolute flex items-center gap-2 rounded-full border border-charcoal/15 bg-ivory/80 px-3 py-1.5 text-[9.5px] text-charcoal backdrop-blur ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sage-deep" />
      {children}
    </motion.div>
  );
}
