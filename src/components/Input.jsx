import React, { useState } from "react";
import "./Input.scss";

function isValidGitHubRepoUrl(url) {
  if (!url || typeof url !== "string") return false;
  const re =
    /^https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?(\.git)?$/i;
  return re.test(url.trim());
}

export default function Input({ onValidUrl }) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const valid = isValidGitHubRepoUrl(value);

  function handleChange(e) {
    setValue(e.target.value);
  }

  function handleBlur() {
    setTouched(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    if (onValidUrl) onValidUrl(value.trim());
    console.log("Valid GitHub repo URL:", value.trim());
  }

  return (
    <form className="gh-input" onSubmit={handleSubmit} noValidate>
      <p className="app__subtitle">Enter a GitHub repository URL</p>
      <div className="input-wrap">
        <input
          aria-label="GitHub repository URL"
          placeholder="https://github.com/owner/repo"
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          className="gh-input__field"
        />
        <button type="submit" className="gh-input__btn" disabled={!valid}>
          Save
        </button>
      </div>

      <div className="hint">
        {touched && !valid ? (
          <span className="hint--error">
            Enter a valid GitHub repo URL (https://github.com/owner/repo)
          </span>
        ) : (
          <span className="hint--ok">
            Only GitHub repository URLs are accepted.
          </span>
        )}
      </div>
    </form>
  );
}
