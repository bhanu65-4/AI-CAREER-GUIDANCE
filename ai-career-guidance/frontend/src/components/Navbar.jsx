import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <Link to="/dashboard" className="nav-brand">AI Career Guidance</Link>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/interest-test">Interest Test</Link>
        <Link to="/skill-test">Skill Test</Link>
        <Link to="/career-suggestion">Career</Link>
        <Link to="/result">Result</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;