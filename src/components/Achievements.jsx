import { FaAward, FaBriefcase, FaGraduationCap, FaUsers } from "react-icons/fa";

const achievements = [
  {
    icon: FaGraduationCap,
    category: "University",
    title: "8.56 CGPA",
    detail: "B.Tech CSBS · through 4th semester",
  },
  {
    icon: FaGraduationCap,
    category: "School",
    title: "90% HSC",
    detail: "Government Higher Secondary School, Pudumadam",
  },
  {
    icon: FaGraduationCap,
    category: "School",
    title: "94.6% SSLC",
    detail: "Government Girls High School, Pudumadam",
  },
  {
    icon: FaAward,
    category: "NPTEL · NLP",
    title: "Elite + Silver · Top 5%",
    detail: "77% · IIT Kharagpur",
  },
  {
    icon: FaAward,
    category: "NPTEL · Ethical Hacking",
    title: "Elite",
    detail: "68% · IIT Kharagpur",
  },
  {
    icon: FaAward,
    category: "NPTEL · Python for Data Science",
    title: "Elite",
    detail: "61% · IIT Madras",
  },
  {
    icon: FaBriefcase,
    category: "Practical experience",
    title: "Internship projects",
    detail: "Data visualization and data science internship experience.",
  },
  {
    icon: FaUsers,
    category: "Team CODESTROM",
    title: "SAS Hackathon 2026",
    detail: "Participated in the Insurance track.",
  },
];

function Achievements() {
  return (
    <section id="achievements" className="achievements-section py-24">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Selected highlights</span>
          <h2>Progress worth sharing.</h2>
        </div>

        <div className="achievement-grid">
          {achievements.map(({ icon: Icon, category, title, detail }) => (
            <article className="surface-card achievement-card" key={`${category}-${title}`}>
              <span className="achievement-icon"><Icon aria-hidden="true" /></span>
              <span className="achievement-category">{category}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
