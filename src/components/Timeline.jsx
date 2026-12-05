import { FaArrowRight, FaGraduationCap } from "react-icons/fa";

const milestones = [
  {
    year: "2022",
    category: "Academics",
    title: "Completed SSLC",
    summary: "Government Girls High School, Pudumadam · 94.6%",
    detail: "Completed secondary school with 94.6%.",
  },
  {
    year: "2024",
    category: "Academics",
    title: "Completed HSC",
    summary: "Government Higher Secondary School, Pudumadam · 90%",
    detail: "Completed higher secondary education with 90%.",
  },
  {
    year: "2024",
    category: "Academics",
    title: "Started B.Tech CSBS",
    summary: "Sri Krishna College of Engineering and Technology",
    detail: "Began the Computer Science and Business Systems degree, planned for 2024–2028.",
  },
  {
    year: "2025",
    category: "Internship",
    title: "GrowthLink",
    summary: "Data Science Intern · 29 March – 29 April 2025",
    detail: "Completed a one-month data science internship focused on practical project experience.",
    href: "#experience",
  },
  {
    year: "2025–2026",
    category: "Internship",
    title: "Infosys Springboard Internship 6.0",
    summary: "Data Visualization Intern · 22 December 2025 – 25 February 2026",
    detail: "Worked on an interactive cyber threat visualization dashboard.",
    href: "#experience",
  },
  {
    year: "2026",
    category: "Virtual internship",
    title: "AI for Sustainability",
    summary: "1M1B · IBM SkillsBuild",
    detail: "Completed a sustainability-focused virtual internship associated with EcoSort AI.",
    href: "#projects",
  },
  {
    year: "2026",
    category: "Hackathon",
    title: "SAS Hackathon · CODESTROM",
    summary: "Insurance track · SAS Viya Intelligent Decisioning",
    detail: "Participated in a team project exploring insurance claims and fraud detection with synthetic test claims.",
    href: "#hackathon",
  },
];

function Timeline() {
  return (
    <section
      id="timeline"
      className="timeline-section py-24 border-y border-slate-800/50 bg-slate-900/35"
    >
      <div className="section-shell max-w-5xl">
        <div className="section-heading">
          <span className="section-kicker">Milestones</span>
          <h2>Learning by doing.</h2>
          <p>Academic steps and practical experiences that continue to shape my direction.</p>
        </div>

        <ol className="journey-timeline">
          {milestones.map((item) => (
            <li className="journey-item" key={`${item.year}-${item.title}`}>
              <span className="journey-marker" aria-hidden="true">
                <FaGraduationCap />
              </span>
              <details className="journey-card">
                <summary>
                  <span className="journey-summary">
                    <span className="journey-meta">
                      <span className="journey-year">{item.year}</span>
                      <span>{item.category}</span>
                    </span>
                    <strong>{item.title}</strong>
                    <small>{item.summary}</small>
                  </span>
                  <span className="journey-expand" aria-hidden="true"><FaArrowRight /></span>
                </summary>
                <div className="journey-detail">
                  <p>{item.detail}</p>
                  {item.href && (
                    <a href={item.href}>
                      Explore related work <FaArrowRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Timeline;
