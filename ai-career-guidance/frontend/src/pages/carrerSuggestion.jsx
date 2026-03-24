import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getResult } from "../api";

export default function CareerSuggestion() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const res = await getResult();
      if (res.success) setResult(res);
      else setError(res.message || "No result yet");
    })();
  }, []);

  return (
    <div className="page">
      <h2>Your Career Recommendation</h2>
      {error && <div className="error">{error}</div>}
      {result ? (
        <div className="results-container">
          <div className="career-card">
            <h3>Suggested Career Path</h3>
            <p className="career-description">{result.bestCareer}</p>
            <p className="career-description">{result.careerNotes}</p>
          </div>

          <div className="action-plan">
            <h4>Your Action Plan</h4>
            <p>{result.actionPlan}</p>
          </div>

          <div className="action-card" onClick={() => navigate("/result")}>
            <h3>View Detailed Results</h3>
            <p>See your complete assessment scores and analysis.</p>
            <button>View Full Results</button>
          </div>
        </div>
      ) : !error ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading your career recommendation...</p>
        </div>
      ) : null}
    </div>
  );
}