
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

import {
  Landmark,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  UserRound,
} from "lucide-react";

const validRoles = [
  "Customer",
  "Employee",
  "Admin",
  "Super Admin",
];

function LoginForm() {
  const searchParams = useSearchParams();

  const requestedRole = searchParams.get("role") || "Customer";

  const role = validRoles.includes(requestedRole)
    ? requestedRole
    : "Customer";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    // Frontend demonstration only.
    // Connect your Spring Boot authentication API here later.

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setMessage(
        `Login form validated for ${role}. Backend authentication is not connected yet.`
      );
    }, 500);
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link href="/" className="auth-brand">
          <Landmark size={30} />
          <span>RAINBOW</span>
        </Link>

        <Link href="/selection" className="back-home">
          <ArrowLeft size={17} /> Change Role
        </Link>
      </header>

      <section className="login-wrapper">
        <div className="login-card">
          <div className="login-logo">
            <div className="login-logo-icon">
              <UserRound size={29} />
            </div>
          </div>

          <div className="auth-eyebrow">
            SECURE ACCOUNT ACCESS
          </div>

          <h1 className="login-heading">
            Welcome Back!
          </h1>

          <p className="auth-description">
            Sign in to your Rainbow financial portal.
          </p>

          <div className="selected-role">
            <ShieldCheck size={19} />
            <span>Signing in as</span>
            <strong>{role}</strong>
          </div>

          <form onSubmit={handleLogin}>
            <label className="auth-label" htmlFor="login-email">
              Email Address
            </label>

            <div className="auth-input-wrapper">
              <Mail size={19} />
              <input
                id="login-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setMessage("");
                }}
                autoComplete="username"
                required
              />
            </div>

            <label className="auth-label" htmlFor="login-password">
              Password
            </label>

            <div className="auth-input-wrapper">
              <LockKeyhole size={19} />

              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setMessage("");
                }}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <Link href="/forgot-password" className="auth-link">
                Forgot password?
              </Link>
            </div>

            {message && (
              <div
                className="auth-message"
                role="status"
                aria-live="polite"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Please wait..." : "Login to Account"}
            </button>
          </form>

          {role === "Customer" && (
            <p className="auth-bottom-text">
              Don't have an account?{" "}
              <Link href="/register" className="auth-link">
                Register Now
              </Link>
            </p>
          )}

          <Link href="/selection" className="auth-back-link">
            <ArrowLeft size={16} />
            Back to Role Selection
          </Link>

          <div className="auth-footer">
            <ShieldCheck size={15} />
            Your financial information deserves protection.
          </div>
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="auth-page">
          <div className="auth-loading">Loading login page...</div>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
