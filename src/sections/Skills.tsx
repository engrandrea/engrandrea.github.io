import { skills } from "../content";
import { LineReveal, Reveal } from "../components/Reveal";

export function Skills() {
  return (
    <section id="skills" className="bg-white py-28 lg:py-36">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Reveal>
              <div className="label flex items-center gap-3 text-muted">
                <span className="text-forest">07</span>
                <span className="h-px w-8 bg-muted" />
                Technical skills
              </div>
            </Reveal>
            <LineReveal lines={["Technical", "capabilities."]} className="display mt-7 text-[clamp(2.4rem,5vw,4.6rem)] text-forest" />
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {skills.map((g, gi) => (
              <Reveal key={g.group} delay={0.08 * gi}>
                <h3 className="label flex items-center justify-between border-b border-forest pb-3 text-[10.5px] text-forest">
                  {g.group}
                  <span className="text-muted">0{gi + 1}</span>
                </h3>
                <ul className="mt-2">
                  {g.items.map((s) => (
                    <li key={s} className="group flex items-center justify-between border-b border-charcoal/10 py-3 text-[15.5px] text-charcoal transition-colors hover:text-forest">
                      {s}
                      <span className="h-1.5 w-1.5 rounded-full bg-sage opacity-0 transition-opacity group-hover:opacity-100" />
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
