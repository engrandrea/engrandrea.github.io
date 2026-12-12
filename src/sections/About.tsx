import { about, interests, profile } from "../content";
import { LanyardCard } from "../components/LanyardCard";
import { LineReveal, Reveal } from "../components/Reveal";

export function About() {
  return (
    <section id="about" className="relative overflow-x-clip bg-white">
      <div className="wrap grid items-start gap-6 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-36">
        <div className="lg:pt-16">
          <Reveal>
            <div className="label flex items-center gap-3 text-muted">
              <span className="text-forest">02</span>
              <span className="h-px w-8 bg-muted" />
              About me
            </div>
          </Reveal>
          <LineReveal lines={about.heading} className="display mt-7 text-[clamp(2.6rem,6vw,5.4rem)] text-forest" />
          <div className="mt-10 max-w-[560px] space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className={i === 0 ? "text-lg leading-relaxed text-charcoal sm:text-xl" : "text-[15.5px] leading-relaxed text-charcoal/75"}>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <dl className="mt-12 grid max-w-[560px] grid-cols-2 gap-x-8 gap-y-6 border-t border-charcoal/10 pt-8">
              {[
                ["Degree", profile.degree],
                ["University", profile.university],
                ["Focus", "Mechanical · HVAC · MEP"],
                ["Based in", profile.location],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-[10px] text-muted">{k}</dt>
                  <dd className="mt-1.5 text-[15px] text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative -mt-28 lg:-mt-36">
          <LanyardCard />
        </div>
      </div>

      <Marquee items={interests} />
    </section>
  );
}

function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="mt-24 overflow-hidden border-y border-charcoal/10 bg-ivory py-6" aria-label={`Technical interests: ${items.join(", ")}`}>
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden>
            {row.map((t, i) => (
              <span key={i} className="flex items-center">
                <span className="display whitespace-nowrap px-6 text-[clamp(1.6rem,3vw,2.6rem)] text-forest">{t}</span>
                <span className="label text-sage-deep">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
