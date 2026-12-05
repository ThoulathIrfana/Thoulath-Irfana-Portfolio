function Education() {
  const education = [
    {
      degree: "B.Tech Computer Science & Business Systems",
      school:
        "Sri Krishna College of Engineering and Technology",
      year: "2024–2028",
      score: "CGPA: 8.56 (up to 4th semester)",
    },
    {
      degree: "Higher Secondary Education",
      school:
        "Government Higher Secondary School, Pudumadam, Ramanathapuram, Tamil Nadu",
      year: "Completed 2024",
      score: "90%",
    },
    {
      degree: "Secondary School Leaving Certificate",
      school:
        "Government Girls High School, Pudumadam, Ramanathapuram, Tamil Nadu",
      year: "Completed 2022",
      score: "94.6%",
    },
  ];

  return (
    <section
      id="education"
      className="py-24 text-white"
    >
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Academic path</span>
          <h2>Education</h2>
          <p>Foundations in computing, business systems and analytical problem-solving.</p>
        </div>

        <div className="education-grid">
          {education.map((edu, index) => (
            <article
              key={edu.degree}
              className="surface-card education-card"
            >
              <span className="education-index">0{index + 1}</span>
              <span className="education-year">{edu.year}</span>
              <h3>{edu.degree}</h3>
              <p>{edu.school}</p>
              <div className="education-score">{edu.score}</div>
              {index === 0 && (
                <span className="education-current">
                  Current program
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;