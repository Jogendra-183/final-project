import React, { useState } from "react";
import "../styles/Login.css";

const ROLES = ["Customer", "Admin", "Partner"];

const LoginPage = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("Customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaCode] = useState("7G4K2");
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [alert, setAlert] = useState("");

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1) {
      if (!email || !password) {
        setAlert("Please enter email and password.");
        return;
      }
      setAlert("");
      setStep(2);
    } else if (step === 2) {
      if (otp.length < 4) {
        setAlert("Please enter the full OTP.");
        return;
      }
      setAlert("");
      setStep(3);
    } else if (step === 3) {
      if (captchaInput !== captchaCode) {
        setAttemptsLeft((prev) => prev - 1);
        setAlert("Incorrect CAPTCHA. Please try again.");
        return;
      }
      setAlert("Login successful!");
    }
  };

  const handleBack = () => {
    setAlert("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleResendOtp = () => {
    setAlert("A new OTP has been sent.");
  };

  const renderStepContent = () => {
    if (step === 1) {
      return (
        <div className="login-step-card">
          <h2>Secure Sign In</h2>
          <p className="step-description">
            Enter your credentials to access your premium dashboard.
          </p>

          <div className="form-group-premium">
            <label htmlFor="email">Email address</label>
            <div className="input-wrapper">
              <input
                id="email"
                type="email"
                className="premium-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <span className="input-icon material-symbols-rounded">
                mail
              </span>
            </div>
          </div>

          <div className="form-group-premium">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <input
                id="password"
                type="password"
                className="premium-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="toggle-pwd-btn material-symbols-rounded"
              >
                visibility
              </button>
            </div>
          </div>

          <div className="form-group-premium">
            <label>User role</label>
            <div className="role-selector-premium">
              {ROLES.map((r) => (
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

          <ul className="password-tips">
            <h4>Password safety tips</h4>
            <li>Use at least 8 characters with numbers and symbols.</li>
            <li>Avoid reusing passwords from other sites.</li>
            <li>Never share your password with anyone.</li>
          </ul>
        </div>
      );
    }

    if (step === 2) {
      return (
        <div className="login-step-card">
          <h2>Verify OTP</h2>
          <p className="step-description">
            Enter the one-time password sent to your registered email.
          </p>

          <div className="form-group-premium">
            <label htmlFor="otp">OTP code</label>
            <input
              id="otp"
              type="text"
              maxLength={6}
              className="premium-input otp-input-premium"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>

          <div className="otp-timer-box">
            <span className="timer-label">OTP expires in</span>
            <div className="timer-display-premium">01:23</div>
          </div>

          <div className="attempts-display">
            <div className="attempts-label">OTP attempts remaining</div>
            <div className="attempt-dots-row">
              {[1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`attempt-dot ${
                    attemptsLeft >= i ? "attempt-dot-active" : ""
                  }`}
                />
              ))}
            </div>
            <p className="attempts-text">
              You have {attemptsLeft} attempt(s) left before lockout.
            </p>
          </div>

          <button
            type="button"
            className="btn-resend"
            onClick={handleResendOtp}
          >
            Resend OTP
          </button>
        </div>
      );
    }

    return (
      <div className="login-step-card">
        <h2>Security Check</h2>
        <p className="step-description">
          Complete the CAPTCHA to verify that you are not a robot.
        </p>

        <div className="captcha-container">
          <div className="captcha-display">
            <span className="captcha-code">{captchaCode}</span>
            <button type="button" className="captcha-refresh material-symbols-rounded">
              refresh
            </button>
          </div>

          <div className="form-group-premium">
            <label htmlFor="captcha">Enter the code above</label>
            <input
              id="captcha"
              type="text"
              className="premium-input captcha-input"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
            />
          </div>

          <p className="captcha-hint">
            Letters are not case-sensitive. Avoid spaces.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="premium-login-wrapper">
      <div className="login-left-premium">
        <div className="login-left-content">
          <div className="login-logo-section">
            <div className="logo-icon material-symbols-rounded">shield_person</div>
            <h1>Premium Access</h1>
            <p className="tagline">
              Enterprise-grade security with a smooth, modern login experience.
            </p>
          </div>

          <div className="login-features">
            <div className="feature-item">
              <div className="feature-icon material-symbols-rounded">
                lock
              </div>
              <div className="feature-text">
                <h4>Secure by design</h4>
                <p>Multi-step verification and encrypted sessions.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon material-symbols-rounded">
                speed
              </div>
              <div className="feature-text">
                <h4>Fast onboarding</h4>
                <p>Optimized for mobile and tablet devices.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon material-symbols-rounded">
                verified_user
              </div>
              <div className="feature-text">
                <h4>Role-based access</h4>
                <p>Fine-grained permissions for every user type.</p>
              </div>
            </div>
          </div>

          <div className="login-testimonial">
            <p>
              “This login experience feels modern, clear, and secure for every
              user.”
            </p>
            <span>Product Team</span>
          </div>
        </div>
      </div>

      <div className="login-right-premium">
        <div className="login-form-container">
          <div className="step-indicator">
            {[1, 2, 3].map((s) => (
              <div key={s} className="step-indicator-item">
                <div
                  className={`step-number ${
                    step === s ? "step-number-active" : ""
                  } ${step > s ? "step-number-complete" : ""}`}
                >
                  {s}
                </div>
                <span className="step-label">
                  {s === 1 ? "Credentials" : s === 2 ? "OTP" : "Security"}
                </span>
              </div>
            ))}
          </div>

          <div className="login-progress">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div
                  className={`progress-dot ${
                    step === s ? "progress-dot-active" : ""
                  } ${step > s ? "progress-dot-complete" : ""}`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`progress-line ${
                      step > s ? "progress-line-complete" : ""
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {alert && <div className="alert-box">{alert}</div>}

          <form onSubmit={handleNext} className="login-form-premium">
            {renderStepContent()}

            <div className="form-actions">
              {step > 1 && (
                <button
                  type="button"
                  className="btn-back"
                  onClick={handleBack}
                >
                  Back
                </button>
              )}
              <button type="submit" className="btn-submit">
                {step === 3 ? "Complete login" : "Continue"}
              </button>
            </div>

            <p className="form-help-text">
              Having trouble signing in? Contact your administrator or support
              team.
            </p>
          </form>

          <div className="login-footer-premium">
            <div className="footer-main">
              Protected by advanced fraud detection and device fingerprinting.
            </div>
            <div className="footer-links">
              <button type="button" className="link">
                Privacy
              </button>
              <button type="button" className="link">
                Terms
              </button>
              <button type="button" className="link">
                Help
              </button>
            </div>
            <div className="footer-security">
              256-bit TLS encryption • ISO 27001 compliant
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
