
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Landmark,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (!/^\+?[0-9\s-]{10,15}$/.test(phone)) {
      setMessage("Please enter a valid phone number.");
      return;
    }

    if (!acceptedTerms) {
      setMessage("Please accept the terms and conditions.");
      return;
    }

    // Frontend demonstration only.
    // Connect the customer registration API here later.

    setSuccess(true);
    setMessage(
      "Your registration form is valid! Backend account creation is not connected yet."
    );
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link href="/" className="auth-brand">
          <Landmark size={30} />
          <span>RAINBOW</span>
        </Link>

        <Link href="/selection" className="back-home">
          <ArrowLeft size={17} /> Back
        </Link>
      </header>

      <section className="register-wrapper">
        <div className="register-card">

          <div className="register-heading-area">
            <div className="login-logo-icon">
              <UserRound size={29} />
            </div>

            <div className="auth-eyebrow">
              JOIN RAINBOW
            </div>

            <h1 className="login-heading">
              Create Your Account
            </h1>

            <p className="auth-description">
              Register as a customer to access our financial services.
            </p>
          </div>

          <div className="selected-role">
            <ShieldCheck size={19} />
            <span>Account Type</span>
            <strong>Customer</strong>
          </div>

          <form onSubmit={handleRegister}>
            <label className="auth-label" htmlFor="full-name">
              Full Name
            </label>

            <div className="auth-input-wrapper">
              <UserRound size={19} />
              <input
                id="full-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>

            <label className="auth-label" htmlFor="register-email">
              Email Address
            </label>

            <div className="auth-input-wrapper">
              <Mail size={19} />
              <input
                id="register-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label className="auth-label" htmlFor="phone">
              Phone Number
            </label>

            <div className="auth-input-wrapper">
              <Phone size={19} />
              <input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                required
              />
            </div>

            <label className="auth-label" htmlFor="register-password">
              Create Password
            </label>

            <div className="auth-input-wrapper">
              <LockKeyhole size={19} />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <label className="auth-label" htmlFor="confirm-password">
              Confirm Password
            </label>

            <div className="auth-input-wrapper">
              <LockKeyhole size={19} />
              <input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <label className="terms-option">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />
              <span>
                I agree to the terms and conditions.
              </span>
            </label>

            {message && (
              <div
                className={`auth-message ${success ? "success-message" : ""}`}
                role="status"
                aria-live="polite"
              >
                {success && <CheckCircle2 size={17} />}
                {message}
              </div>
            )}

            <button type="submit" className="auth-submit">
              Create Customer Account
            </button>
          </form>

          <p className="auth-bottom-text">
            Already have an account?{" "}
            <Link href="/login?role=Customer" className="auth-link">
              Login Here
            </Link>
          </p>

          <Link href="/selection" className="auth-back-link">
            <ArrowLeft size={16} />
            Back to Role Selection
          </Link>

          <div className="auth-footer">
            <ShieldCheck size={15} />
            Your information is handled securely.
          </div>
        </div>
      </section>
    </main>
  );
}
