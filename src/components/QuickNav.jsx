import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaSearch } from "react-icons/fa";

const sections = [
  { label: "Home", href: "#home", hint: "Introduction" },
  { label: "About", href: "#about", hint: "Background and interests" },
  { label: "Education", href: "#education", hint: "Academic journey" },
  { label: "Skills", href: "#skills", hint: "Technical toolkit" },
  { label: "Journey", href: "#timeline", hint: "Milestones" },
  { label: "Experience", href: "#experience", hint: "Internships and capstone" },
  { label: "Projects", href: "#projects", hint: "Selected work" },
  { label: "Hackathon", href: "#hackathon", hint: "SAS CODESTROM decisioning workflow" },
  { label: "Certifications", href: "#certifications", hint: "Learning and certificates" },
  { label: "Achievements", href: "#achievements", hint: "Highlights" },
  { label: "Contact", href: "#contact", hint: "Get in touch" },
];

function QuickNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const openPalette = () => {
      setQuery("");
      setIsOpen(true);
    };
    const closePalette = () => {
      setIsOpen(false);
      setQuery("");
    };
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) closePalette();
        else openPalette();
      }
      if (event.key === "Escape") closePalette();
    };

    window.addEventListener("portfolio:open-quick-nav", openPalette);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("portfolio:open-quick-nav", openPalette);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const closePalette = () => {
    setIsOpen(false);
    setQuery("");
  };

  const filteredSections = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return sections.filter((section) =>
      `${section.label} ${section.hint}`.toLowerCase().includes(searchTerm)
    );
  }, [query]);

  const animationDuration = prefersReducedMotion ? 0 : 0.18;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="quick-nav-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationDuration }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePalette();
          }}
        >
          <motion.div
            className="quick-nav-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-nav-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: animationDuration }}
          >
            <div className="quick-nav-heading">
              <span className="quick-nav-search-icon"><FaSearch aria-hidden="true" /></span>
              <div>
                <h2 id="quick-nav-title">Quick navigation</h2>
                <p>Jump directly to a section</p>
              </div>
              <button type="button" className="quick-nav-escape" onClick={closePalette} aria-label="Close quick navigation">
                Esc
              </button>
            </div>
            <label className="quick-nav-input-wrap">
              <span className="sr-only">Search page sections</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search sections..."
                autoComplete="off"
              />
              <kbd>Ctrl K</kbd>
            </label>
            <nav className="quick-nav-results" aria-label="Page sections">
              {filteredSections.length ? filteredSections.map((section) => (
                <a
                  href={section.href}
                  className="quick-nav-item"
                  key={section.href}
                  onClick={closePalette}
                >
                  <span><strong>{section.label}</strong><small>{section.hint}</small></span>
                  <FaArrowRight aria-hidden="true" />
                </a>
              )) : (
                <p className="quick-nav-empty">No sections match “{query}”.</p>
              )}
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default QuickNav;
