import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { projects, type SideProject } from "../content";
import { ProjectDrawing } from "../components/Drawings";
import { ImageSlot } from "../components/ImageSlot";
import { LineReveal, Reveal } from "../components/Reveal";

// Each project gets its own visual identity.
const THEMES: Record<SideProject["kind"], { bg: string; fg: string; sub: string }> = {
  pump: { bg: "bg-white", fg: "text-forest", sub: "text-muted" },
  exchanger: { bg: "bg-sage", fg: "text-forest", sub: "text-forest/60" },
  fan: { bg: "bg-charcoal", fg: "text-ivory", sub: "text-ivory/55" },
  duct: { bg: "bg-forest-2", fg: "text-ivory", sub: "text-sage" },
};

export function Projects() {
  const [open, setOpen] = useState<SideProject | null>(null);
  return (
    <section id="projects" className="bg-ivory py-28 lg:py-36">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Reveal>
              <div className="label flex items-center gap-3 text-muted">
                <span className="text-forest">06</span>
                <span className="h-px w-8 bg-muted" />
                Additional engineering projects
              </div>
            </Reveal>
            <LineReveal lines={["Exploring mechanical", "systems through design."]} className="display mt-7 text-[clamp(2.4rem,5.6vw,5rem)] text-forest" />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[340px] text-[14.5px] leading-relaxed text-muted">
              A series of self-directed Autodesk Fusion 360 projects focused on mechanical and HVAC equipment. In progress — each page will be updated with models, drawings and calculations.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => {
            const t = THEMES[p.kind];
            return (
              <Reveal key={p.id} delay={0.06 * (i % 2)} className={i % 2 === 1 ? "md:mt-20" : ""}>
                <motion.button
                  onClick={() => setOpen(p)}
                  whileHover="hover"
                  className={`group relative block w-full overflow-hidden text-left ${t.bg} ${t.fg} ${p.kind === "pump" ? "ring-1 ring-charcoal/10" : ""}`}
                  aria-label={`Open project ${p.number}: ${p.title}`}
                >
                  <div className="flex items-center justify-between px-6 pt-6 sm:px-8 sm:pt-8">
                    <span className={`label text-[10px] ${t.sub}`}>Project {p.number}</span>
                    <span className={`label rounded-full border border-current px-3 py-1 text-[9px] opacity-70`}>Upcoming self-directed project</span>
                  </div>
                  <motion.div
                    variants={{ hover: { scale: 1.05, rotate: -2 } }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto aspect-[3/2] w-[78%] py-6"
                  >
                    <ProjectDrawing kind={p.kind} className="h-full w-full" />
                  </motion.div>
                  <div className="flex items-end justify-between gap-4 px-6 pb-7 sm:px-8 sm:pb-8">
                    <h3 className="display text-[clamp(1.8rem,3vw,2.6rem)]">{p.title}</h3>
                    <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={18} strokeWidth={1.4} />
                    </span>
                  </div>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectSheet project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/** One-page presentation of a project, sliding up over the site. */
function ProjectSheet({ project, onClose }: { project: SideProject | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-forest/60 backdrop-blur-sm" onClick={onClose} />
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-0 top-10 overflow-y-auto rounded-t-[22px] bg-ivory sm:top-14"
          >
            <div className={`${THEMES[project.kind].bg} ${THEMES[project.kind].fg} relative`}>
              <button onClick={onClose} className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-current" aria-label="Close project">
                <X size={18} strokeWidth={1.4} />
              </button>
              <div className="wrap grid items-center gap-8 py-14 md:grid-cols-2 md:py-20">
                <div>
                  <div className={`label text-[10px] ${THEMES[project.kind].sub}`}>Project {project.number} · Upcoming self-directed project</div>
                  <h2 className="display mt-5 text-[clamp(2.6rem,6vw,5rem)]">{project.title}</h2>
                  <p className="mt-6 max-w-[480px] text-[16px] leading-relaxed opacity-80">{project.blurb}</p>
                  <div className="label mt-6 text-[10px] opacity-60">Tool · Autodesk Fusion 360</div>
                </div>
                <ProjectDrawing kind={project.kind} className="mx-auto h-auto w-full max-w-[460px]" />
              </div>
            </div>

            <div className="wrap grid gap-14 py-16 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h3 className="label text-[11px] text-forest">Design focus</h3>
                <ol className="mt-5 border-t border-charcoal/15">
                  {project.focus.map((f, i) => (
                    <li key={f} className="flex gap-5 border-b border-charcoal/15 py-4">
                      <span className="label pt-0.5 text-[10px] text-sage-deep">0{i + 1}</span>
                      <span className="text-[16px] text-charcoal">{f}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="label text-[11px] text-forest">Models, drawings & calculations</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {(project.images.length ? project.images : [null, null, null, null]).map((src, i) => (
                    <ImageSlot
                      key={i}
                      src={src}
                      alt={["3D model render", "Exploded assembly", "Technical drawing", "Calculation sheet"][i] ?? `Image ${i + 1}`}
                      hint="Coming soon · Fusion 360"
                      className={`aspect-[4/3] w-full bg-white ${i === 0 ? "sm:col-span-2" : ""}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
