import React, { useState } from "react";
import InputField from "../components/InputField";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login({ onLogin, onModeChange }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    else if (!emailPattern.test(form.email)) nextErrors.email = "Enter a valid email.";
    if (!form.password) nextErrors.password = "Password is required.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    const response = onLogin(form);
    if (!response.success) {
      setSubmitError(response.message);
      return;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <h2>Login</h2>
        <p>Secure access to your dashboard with one click.</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <InputField
          label="Email"
          name="email"
          type="email"
          value={form.email}
          placeholder="you@example.com"
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <InputField
          label="Password"
          name="password"
          type="password"
          value={form.password}
          placeholder="Enter your password"
          onChange={handleChange}
          error={errors.password}
          autoComplete="current-password"
          showPassword={showPassword}
          onToggleShow={() => setShowPassword((prev) => !prev)}
        />
        {submitError && <div className="form-error">{submitError}</div>}
        <button className="btn btn-primary" type="submit">
          Sign In
        </button>
      </form>
      <div className="auth-footer">
        <p>
          New here? <button type="button" className="link-button" onClick={onModeChange}>Create account</button>
        </p>
      </div>
    </div>
  );
}

export default Login;
