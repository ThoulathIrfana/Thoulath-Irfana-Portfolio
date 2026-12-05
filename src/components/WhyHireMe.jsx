import {
  FaChartLine,
  FaCode,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";

const valueCards = [
  {
    icon: FaChartLine,
    title: "An analytical foundation",
    description: "CSBS studies and data visualization work help me approach problems with structure and curiosity.",
  },
  {
    icon: FaCode,
    title: "Practical project work",
    description: "I learn by building with analytics, AI and software tools across academic and internship projects.",
  },
  {
    icon: FaUsers,
    title: "Collaborative mindset",
    description: "Hackathon and team-project experiences have helped me practice learning and solving problems together.",
  },
  {
    icon: FaLightbulb,
    title: "Room to keep growing",
    description: "I bring curiosity, persistence and a willingness to keep refining my technical skills.",
  },
];

function WhyHireMe() {
  return (
    <section className="value-section py-24 border-y border-slate-800/50 bg-slate-900/35">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">What I bring</span>
          <h2>Thoughtful work. Continuous learning.</h2>
          <p>
            A growing technical foundation, hands-on project practice and an
            open, curious approach to solving problems.
          </p>
        </div>

        <div className="value-grid">
          {valueCards.map(({ icon: Icon, title, description }, index) => (
            <article className="surface-card value-card" key={title}>
              <span className="value-card-index">0{index + 1}</span>
              <span className="value-card-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyHireMe;
