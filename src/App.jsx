import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Hackathon from "./components/Hackathon";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import WhyHireMe from "./components/WhyHireMe";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import QuickNav from "./components/QuickNav";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    const progress = document.querySelector(".scroll-progress");
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const value = height > 0 ? (window.scrollY / height) * 100 : 0;
      if (progress) progress.style.width = `${value}%`;
    };

    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("section-visible");
      }),
      { threshold: 0.08 }
    );
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <QuickNav />

      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Timeline />
        <Experience />
        <Projects />
        <Hackathon />
        <Certifications />
        <Achievements />
        <WhyHireMe />
        <Contact />
      </main>
      <Footer />

      {/* Resume Button */}
      <a
        href="/Professional_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="
          fixed
          bottom-5
          right-5
          hidden
          sm:inline-flex
          items-center
          gap-2
          bg-gradient-to-r
          from-[#a970ff]
          to-[#659bff]
          text-slate-950
          px-4
          py-2.5
          rounded-full
          font-bold
          shadow-[0_12px_40px_rgba(149,101,245,0.22)]
          hover:-translate-y-1
          transition
          z-50
        "
      >
        Resume
      </a>

      {/* Back To Top */}
      <BackToTop />
    </div>
  );
}

export default App;