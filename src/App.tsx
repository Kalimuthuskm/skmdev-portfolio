import { Navbar } from "./components/Navbar";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./components/Hero";
import { Stack } from "./components/Stack";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Focus } from "./components/Focus";
import { Mindset } from "./components/Mindset";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useScrollReveal } from "./hooks/useScrollReveal";

function App() {
  useScrollReveal();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="top">
        <Hero />
        <Stack />
        <Projects />
        <Experience />
        <Focus />
        <Mindset />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
