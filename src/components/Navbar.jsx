import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FaBars,
  FaDownload,
  FaMoon,
  FaSearch,
  FaSun,
  FaTimes,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Journey", href: "#timeline" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Hackathon", href: "#hackathon" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const prefersReducedMotion = useReducedMotion();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -55%", threshold: [0.05, 0.25, 0.5] }
    );
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    updateScrollState();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };
  const openQuickNav = () => window.dispatchEvent(new Event("portfolio:open-quick-nav"));

  return (
    <nav
      aria-label="Primary navigation"
      className={`glass-nav fixed left-1/2 top-3 z-50 w-[calc(100%-24px)] max-w-[1180px] -translate-x-1/2 ${isScrolled ? "glass-nav-scrolled" : ""}`}
    >
      <div className="flex h-[68px] items-center justify-between gap-3 px-3 sm:px-5">
        <a
          href="#home"
          onClick={closeMenu}
          className="nav-brand flex shrink-0 items-center gap-2.5 text-lg font-extrabold tracking-tight text-white"
          aria-label="Thoulath Irfana, home"
        >
          <span className="nav-brand-mark grid h-10 w-10 place-items-center rounded-xl text-sm text-[#d7c9ff]">TI</span>
          <span className="hidden sm:inline">Thoulath <span className="text-[#bca1ff]">Irfana</span></span>
        </a>

        <ul className="nav-links hidden items-center gap-0.5 text-xs font-semibold text-slate-300 xl:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  {link.name}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="/Professional_Resume.pdf"
            download
            className="nav-resume hidden min-h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-bold text-[#08091b] xl:inline-flex"
          >
            <FaDownload aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="nav-icon-button"
            onClick={openQuickNav}
            aria-label="Open quick navigation"
            aria-keyshortcuts="Control+K Meta+K"
            title="Quick navigation (Ctrl+K)"
          >
            <FaSearch aria-hidden="true" />
          </button>
          <button
            type="button"
            className="nav-icon-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="nav-icon-button nav-menu-toggle xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-navigation"
          >
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-primary-navigation"
            className="mobile-nav-panel xl:hidden"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          >
            <div className="mobile-nav-heading">
              <span>Explore the portfolio</span>
              <span className="mobile-nav-current">{navLinks.find((link) => link.href === `#${activeSection}`)?.name || "Home"}</span>
            </div>
            <ul className="mobile-nav-links">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className={isActive ? "mobile-nav-link mobile-nav-link-active" : "mobile-nav-link"}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a href="/Professional_Resume.pdf" download className="mobile-nav-resume" onClick={closeMenu}>
              <FaDownload aria-hidden="true" />
              Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
