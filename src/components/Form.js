import React, { useState } from "react";
import "./DesignForm.css";
import InputField from "./InputField";

function Form({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Welcome Back</h2>
      <p className="login-subtitle">Please log in to continue</p>

      <form onSubmit={handleSubmit} className="login-form">
        <InputField
          label="Username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="forgot-password">
          <a href="#">Forgot password?</a>
        </div>

        <button type="submit" className="login-button">Login</button>

        <p className="login-or">or continue with</p>

        <div className="social-login">
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google"
            className="social-logo google-logo"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
            alt="Facebook"
            className="social-logo facebook-logo"
          />
        </div>

        <p className="signup-text">
          Don’t have an account? <a href="#">Sign up</a>
        </p>
      </form>
    </div>
  );
}

export default Form;
