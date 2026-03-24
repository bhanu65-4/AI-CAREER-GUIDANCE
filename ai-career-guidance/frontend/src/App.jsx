import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/protectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import InterestTest from "./pages/interestTest";
import SkillTest from "./pages/skillTest";
import CareerSuggestion from "./pages/carrerSuggestion";
import Result from "./pages/Result";

function App() {
  const location = useLocation();

  console.log("Current location:", location.pathname); // Debug log

  return (
    <>
      {/* Hide Navbar on login page */}
      {location.pathname !== "/login" && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/interest-test"
          element={
            <ProtectedRoute>
              <InterestTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/skill-test"
          element={
            <ProtectedRoute>
              <SkillTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/career-suggestion"
          element={
            <ProtectedRoute>
              <CareerSuggestion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <Result />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;