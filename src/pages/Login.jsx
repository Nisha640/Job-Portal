import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState("jobseeker");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    if (!loginForm.email || !loginForm.password) {
      setError("Please fill in all fields.");
      return;
    }
    // Mock login - accept any email/password
    setUser({
      name: loginForm.email.split("@")[0],
      email: loginForm.email,
      role,
    });
    navigate("/");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    if (!registerForm.name || !registerForm.email || !registerForm.password || !registerForm.confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (registerForm.password !== registerForm.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (registerForm.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setUser({
      name: registerForm.name,
      email: registerForm.email,
      role,
    });
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Job<span>Portal</span></h1>
          <p>Your gateway to the best opportunities</p>
        </div>

        {/* Tabs */}
        <div className="login-tabs">
          <button
            className={tab === "login" ? "active" : ""}
            onClick={() => { setTab("login"); setError(""); }}
          >
            Login
          </button>
          <button
            className={tab === "register" ? "active" : ""}
            onClick={() => { setTab("register"); setError(""); }}
          >
            Register
          </button>
        </div>

        {/* Role Selector */}
        <div className="role-selector">
          <button
            className={role === "jobseeker" ? "role-active" : ""}
            onClick={() => setRole("jobseeker")}
          >
            👤 Job Seeker
          </button>
          <button
            className={role === "employer" ? "role-active" : ""}
            onClick={() => setRole("employer")}
          >
            🏢 Employer
          </button>
        </div>

        {error && <div className="error-msg">⚠️ {error}</div>}

        {/* Login Form */}
        {tab === "login" && (
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="submit-btn">
              Login as {role === "jobseeker" ? "Job Seeker" : "Employer"}
            </button>
            <p className="switch-link">
              Don't have an account?{" "}
              <span onClick={() => setTab("register")}>Register here</span>
            </p>
          </form>
        )}

        {/* Register Form */}
        {tab === "register" && (
          <form className="auth-form" onSubmit={handleRegister}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={registerForm.name}
                onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={registerForm.email}
                onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password (min 6 chars)"
                value={registerForm.password}
                onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={registerForm.confirm}
                onChange={(e) => setRegisterForm({ ...registerForm, confirm: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="submit-btn">
              Register as {role === "jobseeker" ? "Job Seeker" : "Employer"}
            </button>
            <p className="switch-link">
              Already have an account?{" "}
              <span onClick={() => setTab("login")}>Login here</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
