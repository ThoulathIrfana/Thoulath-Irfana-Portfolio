import { FaArrowRight, FaBriefcase, FaGraduationCap } from "react-icons/fa";
import "../styles/Experience.css";

const experiences = [
  {
    period: "22 Dec 2025 – 25 Feb 2026",
    organization: "Infosys Springboard 6.0",
    role: "Data Visualization Intern",
    project: "CyberShield — Cyber Threat Visualization Dashboard",
    description:
      "Built a dashboard for monitoring security incidents and threat intelligence data.",
    highlights: [
      "Cleaned and analyzed cybersecurity datasets with Python and SQL.",
      "Explored attack patterns and anomaly trends.",
      "Created interactive visualizations for security incident monitoring.",
    ],
    kind: "Internship",
  },
  {
    period: "29 Mar – 29 Apr 2025",
    organization: "GrowthLink",
    role: "Data Science Intern",
    project: "One-month internship",
    description:
      "Completed a one-month data science internship focused on practical project experience.",
    highlights: ["Certificate ID: GWLKC385925"],
    kind: "Internship",
  },
  {
    period: "Completed 27 Jul 2026",
    organization: "1M1B · IBM SkillsBuild",
    role: "AI for Sustainability Virtual Intern",
    project: "EcoSort AI — Waste Segregation Assistant",
    description:
      "Worked on a waste segregation assistant supporting Sustainable Development Goal 12.",
    highlights: ["Certificate ID: PLAN-56138075980A"],
    kind: "Virtual internship",
  },
  {
    period: "Capstone project",
    organization: "AICTE · IBM",
    role: "SmartLecture AI Pro",
    project: "AI-based lecture assistance web application",
    description:
      "Developed as an AI-focused capstone project; not presented as an internship.",
    highlights: ["React · TypeScript · Vite · Supabase"],
    kind: "Capstone",
  },
];

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Industry exposure</span>
          <h2>Experience</h2>
          <p>
            Internship and capstone work where I have applied data, software,
            and AI concepts in practical projects.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-card" key={item.organization}>
              <span className="experience-marker" aria-hidden="true">
                {item.kind === "Capstone" ? <FaGraduationCap /> : <FaBriefcase />}
              </span>
              <div className="experience-card-top">
                <span className="experience-period">{item.period}</span>
                <span className="experience-kind">{item.kind}</span>
              </div>
              <div className="experience-card-content">
                <div>
                  <h3>{item.organization}</h3>
                  <p className="experience-role">{item.role}</p>
                  <p className="experience-project">{item.project}</p>
                </div>
                <div className="experience-summary">
                  <p>{item.description}</p>
                  <ul>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {index < experiences.length - 1 && (
                <span className="experience-connector" aria-hidden="true">
                  <FaArrowRight />
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
