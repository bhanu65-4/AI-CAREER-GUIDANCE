import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { skillQuestions } from "../data/skillQuestions";
import { submitSkillTest } from "../api";

export default function SkillTest() {
  const [responses, setResponses] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const setAnswer = (id, value) => setResponses((prev) => ({ ...prev, [id]: Number(value) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.keys(responses).length !== skillQuestions.length) {
      setError("Answer all questions first");
      return;
    }
    const res = await submitSkillTest({ answers: responses });
    if (res.message && res.message.includes("successfully")) {
      navigate("/career-suggestion");
    } else {
      setError(res.message || "Failed to submit test");
    }
  };

  return (
    <div className="page">
      <h2>Skill Test</h2>
      <form onSubmit={handleSubmit}>
        {skillQuestions.map((q) => (
          <div key={q.id} className="question">
            <p>{q.id}. {q.text}</p>
            <div className="options">
              {[
                { value: 1, label: "Strongly Disagree" },
                { value: 2, label: "Disagree" },
                { value: 3, label: "Neutral" },
                { value: 4, label: "Agree" },
                { value: 5, label: "Strongly Agree" }
              ].map(({ value, label }) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={`skill-${q.id}`}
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
        <button type="submit">Submit Skill Test</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}