import React, { useState } from "react";
import InputField from "../components/InputField";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Signup({ onSignup, onModeChange }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    else if (!emailPattern.test(form.email)) nextErrors.email = "Enter a valid email.";
    if (!form.password) nextErrors.password = "Password is required.";
    else if (form.password.length < 6) nextErrors.password = "Password must be at least 6 characters.";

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

    const response = onSignup(form);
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
        <h2>Create account</h2>
        <p>Register quickly and keep your access secure.</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <InputField
          label="Full Name"
          name="name"
          type="text"
          value={form.name}
          placeholder="John Doe"
          onChange={handleChange}
          error={errors.name}
          autoComplete="name"
        />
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
          placeholder="Create a strong password"
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
          showPassword={showPassword}
          onToggleShow={() => setShowPassword((prev) => !prev)}
        />
        {submitError && <div className="form-error">{submitError}</div>}
        <button className="btn btn-primary" type="submit">
          Sign Up
        </button>
      </form>
      <div className="auth-footer">
        <p>
          Already registered? <button type="button" className="link-button" onClick={onModeChange}>Sign in</button>
        </p>
      </div>
    </div>
  );
}

export default Signup;
