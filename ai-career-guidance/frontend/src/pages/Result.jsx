import { useEffect, useState } from "react";
import { getResult, updateResourceProgress } from "../api";

export default function Result() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState({});

  useEffect(() => {
    (async () => {
      const res = await getResult();
      if (res.bestCareer) {
        setResult(res);
        // Initialize progress from backend
        const prog = {};
        (res.resourceProgress || []).forEach(p => {
          prog[p.resourceIndex] = p;
        });
        setProgress(prog);
      } else {
        setError(res.message || "No result yet");
      }
    })();
  }, []);

  const handleProgressChange = async (index, field, value) => {
    const newProgress = { ...progress };
    if (!newProgress[index]) {
      newProgress[index] = { done: false, percentage: 0, relearn: false };
    }
    newProgress[index][field] = value;
    setProgress(newProgress);

    // Update backend
    await updateResourceProgress(index, newProgress[index].done, newProgress[index].percentage, newProgress[index].relearn);
  };

  return (
    <div className="test-page">
      <div className="test-header">
        <h2>📊 Your Assessment Results</h2>
        <p>Your personalized career recommendations based on your assessment</p>
      </div>
      <div className="page">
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
                    <div className="progress-controls">
                      <label>
                        <input
                          type="checkbox"
                          checked={progress[index]?.done || false}
                          onChange={(e) => handleProgressChange(index, 'done', e.target.checked)}
                        />
                        Done
                      </label>
                      <label>
                        Progress (%):
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={progress[index]?.percentage || 0}
                          onChange={(e) => handleProgressChange(index, 'percentage', parseInt(e.target.value) || 0)}
                        />
                      </label>
                      <button
                        onClick={() => handleProgressChange(index, 'relearn', !progress[index]?.relearn)}
                        className="relearn-btn"
                      >
                        {progress[index]?.relearn ? 'Re-learning' : 'Re-learn'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
}