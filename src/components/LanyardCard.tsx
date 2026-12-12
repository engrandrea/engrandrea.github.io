import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { IdCardBack, IdCardFront } from "./IdCard";

/**
 * The hanging engineering ID card.
 * - hangs from a lanyard and sways gently on its own
 * - drag it and let go: it swings back like a real pendulum
 * - tilts in 3D toward the cursor, with a light reflection that follows it
 * - lifts on hover, flips on click/tap
 * - scrolling gives it a small push (this is the mobile interaction too)
 */
export function LanyardCard() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const strap2Ref = useRef<SVGPathElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [hover, setHover] = useState(false);

  // Parallax on scroll
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);

  // Physics state lives in refs so the animation loop never re-renders React.
  const sim = useRef({
    w: 400,
    anchor: { x: 200, y: 0 },
    p: { x: 200, y: 230 }, // top-centre of the card
    v: { x: 0, y: 0 },
    rope: 230,
    dragging: false,
    grab: { x: 0, y: 0 },
    moved: 0,
    last: { x: 0, y: 0, t: 0 },
    tilt: { x: 0, y: 0, tx: 0, ty: 0 },
    lastScroll: typeof window !== "undefined" ? window.scrollY : 0,
  });

  useEffect(() => {
    const wrap = wrapRef.current!;
    const s = sim.current;
    const measure = () => {
      const r = wrap.getBoundingClientRect();
      s.w = r.width;
      s.rope = Math.min(180, Math.max(110, r.height * 0.2));
      s.anchor = { x: r.width / 2, y: 0 };
      if (!s.dragging) s.p = { x: s.anchor.x + (reduce ? 0 : 60), y: s.rope };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);

    let raf = 0;
    let prev = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - prev) / 1000);
      prev = now;

      if (!reduce) {
        // scroll impulse
        const sy = window.scrollY;
        const ds = sy - s.lastScroll;
        s.lastScroll = sy;
        if (!s.dragging && Math.abs(ds) > 0 && Math.abs(ds) < 200) s.v.x += Math.max(-25, Math.min(25, ds)) * 1.2;

        if (!s.dragging) {
          // gentle "air" so it never looks frozen
          const wind = Math.sin(now / 1400) * 22 + Math.sin(now / 610) * 8;
          const g = 1500;
          let ax = wind;
          let ay = g;
          const dx = s.p.x - s.anchor.x;
          const dy = s.p.y - s.anchor.y;
          const dist = Math.hypot(dx, dy) || 1;
          const stretch = dist - s.rope;
          const k = 220;
          ax -= (k * stretch * dx) / dist;
          ay -= (k * stretch * dy) / dist;
          const damp = 1.6;
          s.v.x += (ax - damp * s.v.x) * dt;
          s.v.y += (ay - damp * s.v.y) * dt;
          s.p.x += s.v.x * dt;
          s.p.y += s.v.y * dt;
          // never swing past ~40 degrees on its own
          const ang = Math.atan2(s.p.x - s.anchor.x, s.p.y - s.anchor.y);
          const lim = 0.7;
          if (Math.abs(ang) > lim) {
            const L = Math.hypot(s.p.x - s.anchor.x, s.p.y - s.anchor.y);
            const a = Math.sign(ang) * lim;
            s.p.x = s.anchor.x + Math.sin(a) * L;
            s.p.y = s.anchor.y + Math.cos(a) * L;
            s.v.x *= -0.3;
          }
          s.v.x = Math.max(-1600, Math.min(1600, s.v.x));
        }
      }

      // ease cursor tilt
      s.tilt.x += (s.tilt.tx - s.tilt.x) * 0.1;
      s.tilt.y += (s.tilt.ty - s.tilt.y) * 0.1;

      const dx = s.p.x - s.anchor.x;
      const dy = s.p.y - s.anchor.y;
      const angle = (-Math.atan2(dx, dy) * 180) / Math.PI;
      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${s.p.x}px, ${s.p.y}px, 0) translateX(-50%) rotate(${angle}deg)`;
      }
      if (innerRef.current) {
        innerRef.current.style.setProperty("--rx", `${s.tilt.x}deg`);
        innerRef.current.style.setProperty("--ry", `${s.tilt.y}deg`);
      }
      // strap: two ribbons meeting at the clip
      const sag = Math.max(0, s.rope - Math.hypot(dx, dy)) * 0.6;
      const midX = (s.anchor.x + s.p.x) / 2 + sag;
      const midY = (s.anchor.y + s.p.y) / 2;
      const d = `M ${s.anchor.x - 9} ${-20} Q ${midX - 9} ${midY} ${s.p.x - 3} ${s.p.y + 8}`;
      const d2 = `M ${s.anchor.x + 9} ${-20} Q ${midX + 9} ${midY} ${s.p.x + 3} ${s.p.y + 8}`;
      strapRef.current?.setAttribute("d", d);
      strap2Ref.current?.setAttribute("d", d2);

      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduce]);

  const local = (e: React.PointerEvent) => {
    const r = wrapRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const s = sim.current;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const pt = local(e);
    s.moved = 0;
    s.last = { ...pt, t: performance.now() };
    if (reduce) return;
    s.dragging = true;
    s.grab = { x: pt.x - s.p.x, y: pt.y - s.p.y };
    s.v = { x: 0, y: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const s = sim.current;
    const pt = local(e);
    // 3D tilt toward the cursor (desktop)
    if (e.pointerType === "mouse" && innerRef.current) {
      const r = innerRef.current.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      s.tilt.ty = reduce ? 0 : nx * 22;
      s.tilt.tx = reduce ? 0 : -ny * 18;
      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(circle at ${(nx + 0.5) * 100}% ${(ny + 0.5) * 100}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 55%)`;
      }
    }
    if (!s.dragging) return;
    const now = performance.now();
    const dtt = Math.max(1, now - s.last.t) / 1000;
    s.v = { x: (pt.x - s.last.x) / dtt, y: (pt.y - s.last.y) / dtt };
    s.moved += Math.hypot(pt.x - s.last.x, pt.y - s.last.y);
    s.last = { ...pt, t: now };
    // limit how far it can be pulled from the anchor
    let nx = pt.x - s.grab.x;
    let ny = pt.y - s.grab.y;
    const dx = nx - s.anchor.x;
    const dy = ny - s.anchor.y;
    const dist = Math.hypot(dx, dy);
    const max = s.rope * 1.25;
    if (dist > max) {
      nx = s.anchor.x + (dx / dist) * max;
      ny = s.anchor.y + (dy / dist) * max;
    }
    s.p = { x: nx, y: Math.max(40, ny) };
  };

  const onPointerUp = () => {
    const s = sim.current;
    const wasDrag = s.moved > 6;
    s.dragging = false;
    s.v.x = Math.max(-2200, Math.min(2200, s.v.x));
    s.v.y = Math.max(-2200, Math.min(2200, s.v.y));
    if (!wasDrag) setFlipped((f) => !f);
  };

  const onLeave = () => {
    const s = sim.current;
    s.tilt.tx = 0;
    s.tilt.ty = 0;
    setHover(false);
    if (glareRef.current) glareRef.current.style.background = "transparent";
  };

  return (
    <motion.div ref={wrapRef} style={{ y: parallax }} className="relative h-[660px] w-full select-none sm:h-[760px]">
      {/* lanyard strap */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <defs>
          <pattern id="strapDots" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#102A25" />
            <circle cx="7" cy="7" r="2.2" fill="#A8C4AD" />
          </pattern>
        </defs>
        <path ref={strapRef} stroke="url(#strapDots)" strokeWidth="16" fill="none" strokeLinecap="round" />
        <path ref={strap2Ref} stroke="#0b1f1b" strokeWidth="16" fill="none" strokeLinecap="round" opacity="0.92" />
      </svg>

      {/* the card */}
      <div
        ref={cardRef}
        className="absolute left-0 top-0 will-change-transform"
        style={{ transformOrigin: "50% 0%", touchAction: "none" }}
      >
        {/* metal clip */}
        <div className="mx-auto -mb-1 flex flex-col items-center" aria-hidden>
          <div className="h-7 w-5 rounded-t-full border-[3px] border-b-0 border-[#9aa39c]" />
          <div className="h-4 w-12 rounded-sm bg-gradient-to-b from-[#c9cfc9] to-[#8c958e] shadow-sm" />
          <div className="h-2.5 w-14 rounded-b-md bg-charcoal/15" />
        </div>

        <div
          ref={innerRef}
          role="button"
          tabIndex={0}
          aria-label={flipped ? "ID card, back side. Press to flip to the front." : "ID card. Press to flip and see details. Drag to swing."}
          aria-pressed={flipped}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={onLeave}
          className="relative cursor-grab active:cursor-grabbing"
          style={{ perspective: "1200px" }}
        >
          <div
            className="relative h-[450px] w-[270px] transition-[transform,box-shadow] duration-500 ease-out sm:h-[490px] sm:w-[300px]"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(var(--rx,0deg)) rotateY(calc(var(--ry,0deg) + ${flipped ? 180 : 0}deg)) translateZ(${hover ? 24 : 0}px)`,
              transition: "transform 0.7s cubic-bezier(.22,1,.36,1)",
            }}
          >
            <div
              className="absolute inset-0 overflow-hidden rounded-[14px] ring-1 ring-charcoal/10"
              style={{
                backfaceVisibility: "hidden",
                boxShadow: hover
                  ? "0 50px 80px -30px rgba(16,42,37,0.45), 0 18px 30px -18px rgba(16,42,37,0.35)"
                  : "0 30px 60px -32px rgba(16,42,37,0.35), 0 10px 20px -14px rgba(16,42,37,0.25)",
              }}
            >
              <IdCardFront />
              <div ref={glareRef} className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-[background] duration-150" />
              {/* punched slot */}
              <div className="absolute left-1/2 top-2.5 h-2 w-12 -translate-x-1/2 rounded-full bg-ivory ring-1 ring-charcoal/15" />
            </div>
            <div
              className="absolute inset-0 overflow-hidden rounded-[14px]"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", boxShadow: "0 30px 60px -30px rgba(16,42,37,0.45)" }}
            >
              <IdCardBack />
            </div>
          </div>
        </div>
      </div>

      {/* hint */}
      <div className="label pointer-events-none absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-5 whitespace-nowrap text-[10px] text-muted">
        <span>↔ Drag the card</span>
        <span>◎ Click to flip</span>
      </div>
    </motion.div>
  );
}
