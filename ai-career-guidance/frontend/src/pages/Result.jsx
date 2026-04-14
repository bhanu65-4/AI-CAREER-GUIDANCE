import { useEffect, useState } from "react";
import { getResult } from "../api";

export default function Result() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const res = await getResult();
      if (res.bestCareer) setResult(res);
      else setError(res.message || "No result yet");
    })();
  }, []);

  return (
    <div className="page">
      <h2>Your Career Assessment Results</h2>
      {error && <div className="error">{error}</div>}
      {result && (
        <div className="results-container">
          <div className="score-card">
            <h3>Assessment Scores</h3>
            <div className="score-value">{result.totalScore}</div>
            <p>Total Score</p>
          </div>

          <div className="score-card">
            <h3>Interest Score</h3>
            <div className="score-value">{result.interestScore}</div>
            <p>Out of 100</p>
          </div>

          <div className="score-card">
            <h3>Skill Score</h3>
            <div className="score-value">{result.skillScore}</div>
            <p>Out of 100</p>
          </div>

          <div className="career-card">
            <h3>Recommended Career</h3>
            <p className="career-description">{result.bestCareer}</p>
            <p className="career-description">{result.careerNotes}</p>
          </div>

          <div className="action-plan">
            <h4>Action Plan</h4>
            <p>{result.actionPlan}</p>
          </div>

          {result.learningResources && result.learningResources.length > 0 && (
            <div className="learning-resources">
              <h4>Recommended Learning Resources</h4>
              <div className="resources-grid">
                {result.learningResources.map((resource, index) => (
                  <div key={index} className="resource-card">
                    <h5>{resource.name}</h5>
                    <p className="resource-type">{resource.type}</p>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                      Visit Resource →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}