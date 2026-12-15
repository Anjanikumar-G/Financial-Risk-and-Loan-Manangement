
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
  CreditCard,
  MapPin,
} from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pan, setPan] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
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

    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
      setMessage("Please enter a valid 10-character PAN number.");
      return;
    }

    if (!state.trim()) {
      setMessage("Please enter your state.");
      return;
    }

    if (!city.trim()) {
      setMessage("Please enter your city.");
      return;
    }

    if (!/^[1-9][0-9]{5}$/.test(pincode)) {
      setMessage("Please enter a valid 6-digit pincode.");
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

            {/* PAN Card Number */}
            <label className="auth-label" htmlFor="pan">
              PAN Card Number
            </label>

            <div className="auth-input-wrapper">
              <CreditCard size={19} />
              <input
                id="pan"
                type="text"
                placeholder="Enter your 10-character PAN number"
                value={pan}
                onChange={(e) =>
                  setPan(e.target.value.toUpperCase().slice(0, 10))
                }
                maxLength={10}
                autoComplete="off"
                style={{ textTransform: "uppercase" }}
                required
              />
            </div>

            {/* State */}
            <label className="auth-label" htmlFor="state">
              State
            </label>

            <div className="auth-input-wrapper">
              <MapPin size={19} />
              <input
                id="state"
                type="text"
                placeholder="Enter your state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                autoComplete="address-level1"
                required
              />
            </div>

            {/* City */}
            <label className="auth-label" htmlFor="city">
              City
            </label>

            <div className="auth-input-wrapper">
              <MapPin size={19} />
              <input
                id="city"
                type="text"
                placeholder="Enter your city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                autoComplete="address-level2"
                required
              />
            </div>

            {/* Pincode */}
            <label className="auth-label" htmlFor="pincode">
              Pincode
            </label>

            <div className="auth-input-wrapper">
              <MapPin size={19} />
              <input
                id="pincode"
                type="text"
                placeholder="Enter your 6-digit pincode"
                value={pincode}
                onChange={(e) =>
                  setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                maxLength={6}
                inputMode="numeric"
                autoComplete="postal-code"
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
