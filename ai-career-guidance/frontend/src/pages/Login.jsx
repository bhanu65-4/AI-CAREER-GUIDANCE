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
    <div className="form-wrapper">
      <h2>{mode === "login" ? "Login" : "Signup"}</h2>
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
  );
}