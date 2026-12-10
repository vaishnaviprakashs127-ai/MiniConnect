import React, { useState } from "react";
import "./Auth.css";

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  // Switch between Login and Signup
  const toggleForm = () => {
    setIsLogin(!isLogin);
    setUsername("");
    setEmail("");
    setError("");
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!isLogin && !username.trim()) {
      setError("Please enter your username.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email.");
      return;
    }

    const userData = {
      username: isLogin
        ? email.trim().split("@")[0]
        : username.trim(),
      email: email.trim()
    };

    setError("");

    // Call the function received from App.jsx
    if (onLogin) {
      onLogin(userData);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-icon">M</div>
          <h1>MiniConnect</h1>
        </div>

        <h2>
          {isLogin ? "Welcome Back!" : "Create Your Account"}
        </h2>

        <p className="auth-subtitle">
          {isLogin
            ? "Connect with people and share your thoughts."
            : "Join MiniConnect and start connecting!"}
        </p>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button type="submit" className="auth-button">
            {isLogin ? "Login" : "Sign Up"}
          </button>

        </form>

        <p className="auth-switch">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            className="switch-button"
            onClick={toggleForm}
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>

        <p className="auth-footer">
          Welcome to your community!
        </p>

      </div>
    </div>
  );
}

export default Auth;
