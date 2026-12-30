import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { Toaster } from "sonner";
import { motion, useScroll } from "motion/react";
import FallingSilverStars from "./components/FallingSilverStars";

export default function App() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="w-full bg-background text-foreground transition-colors duration-300" style={{ scrollBehavior: "smooth" }}>
      <FallingSilverStars />
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-[#ff1493]"
        style={{ scaleX: scrollYProgress }}
      />
      <Toaster position="top-center" richColors />
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
