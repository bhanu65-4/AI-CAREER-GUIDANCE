import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page dashboard">
      <h2>Welcome to AI Career Guidance</h2>
      <p>Discover your ideal career path through our comprehensive assessment tests.</p>

      <div className="actions">
        <div className="action-card" onClick={() => navigate("/interest-test")}>
          <div className="card-icon">🎯</div>
          <h3>Interest Test</h3>
          <p>Explore your passions and interests to find careers that excite you.</p>
          <button>Start Interest Test</button>
        </div>

        <div className="action-card" onClick={() => navigate("/skill-test")}>
          <div className="card-icon">🛠️</div>
          <h3>Skill Test</h3>
          <p>Assess your current skills and identify areas for growth.</p>
          <button>Start Skill Test</button>
        </div>

        <div className="action-card" onClick={() => navigate("/career-suggestion")}>
          <div className="card-icon">💼</div>
          <h3>Career Suggestion</h3>
          <p>Get personalized career recommendations based on your results.</p>
          <button>View Suggestions</button>
        </div>

        <div className="action-card" onClick={() => navigate("/result")}>
          <div className="card-icon">📊</div>
          <h3>View Results</h3>
          <p>See your complete assessment results and detailed analysis.</p>
          <button>View Results</button>
        </div>
      </div>
    </div>
  );
}