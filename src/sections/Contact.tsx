import { ArrowUpRight, Link2, Mail, MapPin, Plane } from "lucide-react";
import { contact, profile } from "../content";
import { LineReveal, Reveal } from "../components/Reveal";

export function Contact() {
  return (
    <section id="contact" data-dark className="blueprint-dark relative overflow-hidden bg-forest text-ivory">
      <div className="wrap pb-14 pt-28 lg:pt-40">
        <Reveal>
          <div className="label flex items-center gap-3 text-sage">
            <span>07</span>
            <span className="h-px w-8 bg-sage" />
            Contact
          </div>
        </Reveal>
        <LineReveal
          lines={[contact.heading[0], <span className="italic text-sage">{contact.heading[1]}</span>]}
          className="display mt-8 text-[clamp(3rem,8.5vw,8.4rem)]"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal>
            <p className="max-w-[460px] text-lg leading-relaxed text-ivory/75">{contact.text}</p>
            <a href={`mailto:${profile.email}`} className="btn-light group mt-9">
              Get in touch
              <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="border-t border-ivory/15">
              {[
                { icon: Mail, k: "Email", v: profile.email, href: `mailto:${profile.email}` },
                { icon: Link2, k: "LinkedIn", v: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin },
                { icon: MapPin, k: "Location", v: profile.location },
                { icon: Plane, k: "Availability", v: profile.relocation },
              ].map(({ icon: Icon, k, v, href }) => (
                <li key={k} className="border-b border-ivory/15">
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-5 py-5 transition-colors hover:text-sage">
                      <Row icon={<Icon size={16} strokeWidth={1.4} />} k={k} v={v} />
                      <ArrowUpRight size={16} className="ml-auto opacity-40 transition-all group-hover:opacity-100" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-5 py-5">
                      <Row icon={<Icon size={16} strokeWidth={1.4} />} k={k} v={v} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <footer className="mt-28 flex flex-col gap-6 border-t border-ivory/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="display text-3xl sm:text-4xl">{profile.fullName}</div>
            <div className="label mt-2 text-[10px] text-ivory/50">
              {profile.title} · {profile.degree} · {profile.university}
            </div>
          </div>
          <div className="label flex flex-col gap-1 text-[10px] text-ivory/50 sm:items-end">
            <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
            <a href="#home" className="hover:text-ivory">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
      <div className="h-16" />
    </section>
  );
}

function Row({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <>
      <span className="text-sage">{icon}</span>
      <span className="label w-28 shrink-0 text-[10px] text-ivory/50">{k}</span>
      <span className="truncate text-[15px]">{v}</span>
    </>
  );
}
