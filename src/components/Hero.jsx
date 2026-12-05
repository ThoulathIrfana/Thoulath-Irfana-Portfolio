import profile from "../assets/profile.jpeg";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaBrain,
  FaChartLine,
  FaChevronLeft,
  FaChevronRight,
  FaDatabase,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaLaptopCode,
  FaQuoteLeft,
} from "react-icons/fa";

const roles = [
  "Data Analyst",
  "Data Science Enthusiast",
  "Software Developer",
  "AI & Machine Learning Enthusiast",
];
const quotes = [
  "Turn data into clarity, and clarity into better decisions.",
  "Ask better questions. Find the signal. Build something useful.",
  "Stay curious. Build with care. Let the work speak.",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [isDeletingRole, setIsDeletingRole] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quoteHovered, setQuoteHovered] = useState(false);
  const [quoteFocused, setQuoteFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const activeRole = roles[roleIndex];
    const isComplete = !isDeletingRole && typedRole === activeRole;
    const isCleared = isDeletingRole && typedRole.length === 0;
    const delay = isComplete ? 1500 : isCleared ? 260 : isDeletingRole ? 34 : 68;
    const timeout = window.setTimeout(() => {
      if (isComplete) {
        setIsDeletingRole(true);
      } else if (isCleared) {
        setIsDeletingRole(false);
        setRoleIndex((current) => (current + 1) % roles.length);
      } else {
        setTypedRole((current) =>
          isDeletingRole ? current.slice(0, -1) : activeRole.slice(0, current.length + 1)
        );
      }
    }, delay);
    return () => window.clearTimeout(timeout);
  }, [isDeletingRole, prefersReducedMotion, roleIndex, typedRole]);

  useEffect(() => {
    if (prefersReducedMotion || quoteHovered || quoteFocused) return undefined;
    const timer = window.setInterval(() => {
      setQuoteIndex((current) => (current + 1) % quotes.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, quoteHovered, quoteFocused]);

  const showQuote = (index) => {
    setQuoteIndex((index + quotes.length) % quotes.length);
  };

  const heroTransition = (delay = 0) => ({
    duration: prefersReducedMotion ? 0 : 0.8,
    delay: prefersReducedMotion ? 0 : delay,
  });
  const heroCopyVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.08,
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };
  const heroItemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16"
    >
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="section-shell hero-grid w-full">
        <motion.div
          className="hero-visual"
          initial={prefersReducedMotion ? false : { opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={heroTransition()}
        >
          <div className="hero-portrait">
            <img src={profile} alt="Thoulath Irfana M" loading="eager" />
            <motion.span
              className="hero-skill-badge hero-skill-data-science"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={heroTransition(0.35)}
            >
              <FaDatabase aria-hidden="true" />
              Data Science
            </motion.span>
            <motion.span
              className="hero-skill-badge hero-skill-machine-learning"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={heroTransition(0.48)}
            >
              <FaBrain aria-hidden="true" />
              Machine Learning
            </motion.span>
            <motion.span
              className="hero-skill-badge hero-skill-data"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={heroTransition(0.61)}
            >
              <FaChartLine aria-hidden="true" />
              Data Analytics
            </motion.span>
          </div>
          <motion.figure
            className="hero-note"
            aria-label="A note to self"
            aria-roledescription="carousel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(0.2)}
            onMouseEnter={() => setQuoteHovered(true)}
            onMouseLeave={() => setQuoteHovered(false)}
            onFocusCapture={() => setQuoteFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setQuoteFocused(false);
              }
            }}
          >
            <div className="hero-note-heading">
              <FaQuoteLeft aria-hidden="true" />
              <span>A note to self</span>
              <span className="hero-note-count">
                {String(quoteIndex + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}
              </span>
            </div>
            <div className="hero-note-viewport">
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={quoteIndex}
                  className="hero-note-quote"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: "easeOut" }}
                >
                  {quotes[quoteIndex]}
                </motion.blockquote>
              </AnimatePresence>
            </div>
            <div className="hero-note-footer">
              <figcaption>Thoughts to build by</figcaption>
              <div className="hero-note-controls" role="group" aria-label="Quote controls">
                <button
                  type="button"
                  className="hero-note-arrow"
                  aria-label="Previous quote"
                  onClick={() => showQuote(quoteIndex - 1)}
                >
                  <FaChevronLeft aria-hidden="true" />
                </button>
                <div className="hero-note-dots">
                  {quotes.map((quote, index) => (
                    <button
                      type="button"
                      key={quote}
                      className={index === quoteIndex ? "hero-note-dot active" : "hero-note-dot"}
                      aria-label={`Show quote ${index + 1} of ${quotes.length}`}
                      aria-pressed={index === quoteIndex}
                      onClick={() => showQuote(index)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="hero-note-arrow"
                  aria-label="Next quote"
                  onClick={() => showQuote(quoteIndex + 1)}
                >
                  <FaChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.figure>
        </motion.div>
        <motion.div
          className="hero-copy"
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          variants={heroCopyVariants}
        >
          <motion.div
            className="availability-pill inline-flex items-center gap-2 mb-6 rounded-full px-4 py-2 text-sm font-semibold"
            variants={heroItemVariants}
          >
            <span className="hero-student-indicator" aria-hidden="true" />
            B.Tech CSBS student
          </motion.div>
          <motion.p className="hero-greeting" variants={heroItemVariants}>Hello, I’m</motion.p>
          <motion.h1 className="hero-title" variants={heroItemVariants}>
            Thoulath <span className="gradient-name">Irfana</span>{" "}
            <span className="hero-title-initial">M</span>
          </motion.h1>
          <motion.h2
            className="hero-role"
            aria-label={roles[roleIndex]}
            variants={heroItemVariants}
          >
            <span className="gradient-role" aria-hidden="true">
              {prefersReducedMotion ? roles[roleIndex] : typedRole}
            </span>
            {!prefersReducedMotion && <span className="hero-caret" aria-hidden="true" />}
          </motion.h2>
          <motion.p className="hero-description" variants={heroItemVariants}>
            I am passionate about transforming data into meaningful insights and building
            technology-driven solutions. With hands-on experience in data analytics,
            AI-powered projects, software development and hackathon challenges, I enjoy
            turning ideas into practical applications and continuously growing my
            technical skills.
          </motion.p>
          <motion.p className="hero-highlights" variants={heroItemVariants}>
            Data Analytics <span className="hero-highlight-separator" aria-hidden="true">•</span>
            AI &amp; Machine Learning <span className="hero-highlight-separator" aria-hidden="true">•</span>
            Software Development
          </motion.p>
          <motion.div
            className="mt-7 flex flex-wrap justify-start gap-3 max-md:justify-center"
            variants={heroItemVariants}
          >
            <motion.a href="#projects" className="primary-cta" variants={heroItemVariants}>
              Explore My Work
              <FaArrowRight className="cta-icon" aria-hidden="true" />
            </motion.a>
            <motion.a
              href="/Professional_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-cta"
              variants={heroItemVariants}
            >
              <FaDownload className="cta-icon" aria-hidden="true" />
              Download Resume
            </motion.a>
          </motion.div>
          <motion.div className="mt-6 flex gap-3 max-md:justify-center" variants={heroItemVariants}>
            <motion.a
              href="https://github.com/ThoulathIrfana"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="Visit GitHub profile"
              className="social-link"
              variants={heroItemVariants}
            >
              <FaGithub aria-hidden="true" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/thoulath-irfana-m-5a3966327"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="Visit LinkedIn profile"
              className="social-link"
              variants={heroItemVariants}
            >
              <FaLinkedin aria-hidden="true" />
            </motion.a>
            <motion.a
              href="https://leetcode.com/u/THOULATH_IRFANA_M/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              title="Visit LeetCode profile"
              className="social-link"
              variants={heroItemVariants}
            >
              <FaLaptopCode aria-hidden="true" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
      <a className="hero-scroll-cue" href="#about" aria-label="Scroll to About section">
        <span>Scroll to explore</span>
        <span className="hero-scroll-arrow" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default Hero;