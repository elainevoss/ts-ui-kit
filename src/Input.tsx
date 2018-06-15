/**
 * Input (2018): label + input + hint/error.
 * Controlled or uncontrolled; `name` required for
 * uncontrolled (form submit collects by name).
 */
import * as React from "react";

export interface InputProps {
  name?: string;
  label: string;
  type?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  hint?: string;
  error?: string;
  required?: boolean;
}

export function Input({
  name,
  label,
  type = "text",
  value,
  defaultValue,
  onChange,
  hint,
  error,
  required,
}: InputProps) {
  const state = error ? "ui-input--error" : "";
  return (
    <div className={"ui-field " + state}>
      <label className="ui-label">
        {label}
        {required ? <span> *</span> : null}
      </label>
      <input
        className="ui-input"
        name={name}
        type={type}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        required={required}
      />
      {error ? (
        <span className="ui-error">{error}</span>
      ) : hint ? (
        <span className="ui-hint">{hint}</span>
      ) : null}
    </div>
  );
}
