import React from "react";

function InputField({
  label,
  type,
  name,
  value,
  placeholder,
  onChange,
  error,
  autoComplete,
  showPassword,
  onToggleShow,
}) {
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <div className="input-control">
        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          autoComplete={autoComplete}
          className={error ? "input-error" : ""}
        />
        {isPassword && (
          <button type="button" className="password-toggle" onClick={onToggleShow}>
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export default InputField;
