import {
  FaBrain,
  FaChartLine,
  FaCode,
  FaLeaf,
  FaLightbulb,
} from "react-icons/fa";

const storyCards = [
  {
    icon: FaChartLine,
    title: "Data with purpose",
    description: "Turning complex information into clear visual stories and useful insights.",
  },
  {
    icon: FaBrain,
    title: "Curious about AI",
    description: "Exploring practical applications of machine learning and language models.",
  },
  {
    icon: FaCode,
    title: "Building to learn",
    description: "Developing analytics, AI and software projects through hands-on practice.",
  },
  {
    icon: FaLightbulb,
    title: "How I work",
    description: "Persistence, independence and creativity guide my continuous improvement.",
  },
];

function About() {
  return (
    <section id="about" className="about-section py-24 border-y border-slate-800/50 bg-slate-900/35">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">A little about me</span>
          <h2>Curiosity, shaped into useful work.</h2>
          <p>
            I connect data, thoughtful technology and practical problem-solving
            to make ideas easier to understand and use.
          </p>
        </div>

        <div className="about-story-grid">
          <article className="surface-card about-story-card">
            <span className="about-card-index">01 / THE STORY</span>
            <h3>Hi, I’m Thoulath Irfana...</h3>
            <p>
              I’m a B.Tech Computer Science and Business Systems student at Sri
              Krishna College of Engineering and Technology. I’m interested in
              the space where analytics, AI and software development meet.
            </p>
            <p>
              Through internships, technical projects and collaborative
              challenges, I’ve explored data visualization, AI-based
              applications and web development. I enjoy learning by building,
              asking better questions and refining the work as I go.
            </p>
            <div className="about-personal-note">
              <FaLeaf aria-hidden="true" />
              <span>Away from the screen, I enjoy gardening and exploring new ideas.</span>
            </div>
          </article>

          <div className="about-interest-grid">
            {storyCards.map(({ icon: Icon, title, description }, index) => (
              <article className="surface-card about-interest-card" key={title}>
                <span className="about-interest-top">
                  <Icon aria-hidden="true" />
                  <span>0{index + 2}</span>
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about-focus-strip" aria-label="Career interests">
          <span>Currently exploring</span>
          <ul>
            <li>Data analytics</li>
            <li>Data science</li>
            <li>Artificial intelligence</li>
            <li>Software development</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
