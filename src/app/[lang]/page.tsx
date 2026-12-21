import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Workplace from "@/components/sections/Workplace";
import { CursorGlow, ScrollProgress, TechBand } from "@/components/ui/Effects";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Hero />
      <TechBand />
      <About />
      <Workplace />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
