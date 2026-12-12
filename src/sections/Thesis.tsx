import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { results, thesis, type Figure } from "../content";
import { TreadmillSchematic } from "../components/Drawings";
import { ImageSlot } from "../components/ImageSlot";
import { LineReveal, Reveal } from "../components/Reveal";
import { ResultsChart } from "../components/ResultsChart";
import type { LightboxItem } from "../components/Lightbox";

type Open = (item: LightboxItem) => void;

/* ------------------------------------------------------------------ */
/* SECTION 03 — Featured project                                        */
/* ------------------------------------------------------------------ */

export function FeaturedProject({ onExplore }: { onExplore: () => void }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);

  return (
    <section id="featured" data-dark className="blueprint-dark relative overflow-hidden bg-forest text-ivory">
      <div className="wrap pb-28 pt-28 lg:pt-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div className="label flex items-center gap-3 text-sage">
              <span>03</span>
              <span className="h-px w-8 bg-sage" />
              Featured engineering project
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="label flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-ivory/55">
              {thesis.meta.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <LineReveal
          lines={["Energy-Harvesting", <span className="italic text-sage">Treadmill</span>]}
          className="display mt-10 text-[clamp(3rem,10vw,9.5rem)]"
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="max-w-[520px] font-serif text-xl leading-snug text-ivory/90 sm:text-[26px]">{thesis.subtitle}</p>
            </Reveal>
            <div className="mt-10 max-w-[500px] space-y-4">
              {thesis.overview.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.08}>
                  <p className="text-[15.5px] leading-relaxed text-ivory/70">{p}</p>
                </Reveal>
              ))}
            </div>

            <ol className="mt-12 border-t border-ivory/15">
              {thesis.categories.map((c, i) => (
                <Reveal key={c} delay={0.05 * i}>
                  <li className="group flex items-baseline gap-6 border-b border-ivory/15 py-4 transition-colors hover:text-sage">
                    <span className="label text-[10px] text-sage">0{i + 1}</span>
                    <span className="label text-[12px] tracking-[0.2em]">{c}</span>
                    <ArrowRight size={14} className="ml-auto opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.2}>
              <button onClick={onExplore} className="btn-light group mt-10">
                Explore project
                <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
              </button>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div ref={ref} className="relative overflow-hidden border border-ivory/10 bg-forest-2/60">
              <div className="label flex items-center justify-between border-b border-ivory/10 px-5 py-3 text-[10px] text-ivory/50">
                <span>Project 00 / Thesis</span>
                <span>Model · Live test</span>
              </div>
              <div className="flex items-center gap-4 px-4 py-8 sm:gap-6 sm:px-8 sm:py-12">
                <motion.div style={{ y: imgY }} className="min-w-0 flex-1">
                  {thesis.featuredImage ? (
                    <img src={thesis.featuredImage} alt="Energy-harvesting treadmill prototype" className="w-full object-cover" loading="lazy" />
                  ) : (
                    <TreadmillSchematic className="h-auto w-full" />
                  )}
                </motion.div>
                <figure className="w-[36%] max-w-[190px] shrink-0">
                  <div className="relative overflow-hidden rounded-[8px] ring-1 ring-ivory/15" style={{ aspectRatio: "356 / 560" }}>
                    <video
                      className="h-full w-full object-cover"
                      src={thesis.page2.video.src}
                      poster={thesis.page2.video.poster}
                      autoPlay={!reduce}
                      controls={!!reduce}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={thesis.page2.video.caption}
                    />
                    <span className="label absolute left-2 top-2 flex items-center gap-1.5 rounded-full bg-forest/80 px-2 py-0.5 text-[8.5px] text-ivory backdrop-blur">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" />
                      Live test
                    </span>
                  </div>
                  <figcaption className="label mt-2 text-[8.5px] text-ivory/50">Walking test</figcaption>
                </figure>
              </div>
              <div className="grid grid-cols-3 border-t border-ivory/10">
                {[
                  ["36", "Piezo sensors"],
                  ["0.900 V", "Peak avg. output"],
                  ["≈ 1.8", "FEA safety factor"],
                ].map(([v, k]) => (
                  <div key={k} className="border-r border-ivory/10 px-4 py-4 last:border-r-0 sm:px-5">
                    <div className="display text-2xl text-ivory sm:text-3xl">{v}</div>
                    <div className="label mt-1 text-[9px] text-ivory/50">{k}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* SECTION 04 — Thesis details: two pages with tabs                     */
/* ------------------------------------------------------------------ */

const PAGES = ["Design & Engineering Development", "Prototype, Testing & Results"];

export function ThesisDetails({ onOpen, page, setPage }: { onOpen: Open; page: number; setPage: (n: number) => void }) {
  return (
    <section id="thesis" className="relative scroll-mt-16 bg-ivory">
      {/* page switcher */}
      <div className="sticky top-16 z-20 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md">
        <div className="wrap flex items-center gap-2 overflow-x-auto py-3" role="tablist" aria-label="Thesis project pages">
          <span className="label mr-3 hidden text-[10px] text-muted sm:inline">04 / Thesis details</span>
          {PAGES.map((p, i) => (
            <button
              key={p}
              role="tab"
              aria-selected={page === i}
              aria-controls={`thesis-page-${i}`}
              onClick={() => setPage(i)}
              className={`label relative shrink-0 rounded-full px-4 py-2 text-[10px] transition-colors ${
                page === i ? "text-ivory" : "text-charcoal/70 hover:text-charcoal"
              }`}
            >
              {page === i && <motion.span layoutId="thesis-tab" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">
                Page 0{i + 1} — {p}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          id={`thesis-page-${page}`}
          role="tabpanel"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {page === 0 ? <PageDesign onOpen={onOpen} /> : <PageResults onOpen={onOpen} />}
        </motion.div>
      </AnimatePresence>

      <div className="wrap flex justify-between border-t border-charcoal/10 py-8">
        <button
          onClick={() => setPage(0)}
          disabled={page === 0}
          className="label text-[10px] text-charcoal transition-opacity disabled:opacity-25"
        >
          ← Page 01
        </button>
        <button
          onClick={() => setPage(1)}
          disabled={page === 1}
          className="label text-[10px] text-charcoal transition-opacity disabled:opacity-25"
        >
          Page 02 →
        </button>
      </div>
    </section>
  );
}

function InfoPanel() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 lg:grid-cols-1">
      {thesis.info.map(([k, v]) => (
        <div key={k} className="bg-white px-5 py-4">
          <dt className="label text-[9.5px] text-muted">{k}</dt>
          <dd className="mt-1.5 text-[14px] leading-snug text-charcoal">{v}</dd>
        </div>
      ))}
    </dl>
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

function FigureGrid({ figs, onOpen, cols = "sm:grid-cols-2" }: { figs: Figure[]; onOpen: Open; cols?: string }) {
  return (
    <div className={`grid gap-5 ${cols}`}>
      {figs.map((f, i) => (
        <Reveal key={f.tag} delay={0.05 * i}>
          <figure>
            <ImageSlot
              src={f.src}
              alt={f.caption}
              hint="Add image from thesis"
              className="aspect-[4/3] w-full bg-white"
              onOpen={f.src ? () => onOpen({ src: f.src!, caption: `${f.tag} — ${f.caption}` }) : undefined}
            />
            <figcaption className="mt-3 flex gap-3 text-[13px] text-charcoal">
              <span className="label text-[10px] text-muted">{f.tag}</span>
              {f.caption}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

function PageDesign({ onOpen }: { onOpen: Open }) {
  const p = thesis.page1;
  return (
    <div className="wrap py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-20">
        <div>
          <div className="label text-[10px] text-muted">Page 01 / Design & engineering development</div>
          <LineReveal lines={[p.heading]} className="display mt-6 max-w-[900px] text-[clamp(2.2rem,4.6vw,4.2rem)] text-forest" />

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <Reveal>
              <SubHead n="A">The challenge</SubHead>
              <p className="mt-4 text-[15.5px] leading-relaxed text-charcoal/80">{p.challenge}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <SubHead n="B">The engineering approach</SubHead>
              <p className="mt-4 text-[15.5px] leading-relaxed text-charcoal/80">{p.approach}</p>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-16">
              <SubHead n="C">System configuration</SubHead>
              <ul className="mt-6 grid border-t border-charcoal/15 sm:grid-cols-2">
                {p.configuration.map(([c, note], i) => (
                  <li key={c} className="flex items-baseline gap-5 border-b border-charcoal/15 py-5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                    <span className="label text-[10px] text-sage-deep">0{i + 1}</span>
                    <span>
                      <span className="display block text-2xl text-forest sm:text-[28px]">{c}</span>
                      <span className="mt-1 block text-[14px] text-muted">{note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <aside className="lg:sticky lg:top-40 lg:self-start">
          <InfoPanel />
        </aside>
      </div>

      <Reveal>
        <div className="mt-20 bg-forest p-6 text-ivory sm:p-10">
          <SubHead n="D">
            <span className="text-ivory">Simulation — finite element analysis</span>
          </SubHead>
          <p className="label mt-3 text-[10px] leading-relaxed text-ivory/55">{p.fea.setup}</p>
          <div className="mt-8 grid gap-px bg-ivory/15 sm:grid-cols-3">
            {p.fea.results.map(([v, k]) => (
              <div key={k} className="bg-forest py-5 sm:px-6 sm:first:pl-0">
                <div className="display text-[clamp(2.4rem,4.5vw,3.6rem)] leading-none">{v}</div>
                <div className="label mt-3 text-[10px] text-sage">{k}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[640px] font-serif text-xl leading-snug text-ivory/90 sm:text-2xl">{p.fea.takeaway}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {p.fea.images.map((f) => (
              <figure key={f.caption}>
                <ImageSlot
                  src={f.src}
                  alt={f.caption}
                  dark
                  className="aspect-[16/10] w-full"
                  onOpen={f.src ? () => onOpen({ src: f.src!, caption: `${f.tag} — ${f.caption}` }) : undefined}
                />
                <figcaption className="label mt-2 text-[9.5px] text-ivory/55">{f.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-20">
        <SubHead n="E">Design visuals</SubHead>
        <div className="mt-8">
          <FigureGrid figs={p.figures} onOpen={onOpen} />
        </div>
      </div>
    </div>
  );
}

function PageResults({ onOpen }: { onOpen: Open }) {
  const p = thesis.page2;
  const reduce = useReducedMotion();
  return (
    <div className="wrap py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-20">
        <div>
          <div className="label text-[10px] text-muted">Page 02 / Prototype, testing & results</div>
          <LineReveal lines={[p.heading]} className="display mt-6 max-w-[900px] text-[clamp(2.2rem,4.6vw,4.2rem)] text-forest" />
        </div>
        <aside className="lg:self-end">
          <InfoPanel />
        </aside>
      </div>

      {/* photo mosaic */}
      <div className="mt-16">
        <SubHead n="A">Building the prototype</SubHead>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {p.photos.map((f, i) => (
            <Reveal key={f.tag} delay={0.05 * i} className={i === 0 ? "col-span-2 md:col-span-4" : ""}>
              <figure className="h-full">
                <ImageSlot
                  src={f.src}
                  alt={f.caption}
                  hint="Add photo from thesis"
                  className={`w-full bg-white ${i === 0 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[4/5]"}`}
                  onOpen={f.src ? () => onOpen({ src: f.src!, caption: `${f.tag} — ${f.caption}` }) : undefined}
                />
                <figcaption className="mt-2 flex gap-3 text-[12.5px] text-charcoal">
                  <span className="label text-[9.5px] text-muted">{f.tag}</span>
                  {f.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* live test video */}
      <Reveal>
        <div className="mt-24 grid items-center gap-10 bg-forest p-6 text-ivory sm:p-10 md:grid-cols-[minmax(0,300px)_1fr] lg:gap-16">
          <figure className="mx-auto w-full max-w-[300px]">
            <div className="relative overflow-hidden rounded-[10px] ring-1 ring-ivory/15" style={{ aspectRatio: "356 / 560" }}>
              <video
                className="h-full w-full object-cover"
                src={p.video.src}
                poster={p.video.poster}
                autoPlay={!reduce}
                controls={!!reduce}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={p.video.caption}
              />
              <span className="label absolute left-3 top-3 flex items-center gap-2 rounded-full bg-forest/80 px-2.5 py-1 text-[9px] text-ivory backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" />
                Live test
              </span>
            </div>
            <figcaption className="label mt-3 text-[9.5px] text-ivory/55">{p.video.caption}</figcaption>
          </figure>
          <div>
            <SubHead n="B">
              <span className="text-ivory">Testing the prototype</span>
            </SubHead>
            <p className="mt-6 max-w-[520px] font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
              Every step presses the deck onto the springs — and the springs press the piezo sensors.
            </p>
            <dl className="mt-10 grid max-w-[520px] grid-cols-3 gap-px bg-ivory/15">
              {[
                ["3", "Walking speeds"],
                ["3", "Loads · 55–65 kg"],
                ["30 s", "Per trial"],
              ].map(([v, k]) => (
                <div key={k} className="bg-forest py-3 pr-3">
                  <dt className="display text-3xl sm:text-4xl">{v}</dt>
                  <dd className="label mt-2 text-[9.5px] text-sage">{k}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>

      {/* results */}
      <div className="mt-24">
        <SubHead n="C">Experimental results</SubHead>
        <p className="label mt-3 text-[10px] text-muted">{p.testSetup}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <div className="h-full border border-charcoal/10 bg-white p-5 sm:p-8">
              <ResultsChart />
            </div>
          </Reveal>
          <div className="flex flex-col gap-6">
            <Reveal delay={0.08}>
              <div className="bg-forest p-6 text-ivory sm:p-8">
                <div className="label text-[10px] text-sage">Highest recorded average output</div>
                <div className="display mt-3 text-[clamp(3.5rem,7vw,5.5rem)] leading-none">
                  0.900<span className="ml-2 text-[0.45em] text-sage">V</span>
                </div>
                <div className="label mt-4 text-[10px] text-ivory/60">Fast walking speed · 65 kg load</div>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="overflow-x-auto border border-charcoal/10 bg-white">
                <table className="w-full text-left">
                  <caption className="label caption-bottom px-5 pb-4 pt-3 text-left text-[9.5px] text-muted">
                    Average voltage output (V), 30-second trials
                  </caption>
                  <thead>
                    <tr className="border-b border-charcoal/10">
                      <th scope="col" className="label px-5 py-3 text-[10px] font-normal text-muted">
                        Walking speed
                      </th>
                      {results.loads.map((l) => (
                        <th key={l} scope="col" className="label px-3 py-3 text-right text-[10px] font-normal text-muted">
                          {l}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {results.rows.map((r) => (
                      <tr key={r.speed} className="border-b border-charcoal/5 last:border-0">
                        <th scope="row" className="px-5 py-3 text-[14px] font-normal text-charcoal">
                          {r.speed}
                        </th>
                        {r.values.map((v, i) => (
                          <td key={i} className={`px-3 py-3 text-right font-mono text-[13px] ${v === 0.9 ? "font-medium text-forest" : "text-charcoal"}`}>
                            {v.toFixed(3)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* findings + contribution */}
      <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SubHead n="D">Key findings</SubHead>
          <ol className="mt-6 border-t border-charcoal/15">
            {p.findings.map((f, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <li className="flex gap-5 border-b border-charcoal/15 py-5">
                  <span className="label pt-1 text-[10px] text-sage-deep">0{i + 1}</span>
                  <span className="text-[16px] leading-relaxed text-charcoal">{f}</span>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <p className="mt-6 border-l-2 border-sage pl-4 text-[14px] leading-relaxed text-muted">
              <span className="label mr-2 text-[9.5px] text-charcoal">Next steps</span>
              {p.futureWork}
            </p>
          </Reveal>
        </div>

        <div>
          <SubHead n="E">Team project & my contribution</SubHead>
          <Reveal>
            <p className="mt-6 text-[15.5px] leading-relaxed text-charcoal/80">
              A 7-member team project at Pamantasan ng Lungsod ng Maynila. My part:
            </p>
            <ul className="hatch mt-6 space-y-3 border border-dashed border-charcoal/25 p-6">
              {thesis.myContribution.map((c, i) => (
                <li key={i} className="flex gap-3 text-[15px] text-charcoal/70">
                  <span className="text-sage-deep">—</span>
                  {c}
                </li>
              ))}
              <li className="label pt-2 text-[9.5px] text-muted">Placeholder · to be confirmed</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
