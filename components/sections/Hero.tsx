import Intro from "./Intro";
import About from "./About";
import Project from "./Project";
import Services from "./Services";
import Contact from "./Contact";

const Hero = () => {
  return (
    <main id="top" className="mx-auto max-w-6xl px-6">
      <Intro />
      <About />
      <Project />
      <Services />
      <Contact />
    </main>
  );
};

export default Hero;
