import React, { useState } from "react";
import "../styles/Login.css";


const SIGNUP_ROLES = ["Viewer", "Artist", "Curator"];

const SignUpPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Viewer");
  const [agree, setAgree] = useState(false);
  const [verificationChecked, setVerificationChecked] = useState(false);
  const [alert, setAlert] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName || !email || !password) {
      setAlert("Please fill in your name, email, and password.");
      return;
    }
    if (!agree) {
      setAlert("Please agree to the terms to continue.");
      return;
    }
    if (!verificationChecked) {
      setAlert("Please complete the human verification.");
      return;
    }

    setAlert("Account created successfully! You can now sign in.");
  };

  return (
    <div className="premium-login-wrapper">
      {/* Left: text + features (aligned with login) */}
      <div className="login-left-premium">
        <div className="login-left-content">
          <div className="login-logo-section">
            <h1>Create Account</h1>
            <p className="tagline">
              Begin your journey with the world&apos;s finest artists. Join as a viewer, artist, or curator.
            </p>
          </div>

          <div className="login-features">
            <div className="feature-item">
              <div className="feature-icon">🎨</div>
              <div className="feature-text">
                <h4>Showcase your work</h4>
                <p>Create a profile, upload artworks, and build your audience.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">🤝</div>
              <div className="feature-text">
                <h4>Connect with curators</h4>
                <p>Get discovered for exhibitions, residencies, and collaborations.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">📬</div>
              <div className="feature-text">
                <h4>Stay in the loop</h4>
                <p>Receive curated updates about shows and new artists.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: sign‑up card (same size as login card) */}
      <div className="login-right-premium">
        <div className="login-form-container">
          {/* Small step indicator but only one step */}
          <div className="step-indicator">
            <div className="step-indicator-item">
              <div className="step-number step-number-active">1</div>
              <span className="step-label">Details</span>
            </div>
            <div className="step-indicator-item">
              <div className="step-number">2</div>
              <span className="step-label">Verify</span>
            </div>
          </div>

          <div className="login-progress">
            <div className="progress-dot progress-dot-active">1</div>
            <div className="progress-line" />
            <div className="progress-dot">2</div>
          </div>

          {alert && <div className="alert-box">{alert}</div>}

          <form className="login-form-premium" onSubmit={handleSubmit}>
            <div className="login-step-card">
              <h2>Join ArtConnect</h2>
              <p className="step-description">
                Create your free account to save favorites, follow artists, and join upcoming exhibitions.
              </p>

              <div className="form-group-premium">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  className="premium-input"
                  placeholder="e.g., Alex Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="form-group-premium">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  className="premium-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group-premium">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  className="premium-input"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="form-group-premium">
                <label>I am a...</label>
                <div className="role-selector-premium">
                  {SIGNUP_ROLES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      className={`role-option ${
                        role === r ? "role-option-active" : ""
                      }`}
                      onClick={() => setRole(r)}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* New simple “I’m human” verification box instead of captcha */}
              <div className="signup-verify-box">
                <div className="signup-verify-main">
                  <input
                    id="verifyHuman"
                    type="checkbox"
                    checked={verificationChecked}
                    onChange={(e) => setVerificationChecked(e.target.checked)}
                  />
                  <label htmlFor="verifyHuman">I&apos;m not a robot</label>
                </div>
                <p className="signup-verify-hint">
                  Light-weight check for demo only. Replace with reCAPTCHA when connecting to backend.
                </p>
              </div>

              <div className="signup-agree-row">
                <input
                  id="agree"
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                />
                <label htmlFor="agree">
                  I agree to the Terms of Use and Privacy Policy.
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                Create Account
              </button>
            </div>

            <p className="form-help-text">
              Already have an account?{" "}
              <span className="signup-link-inline">Sign In</span>
            </p>
          </form>

          <div className="login-footer-premium">
            <div className="footer-main">
              Built for galleries, artists, and art lovers worldwide.
            </div>
            <div className="footer-security">
              © 2025 ArtConnect. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
