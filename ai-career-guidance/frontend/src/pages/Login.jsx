import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup, login } from "../api";

export default function Login() {
  console.log("Login component rendered"); // Debug log

  const [mode, setMode] = useState("login");
  const [input, setInput] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const action = mode === "login" ? login : signup;
    const res = await action(input);
    if (res.token) {
      localStorage.setItem("token", res.token);
      navigate("/dashboard");
    } else {
      setMessage(res.message || "Error occurred");
    }
  };

  return (
    <div className="login-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Discover Your Dream Career</h1>
          <p className="hero-description">
            Take our comprehensive career assessment tests to find the perfect career path that matches your interests and skills.
            Get personalized recommendations and learning resources to kickstart your journey.
          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">🎯</span>
              <span>Interest Assessment</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🛠️</span>
              <span>Skill Evaluation</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <span>Personalized Results</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-shapes">
            <div className="shape shape-1">💼</div>
            <div className="shape shape-2">🚀</div>
            <div className="shape shape-3">📈</div>
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="form-wrapper">
          <div className="form-header">
            <h2>{mode === "login" ? "Welcome Back" : "Join Us Today"}</h2>
            <p>{mode === "login" ? "Sign in to continue your career journey" : "Create your account to get started"}</p>
          </div>
          <form onSubmit={submit}>
            <input name="email" type="email" placeholder="Email" value={input.email} onChange={handleChange} required />
            <div className="password-input-container">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={input.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            <button type="submit">{mode === "login" ? "Login" : "Signup"}</button>
          </form>
          <button className="link-btn" onClick={() => setMode((m) => (m === "login" ? "signup" : "login"))}>
            {mode === "login" ? "Create an account" : "Already have account? Login"}
          </button>
          {message && <div className="error">{message}</div>}
        </div>
      </div>
    </div>
  );
}