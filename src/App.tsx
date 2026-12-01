import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stack } from "./components/Stack";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Focus } from "./components/Focus";
import { Mindset } from "./components/Mindset";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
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
