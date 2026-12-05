import { useState } from "react";
import {
  FaBrain,
  FaChartBar,
  FaCode,
  FaDatabase,
  FaServer,
  FaTools,
  FaWindowMaximize,
} from "react-icons/fa";

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const skillCategories = [
    {
      title: "Programming",
      icon: FaCode,
      skills: ["Python", "Java", "C", "SQL", "JavaScript"],
    },
    {
      title: "Frontend",
      icon: FaWindowMaximize,
      skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend",
      icon: FaServer,
      skills: ["Node.js", "Express.js", "Spring Boot", "REST APIs"],
    },
    {
      title: "Databases",
      icon: FaDatabase,
      skills: ["MySQL", "MongoDB", "RDBMS"],
    },
    {
      title: "Data Analytics",
      icon: FaChartBar,
      skills: [
        "Power BI",
        "Microsoft Excel",
        "Data Cleaning",
        "Exploratory Data Analysis",
        "Data Visualization",
        "Dashboards",
      ],
    },
    {
      title: "AI and Machine Learning",
      icon: FaBrain,
      skills: [
        "Machine Learning",
        "NLP",
        "Sentiment Analysis",
        "Clustering",
        "LLM Integration",
        "Ollama",
        "IBM Granite",
        "Streamlit",
      ],
    },
    {
      title: "Tools",
      icon: FaTools,
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Jupyter Notebook",
        "Google Colab",
        "Vercel",
        "Pytest",
      ],
    },
  ];
  const filteredCategories = skillCategories
    .filter((category) => activeCategory === "All" || category.title === activeCategory)
    .map((category) => ({
      ...category,
      visibleSkills: category.skills.filter((skill) =>
        skill.toLowerCase().includes(query.trim().toLowerCase())
      ),
    }))
    .filter((category) => category.visibleSkills.length > 0);

  return (
    <section id="skills" className="skills-section py-24">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Technical toolkit</span>
          <h2>Skills</h2>
          <p>Tools and concepts developed through coursework, internships, and hands-on projects.</p>
        </div>

        <div className="mx-auto mb-8 flex max-w-3xl flex-col gap-3 sm:flex-row">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search technologies..."
            aria-label="Search technologies"
            className="min-h-12 flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-4 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
          />
          <select
            value={activeCategory}
            onChange={(event) => setActiveCategory(event.target.value)}
            aria-label="Filter skill category"
            className="min-h-12 rounded-xl border border-slate-700 bg-slate-900 px-4 text-slate-200 outline-none focus:border-cyan-400"
          >
            <option>All</option>
            {skillCategories.map((category) => (
              <option key={category.title}>{category.title}</option>
            ))}
          </select>
        </div>

        <div className="skills-grid">
          {filteredCategories.map(({ title, icon: Icon, visibleSkills }) => (
            <article
              key={title}
              className="surface-card skill-category-card"
            >
              <h3>
                <span className="skill-category-icon"><Icon aria-hidden="true" /></span>
                {title}
              </h3>

              <div className="skill-tags">
                {visibleSkills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        {filteredCategories.length === 0 && (
          <p className="skills-empty" role="status">No skills match that search. Try another term or category.</p>
        )}

      </div>
    </section>
  );
}

export default Skills;