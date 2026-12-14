import { useCallback, useState } from "react";
import { Loader } from "./components/Loader";
import { Lightbox, type LightboxItem } from "./components/Lightbox";
import { PillNav, TopNav, useActiveSection } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { FeaturedProject, ThesisDetails } from "./sections/Thesis";
import { PistonProject } from "./sections/Piston";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Contact } from "./sections/Contact";

export default function App() {
  const active = useActiveSection();
  const [lightbox, setLightbox] = useState<LightboxItem>(null);
  const [page, setPage] = useState(0);
  const close = useCallback(() => setLightbox(null), []);

  const explore = () => {
    setPage(0);
    document.getElementById("thesis")?.scrollIntoView({ behavior: "smooth" });
  };
  const changePage = (n: number) => {
    setPage(n);
    const el = document.getElementById("thesis");
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-forest focus:p-3 focus:text-ivory">
        Skip to content
      </a>
      <Loader />
      <TopNav active={active} />
      <main>
        <Hero />
        <About />
        {/* "Work" in the menu covers the thesis, project 02 + upcoming projects */}
        <div id="work">
          <FeaturedProject onExplore={explore} />
          <ThesisDetails onOpen={setLightbox} page={page} setPage={changePage} />
          <PistonProject onOpen={setLightbox} />
          <Projects />
        </div>
        <Skills />
        <Contact />
      </main>
      <PillNav active={active} />
      <Lightbox item={lightbox} onClose={close} />
    </>
  );
}
