import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { interestQuestions } from "../data/interestQuestions";
import { submitInterestTest } from "../api";

export default function InterestTest() {
  const [responses, setResponses] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const setAnswer = (id, value) => setResponses((prev) => ({ ...prev, [id]: Number(value) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.keys(responses).length !== interestQuestions.length) {
      setError("Answer all questions first");
      return;
    }
    const res = await submitInterestTest({ answers: responses });
    if (res.message && res.message.includes("successfully")) {
      navigate("/skill-test");
    } else {
      setError(res.message || "Failed to submit test");
    }
  };

  return (
    <div className="test-page">
      <div className="test-header">
        <h2>🎯 Interest Test</h2>
        <p>Discover what excites you! Rate each statement based on your genuine interests.</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{
            width: `${(Object.keys(responses).length / interestQuestions.length) * 100}%`
          }}></div>
        </div>
        <p className="progress-text">{Object.keys(responses).length}/{interestQuestions.length} Answered</p>
      </div>
      <div className="page">
        <form onSubmit={handleSubmit}>
        {interestQuestions.map((q) => (
          <div key={q.id} className="question">
            <p>{q.id}. {q.text}</p>
            <div className="options">
              {[
                { value: 1, label: "Strongly Disagree" },
                { value: 2, label: "Disagree" },
                { value: 3, label: "Agree" },
                { value: 4, label: "Strongly Agree" }
              ].map(({ value, label }) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={`interest-${q.id}`}
                    value={value}
                    checked={responses[q.id] === value}
                    onChange={() => setAnswer(q.id, value)}
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        ))}
        <button type="submit">Submit Interest Test</button>
        </form>
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}