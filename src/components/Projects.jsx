import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import "../styles/Projects.css";

const projects = [
  {
    title: "CyberShield",
    subtitle: "Cyber Threat Visualization Dashboard",
    category: "Data Analytics",
    description:
      "A full-stack dashboard that turns threat datasets into interactive charts, geographical threat maps, and incident tracking.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Python", "SQL"],
    image: "/projects/cybershield.svg",
    imageAlt: "Illustration of the CyberShield threat monitoring dashboard",
    github:
      "https://github.com/ThoulathIrfana/Development-of-Interactive-Cyber-Threat-Visualization-Dashboard",
    liveDemo: "https://cybershield-ivory.vercel.app/",
    featured: true,
  },
  {
    title: "EcoSort AI",
    subtitle: "Waste Segregation Assistant",
    category: "AI/ML",
    description:
      "A local-first waste assistant that classifies everyday items and offers cautious disposal guidance, with uncertain or hazardous cases routed for special handling.",
    tech: ["Python", "Streamlit", "Ollama", "IBM Granite 4", "Requests", "Pytest"],
    image: "/projects/ecosort.svg",
    imageAlt: "Illustration of EcoSort AI's waste classification interface",
    github: "https://github.com/ThoulathIrfana/1M1B_Internship_Project_EcoSort_AI",
  },
  {
    title: "SmartLecture AI Pro",
    subtitle: "AI Lecture Assistance",
    category: "AI/ML",
    description:
      "Turns lecture audio into transcripts, study notes, quizzes, and concept explanations, with support for several Indian languages.",
    tech: ["React", "TypeScript", "Vite", "Supabase", "AI SDK"],
    image: "/projects/smartlecture.svg",
    imageAlt: "Illustration of a lecture playback and AI notes interface",
    github: "https://github.com/ThoulathIrfana/AICTE-smartlecture-ai-pro",
    liveDemo: "https://lecture-genius-pro-main-irfana-s-projects.vercel.app/",
  },
  {
    title: "Online Shopping Backend",
    subtitle: "E-commerce Backend",
    category: "Software Development",
    description:
      "A Java Spring Boot web project for an online-shopping backend, configured with JPA and H2/MySQL database dependencies.",
    tech: ["Java 17", "Spring Boot", "Spring Data JPA", "H2", "MySQL"],
    image: "/projects/shopping-backend.svg",
    imageAlt: "Illustration of order processing and a shopping cart",
    github: "https://github.com/ThoulathIrfana/Online-Shopping-Backend-Project",
  },
  {
    title: "AutoNexa",
    subtitle: "Auto Spare Parts Inventory and Supplier Management",
    category: "Web Development",
    description: "An inventory and supplier management system for auto spare parts.",
    tech: ["JavaScript", "React"],
    image: "/projects/autonexa.svg",
    imageAlt: "Illustration of an auto parts inventory management dashboard",
    github:
      "https://github.com/ThoulathIrfana/AutoNexa-Auto-Spare-Parts-Inventory-Supplier-Management-System",
  },
  {
    title: "Road Accident Analysis",
    subtitle: "Data Dashboard",
    category: "Data Analytics",
    description: "Road accident data analysis and visualization dashboard.",
    tech: ["Power BI", "Microsoft Excel"],
    image: "/projects/road-accident.svg",
    imageAlt: "Illustration of a road accident analytics dashboard",
  },
  {
    title: "Social Media Trend Analysis",
    subtitle: "NLP Analysis",
    category: "AI/ML",
    description: "Social media trend analysis using natural language processing.",
    tech: ["Python", "NLP"],
    image: "/projects/social-trends.svg",
    imageAlt: "Illustration of social media trend analysis charts",
  },
  {
    title: "AgentCare",
    subtitle: "AI Wellness Recommender",
    category: "AI/ML",
    description: "A project concept for an AI health companion focused on women's wellness.",
    tech: ["AI", "Women's Wellness"],
    image: "/projects/agentcare.svg",
    imageAlt: "Illustration of a wellness profile and recommendation dashboard",
    github: "https://github.com/ThoulathIrfana/AgentCare-AIwellnessChamps",
  },
  {
    title: "SmartMeal Agent",
    subtitle: "Meal Recommendation",
    category: "AI/ML",
    description:
      "A multi-agent meal planner that uses dietary preferences, allergies, and calorie goals to create weekly plans and grocery lists, with iterative updates.",
    tech: ["Python", "Gemini-powered reasoning", "Multi-agent system", "CLI"],
    image: "/projects/smartmeal.svg",
    imageAlt: "Illustration of a meal recommendation and nutrition interface",
    github: "https://github.com/ThoulathIrfana/SmartMeal-Agent",
  },
  {
    title: "Iris Flower Classification",
    subtitle: "Machine Learning",
    category: "AI/ML",
    description: "Classification of iris flower species using measured features.",
    tech: ["Python", "Machine Learning", "Scikit-learn"],
    image: "/projects/iris-classification.svg",
    imageAlt: "Illustration of an iris flower and classification feature chart",
  },
  {
    title: "RecycleX",
    subtitle: "Smart Recycling & Waste Management Platform",
    category: "Software Development",
    description:
      "A full-stack waste management platform built with React and Spring Boot. It manages role-based access for four user roles, recycling pickup scheduling, four waste categories, six-stage request tracking, processing batches, facility capacity validation, reward points, and environmental impact analytics.",
    tech: [
      "React",
      "Redux Toolkit",
      "Axios",
      "Java",
      "Spring Boot 3.x",
      "Spring Data JPA",
      "MySQL",
      "Spring Security",
      "JWT (HS256)",
      "Swagger API",
    ],
    image: "/projects/recyclex.svg",
    imageAlt: "Illustration of recycling pickup management and environmental analytics",
    github: "https://github.com/ThoulathIrfana/RecycleX",
    repoLabel: "View Code",
  },
];

const filters = ["All", "AI/ML", "Data Analytics", "Web Development", "Software Development"];

function ProjectCard({ project, index, onDetails, featured = false }) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <div className="project-card-art">
        <img className="project-card-image" src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
        <span className="project-art-orbit project-art-orbit-one" aria-hidden="true" />
        <span className="project-art-orbit project-art-orbit-two" aria-hidden="true" />
        <span className="project-art-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-art-category">{project.category}</span>
        <span className="project-image-label" aria-hidden="true">Project illustration</span>
      </div>
      <div className="project-card-body">
        <div>
          <h3>{project.title}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tech-list" aria-label="Technologies used">
          {project.tech.map((technology) => (
            <span className="project-tech-tag" key={technology}>{technology}</span>
          ))}
        </div>
        <div className="project-card-actions">
          <button type="button" className="project-details-button" onClick={(event) => onDetails(project, event.currentTarget)}>
            View details <FaArrowRight aria-hidden="true" />
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="project-repo-button">
              <FaGithub aria-hidden="true" /> {project.repoLabel || "Repository"}
            </a>
          )}
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noreferrer" className="project-live-button">
              <FaExternalLinkAlt aria-hidden="true" /> Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useRef(null);
  const detailTriggerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return undefined;
    const previousFocus = detailTriggerRef.current;
    const previousOverflow = document.body.style.overflow;
    const closeButton = modalRef.current?.querySelector(".project-modal-close");
    const getFocusableElements = () => modalRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) || [];
    document.body.style.overflow = "hidden";
    closeButton?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }
      if (event.key !== "Tab") return;
      const focusableElements = getFocusableElements();
      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [selectedProject]);

  const openProjectDetails = (project, trigger) => {
    detailTriggerRef.current = trigger;
    setSelectedProject(project);
  };
  const closeProjectDetails = () => setSelectedProject(null);
  const visibleProjects = projects.filter((project) =>
    (activeFilter === "All" || project.category === activeFilter) &&
    `${project.title} ${project.subtitle} ${project.description} ${project.tech.join(" ")}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );
  const featuredProject = visibleProjects.find((project) => project.featured);
  const regularProjects = visibleProjects.filter((project) => !project.featured);

  return (
    <section id="projects" className="projects-section py-24 border-y border-slate-800/50 bg-slate-900/35">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Selected work</span>
          <h2>Projects</h2>
          <p>Data, AI, and software projects built through internships and hands-on exploration.</p>
        </div>

        <div className="projects-controls">
          <label className="projects-search">
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects or technologies..."
            />
          </label>
          <div className="project-filters" role="group" aria-label="Project category filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={activeFilter === filter ? "project-filter active" : "project-filter"}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <p className="projects-empty">No projects match that search. Try another term.</p>
        ) : (
          <>
            {featuredProject && (
              <div className="featured-project-wrap">
                <ProjectCard
                  project={featuredProject}
                  index={projects.indexOf(featuredProject)}
                  onDetails={openProjectDetails}
                  featured
                />
              </div>
            )}
            {regularProjects.length > 0 && (
              <div className="projects-grid">
                {regularProjects.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={projects.indexOf(project)}
                    onDetails={openProjectDetails}
                  />
                ))}
              </div>
            )}
          </>
        )}

      </div>

      <AnimatePresence>
      {selectedProject && (
        <motion.div
          className="project-modal-backdrop"
          role="presentation"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeProjectDetails();
          }}
        >
          <motion.div
            ref={modalRef}
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          >
            <button type="button" className="project-modal-close" onClick={closeProjectDetails} aria-label="Close project details">×</button>
            <img
              className="project-modal-image"
              src={selectedProject.image}
              alt={selectedProject.imageAlt}
            />
            <span className="section-kicker">{selectedProject.category}</span>
            <h2 id="project-modal-title">{selectedProject.title}</h2>
            <p className="project-subtitle">{selectedProject.subtitle}</p>
            <h3 className="project-modal-label">Overview</h3>
            <p id="project-modal-description" className="project-description">{selectedProject.description}</p>
            <h3 className="project-modal-label">Technologies</h3>
            <div className="project-tech-list">
              {selectedProject.tech.map((technology) => (
                <span className="project-tech-tag" key={technology}>{technology}</span>
              ))}
            </div>
            {selectedProject.github && (
              <a className="project-repo-button" href={selectedProject.github} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" /> Open repository
              </a>
            )}
            {selectedProject.liveDemo && (
              <a className="project-live-button" href={selectedProject.liveDemo} target="_blank" rel="noreferrer">
                <FaExternalLinkAlt aria-hidden="true" /> Open live demo
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
