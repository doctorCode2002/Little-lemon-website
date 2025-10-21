import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";
import pages from "../../../utils/pages";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    // This is a demo site, so we'll just redirect to home
    navigate(pages.get("home").path);
  };

  return (
    <div className="container login-page">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p className="login-description">
          Please note: This is a demo site — no actual login is required. You
          can click "Sign In" to continue.
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <p className="error-message">{error}</p>}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="button-primary">
            Sign In
          </button>

          <div className="form-footer">
            <a href="#forgot-password">Forgot password?</a>
            <span className="separator">•</span>
            <a href="#create-account">Create account</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
