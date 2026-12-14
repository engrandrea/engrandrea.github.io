import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { piston } from "../content";
import type { LightboxItem } from "../components/Lightbox";
import { ImageSlot } from "../components/ImageSlot";
import { LineReveal, Reveal } from "../components/Reveal";

type Open = (item: LightboxItem) => void;

/* ------------------------------------------------------------------ */
/* SECTION 05 — Project 02: slider-crank piston engine (video first)    */
/* ------------------------------------------------------------------ */

export function PistonProject({ onOpen }: { onOpen: Open }) {
  const p = piston;
  return (
    <section id="piston" className="relative bg-white py-28 lg:py-36">
      <div className="wrap">
        {/* header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div className="label flex items-center gap-3 text-muted">
              <span className="text-forest">05</span>
              <span className="h-px w-8 bg-muted" />
              Project {p.number} · {p.kind}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="label rounded-full border border-charcoal/20 px-3 py-1.5 text-[9.5px] text-charcoal">{p.tool}</span>
          </Reveal>
        </div>
        <LineReveal
          lines={[p.title[0], <span className="italic text-sage-deep">{p.title[1]}</span>]}
          className="display mt-8 text-[clamp(2.8rem,8vw,7.5rem)] text-forest"
        />
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-[640px] font-serif text-xl leading-snug text-charcoal sm:text-[26px]">{p.summary}</p>
        </Reveal>

        {/* video first */}
        <Reveal delay={0.1}>
          <SimVideo />
        </Reveal>

        {/* key numbers */}
        <dl className="mt-6 grid grid-cols-2 gap-px border border-charcoal/10 bg-charcoal/10 md:grid-cols-4">
          {p.stats.map(([v, k], i) => (
            <Reveal key={k} delay={0.05 * i} className="bg-white px-5 py-6 sm:px-6">
              <dt className="display text-4xl text-forest sm:text-5xl">{v}</dt>
              <dd className="label mt-3 text-[9.5px] leading-relaxed text-muted">{k}</dd>
            </Reveal>
          ))}
        </dl>

        {/* why + theory */}
        <div className="mt-24 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 [&>*]:min-w-0">
          <div>
            <SubHead n="A">Why this mechanism</SubHead>
            <Reveal>
              <p className="mt-6 font-serif text-[clamp(1.6rem,2.8vw,2.3rem)] leading-tight text-forest">{p.why.lead}</p>
              <p className="mt-5 max-w-[560px] text-[15.5px] leading-relaxed text-charcoal/80">{p.why.text}</p>
            </Reveal>
            <h4 className="label mt-10 text-[10px] text-muted">What the simulation verifies</h4>
            <ul className="mt-3 border-t border-charcoal/15">
              {p.why.checks.map((c, i) => (
                <Reveal key={c} delay={0.04 * i}>
                  <li className="flex gap-4 border-b border-charcoal/15 py-4 text-[15px] text-charcoal">
                    <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-sage-deep" />
                    {c}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <div className="blueprint-dark bg-forest p-7 text-ivory sm:p-10 lg:mt-12">
              <div className="label text-[10px] text-sage">B · The theory</div>
              <p className="mt-8 overflow-x-auto whitespace-nowrap font-mono text-[clamp(0.82rem,1.35vw,1.12rem)] text-ivory">{p.theory.formula}</p>
              <div className="mt-8 grid grid-cols-3 gap-px bg-ivory/15">
                {[
                  ["r", "30 mm"],
                  ["L", "120 mm"],
                  ["2r", "60 mm"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-forest py-3 pr-3">
                    <div className="font-mono text-sm text-sage">{k}</div>
                    <div className="display mt-1 text-2xl">{v}</div>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-[14px] leading-relaxed text-ivory/70">{p.theory.note}</p>
            </div>
          </Reveal>
        </div>

        {/* renders */}
        <div className="mt-24">
          <SubHead n="C">Final rendered output</SubHead>
          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_1.506fr]">
            {p.renders.map((r, i) => (
              <Reveal key={r.src} delay={0.06 * i}>
                <figure>
                  <ImageSlot
                    src={r.src}
                    alt={r.caption}
                    className={`w-full bg-[#b3b3b3] ${i === 0 ? "aspect-[760/600]" : "aspect-[840/440]"}`}
                    onOpen={() => onOpen({ src: r.src, caption: r.caption })}
                  />
                  <figcaption className="label mt-2 text-[9.5px] text-muted">{r.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 2D drawing */}
        <div className="mt-20">
          <SubHead n="D">2D engineering drawing</SubHead>
          <Reveal>
            <figure className="mt-8 border border-charcoal/10 bg-white p-2 sm:p-4">
              <ImageSlot
                src={p.drawing.src}
                alt={p.drawing.caption}
                className="aspect-[2307/1453] w-full bg-white"
                onOpen={() => onOpen({ src: p.drawing.src, caption: p.drawing.caption })}
              />
            </figure>
            <p className="label mt-2 text-[9.5px] text-muted">{p.drawing.caption} · tap to enlarge</p>
          </Reveal>
        </div>

        {/* workflow */}
        <div className="mt-24">
          <SubHead n="E">My workflow</SubHead>
          <ol className="mt-8 grid gap-px border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {p.workflow.map(([t, d], i) => (
              <Reveal key={t} delay={0.05 * (i % 3)} className="bg-white">
                <li className="flex h-full flex-col p-6 sm:p-7">
                  <span className="display text-4xl text-sage-deep">0{i + 1}</span>
                  <span className="label mt-5 text-[11px] text-forest">{t}</span>
                  <span className="mt-3 text-[14.5px] leading-relaxed text-charcoal/75">{d}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* specs + skills */}
        <div className="mt-24 grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20 [&>*]:min-w-0">
          <div>
            <SubHead n="F">Component specifications</SubHead>
            <Reveal>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="label border-b border-charcoal/25 text-[9.5px] text-muted">
                      <th className="py-3 pr-4 font-normal">Component</th>
                      <th className="py-3 pr-4 font-normal">Function</th>
                      <th className="py-3 font-normal">Key dimensions (mm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.specs.map(([c, f, d]) => (
                      <tr key={c} className="border-b border-charcoal/10">
                        <td className="py-3 pr-4 text-forest">{c}</td>
                        <td className="py-3 pr-4 text-charcoal/75">{f}</td>
                        <td className="py-3 font-mono text-[12.5px] text-charcoal">{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
          <div>
            <SubHead n="G">Skills used</SubHead>
            <Reveal>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.skills.map((s) => (
                  <li key={s} className="label rounded-full border border-charcoal/20 px-3 py-1.5 text-[9.5px] text-charcoal">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-10 border-l-2 border-sage pl-4">
                <div className="label text-[9.5px] text-charcoal">Next steps</div>
                <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-muted">
                  {p.next.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Looping, muted motion-study clip with a play/pause control. */
function SimVideo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(!reduce);

  // Only play while on screen, to save battery and data.
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && playing) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [playing, reduce]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className="mt-12">
      <div className="relative overflow-hidden rounded-[14px] bg-[#f4f4f4] ring-1 ring-charcoal/10" style={{ aspectRatio: "960 / 584" }}>
        <video
          ref={ref}
          className="h-full w-full object-cover"
          src={piston.video.src}
          poster={piston.video.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={piston.video.caption}
        />
        <span className="label absolute left-4 top-4 flex items-center gap-2 rounded-full bg-forest/85 px-3 py-1.5 text-[9.5px] text-ivory backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" />
          Motion study
        </span>
        <button
          onClick={toggle}
          className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-forest/85 text-ivory backdrop-blur transition-transform hover:scale-105"
          aria-label={playing ? "Pause simulation video" : "Play simulation video"}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
      <figcaption className="label mt-3 text-[9.5px] text-muted">{piston.video.caption}</figcaption>
    </figure>
  );
}

function SubHead({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h3 className="label flex items-center gap-3 text-[11px] text-forest">
      <span className="text-muted">{n}</span>
      {children}
    </h3>
  );
}
