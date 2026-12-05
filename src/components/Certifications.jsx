import { useState } from "react";

function Certifications() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = [
    {
      title: "NPTEL",
      items: [
        "Natural Language Processing — IIT Kharagpur, July–October 2026 — 77% — Elite + Silver, Top 5%",
        "Ethical Hacking — IIT Kharagpur, July–October 2026 — 68% — Elite",
        "Python for Data Science — IIT Madras, July–August 2025 — 61% — Elite",
      ],
    },
    {
      title: "Internships",
      items: [
        "Infosys Internship",
        "GrowthLink Data Science Internship",
        "1M1B / IBM SkillsBuild AI for Sustainability",
      ],
    },
    {
      title: "AI & Data Science",
      items: [
        "IBM Data Analytics Essentials",
        "Machine Learning",
        "Data Science",
        "HP Data Science",
        "Yuva AI",
      ],
    },
    {
      title: "Programming",
      items: [
        "C Programming",
        "Data Structures & Algorithms",
        "Database and SQL",
        "Software Engineering & Agile",
      ],
    },
    {
      title: "Power BI & Analytics",
      items: [
        "Power BI Foundation",
        "Business Intelligence",
        "Data Visualization",
      ],
    },
    {
      title: "Professional Skills",
      items: [
        "Email Writing",
        "Public Speaking",
        "Time Management",
        "Design Thinking",
      ],
    },
  ];
  const visibleCategories = categories
    .filter((category) => activeCategory === "All" || category.title === activeCategory)
    .map((category) => ({
      ...category,
      items: category.items.filter((item) =>
        `${category.title} ${item}`.toLowerCase().includes(query.trim().toLowerCase())
      ),
    }))
    .filter((category) => category.items.length > 0);

  return (
    <section
      id="certifications"
      className="py-24 border-y border-slate-800/50 bg-slate-900/35 text-white"
    >
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Continuous learning</span>
          <h2>Certifications</h2>
        </div>

        <div className="certification-controls mx-auto mb-8">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search certifications..."
            aria-label="Search certifications"
            className="min-h-12 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-400"
          />
          <div className="certification-filters" role="group" aria-label="Certification categories">
            {["All", ...categories.map((category) => category.title)].map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? "certification-filter active" : "certification-filter"}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {visibleCategories.map((category) => (
            <article
              key={category.title}
              className="surface-card certification-card"
            >
              <h3>
                {category.title}
              </h3>

              <ul>
                {category.items.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">↗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        {visibleCategories.length === 0 && (
          <p className="certification-empty" role="status">
          No learning records match that search. Try another term or category.
          </p>
        )}
      </div>
    </section>
  );
}

export default Certifications;