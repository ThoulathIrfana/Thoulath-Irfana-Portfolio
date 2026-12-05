import { FaArrowRight, FaBolt, FaFlask, FaUsers } from "react-icons/fa";

const workflow = [
  "Claim input",
  "Business rule evaluation",
  "Risk assessment",
  "Fraud risk score",
  "Recommended action",
];

const outcomes = [
  { score: "20", action: "Standard review", className: "standard" },
  { score: "50", action: "Manual review", className: "manual" },
  { score: "90", action: "Investigate", className: "investigate" },
];

function Hackathon() {
  return (
    <section id="hackathon" className="hackathon-section py-24">
      <div className="section-shell">
        <div className="hackathon-card">
          <div className="hackathon-heading">
            <div>
              <span className="section-kicker">Insurance track · 2026</span>
              <h2>SAS Hackathon</h2>
              <p>
                A team decisioning workflow for insurance claims and fraud-risk
                review, explored with SAS Viya Intelligent Decisioning.
              </p>
            </div>
            <div className="hackathon-team-mark" aria-label="Team CODESTROM">
              <FaUsers aria-hidden="true" />
              <span>Team</span>
              <strong>CODESTROM</strong>
            </div>
          </div>

          <div className="hackathon-facts">
            <div>
              <FaBolt aria-hidden="true" />
              <span>Decision</span>
              <strong>CODESTROM_Insurance_Fraud_Detection (1.0)</strong>
            </div>
            <div>
              <FaFlask aria-hidden="true" />
              <span>Test scenario</span>
              <strong>30 synthetic claims · 9 business rules</strong>
              <small>CODESTROM_Insurance_Fraud_Detection_Test</small>
            </div>
          </div>

          <div className="hackathon-workflow" aria-label="Claim evaluation workflow">
            {workflow.map((step, index) => (
              <div className="hackathon-step-wrap" key={step}>
                <div className="hackathon-step">
                  <span>0{index + 1}</span>
                  <strong>{step}</strong>
                </div>
                {index < workflow.length - 1 && (
                  <FaArrowRight className="hackathon-step-arrow" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="hackathon-outcomes" aria-label="Risk score action examples">
            {outcomes.map((outcome) => (
              <div className={`hackathon-outcome ${outcome.className}`} key={outcome.score}>
                <span>Risk score</span>
                <strong>{outcome.score}</strong>
                <small>{outcome.action}</small>
              </div>
            ))}
          </div>

          <p className="hackathon-note">
            I participated as part of CODESTROM. The described test set used
            synthetic claims; no commercial deployment or hackathon award is claimed.
          </p>
          <p className="hackathon-note">
            The exercise connected rule evaluation to risk scores and review actions in a decisioning workflow.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hackathon;
