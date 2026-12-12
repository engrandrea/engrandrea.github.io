import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** Tracks which section is currently in the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function TopNav({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      // switch to light text while a dark section sits under the bar
      const under = [...document.querySelectorAll("[data-dark]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 32 && r.bottom >= 32;
      });
      setDark(under);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? (dark ? "bg-forest/85 backdrop-blur-md" : "bg-ivory/80 backdrop-blur-md") : ""
      } ${dark ? "text-ivory" : "text-charcoal"}`}
    >
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="label text-[11px]">
          <span className="font-medium">Andrea Kate</span>
          <span className="opacity-50"> / Engineering</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n, i) => (
            <li key={n.id} className="flex items-center">
              {i > 0 && <span className="mx-2 h-3 w-px bg-current opacity-20" aria-hidden />}
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className="label relative px-1 py-2 text-[11px] opacity-70 transition-opacity hover:opacity-100 aria-[current]:opacity-100"
              >
                {n.label}
                {active === n.id && (
                  <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current" />
                )}
              </a>
            </li>
          ))}
        </ul>
        <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={20} strokeWidth={1.5} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-forest px-6 py-5 text-ivory md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between">
              <span className="label">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <ul className="mt-16 space-y-3">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="display flex items-baseline gap-4 text-5xl">
                    <span className="label text-[10px] text-sage">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Floating pill navigation at the bottom, like the reference video. */
export function PillNav({ active }: { active: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.5);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Quick"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
        >
          <ul className="flex items-center gap-0.5 rounded-full bg-charcoal/90 p-1 shadow-[0_12px_40px_-12px_rgba(16,42,37,0.6)] backdrop-blur-md">
            {NAV.map((n) => (
              <li key={n.id} className="relative">
                {active === n.id && (
                  <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-ivory" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <a
                  href={`#${n.id}`}
                  className={`label relative block px-3 py-2 text-[9.5px] transition-colors sm:px-4 sm:text-[10px] ${
                    active === n.id ? "text-forest" : "text-ivory/70 hover:text-ivory"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
