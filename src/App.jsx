import "./App.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { Skills } from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { ExperienceTimeline } from "./components/experience-timeline";
import useTheme from "./hooks/useTheme";
import profile from "./Data/profile";

function App() {
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    document.title = `${profile.name} | ${profile.role}`;
    AOS.init({ duration: 700, once: true, offset: 60 });
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-canvas">
      {/* ── Background layers (fixed, never scroll) ───────────────── */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        {/* faint grid, tinted per theme via --grid-line */}
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_100%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* drifting colour orbs — much softer in light mode */}
        <div className="absolute -left-32 -top-32 h-[22rem] w-[22rem] animate-float-slow rounded-full bg-accent-500/15 blur-[110px] dark:bg-accent-600/20 sm:h-[28rem] sm:w-[28rem]" />
        <div className="absolute -right-40 top-1/3 h-[24rem] w-[24rem] animate-float-slow rounded-full bg-accent2-500/10 blur-[120px] [animation-delay:-6s] dark:bg-accent2-600/15 sm:h-[32rem] sm:w-[32rem]" />
        <div className="absolute bottom-0 left-1/4 h-[20rem] w-[20rem] animate-float-slow rounded-full bg-accent-400/10 blur-[110px] [animation-delay:-12s] sm:h-[26rem] sm:w-[26rem]" />
      </div>

      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main className="shell">
        <Hero />
        <ExperienceTimeline />
        <Skills />
        <Projects />
        <Footer />
      </main>
    </div>
  );
}

export default App;
