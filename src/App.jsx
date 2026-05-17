import { ReactLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ToolsSection from "./components/ToolsSection";
import ProjectsSection from "./components/ProjectsSection";
import PlaygroundSection from "./components/PlaygroundSection";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.12,
        duration: 1.0,
        smoothWheel: true,
        wheelMultiplier: 0.8,
      }}
    >
      <div className="relative bg-[#080808] min-h-screen">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ToolsSection />
        <ProjectsSection />
        <PlaygroundSection />
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
