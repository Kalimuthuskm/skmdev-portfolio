import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  Focus,
  StarsCanvas,
} from "./components";
import { useEffect } from "react";
import { config } from "./constants/config";

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }

    // Deep links (#work, #contact…) land before the 3D canvases settle their
    // layout, so re-scroll once the first frame is painted.
    const id = window.location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-primary relative z-0">
        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Focus />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        <footer className="relative z-10 border-t border-white/10 py-6">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6 text-[13px] text-secondary sm:px-16">
            <span>{config.html.fullName} · Java Backend Developer</span>
            <span>© 2026 skmdev.in</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
