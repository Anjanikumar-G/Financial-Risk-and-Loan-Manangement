
"use client";

import Link from "next/link";
import {
  UserRound,
  BriefcaseBusiness,
  ShieldCheck,
  Crown,
  ArrowRight,
  Landmark,
  ArrowLeft,
} from "lucide-react";

const roles = [
  {
    name: "Customer",
    description: "Manage your loan applications and financial profile.",
    icon: UserRound,
    color: "lavender",
  },
  {
    name: "Employee",
    description: "Access employee services and financial records.",
    icon: BriefcaseBusiness,
    color: "blue",
  },
  {
    name: "Admin",
    description: "Manage loan operations and system activities.",
    icon: ShieldCheck,
    color: "pink",
  },
  {
    name: "Super Admin",
    description: "Access the master administration portal.",
    icon: Crown,
    color: "peach",
  },
];

export default function SelectionPage() {
  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link href="/" className="auth-brand">
          <Landmark size={30} />
          <span>RAINBOW</span>
        </Link>

        <Link href="/" className="back-home">
          <ArrowLeft size={17} /> Home
        </Link>
      </header>

      <section className="selection-content">
        <div className="auth-eyebrow">RAINBOW SECURE PORTAL</div>

        <h1 className="selection-heading">
          Choose Your <span>Portal</span>
        </h1>

        <p className="auth-description">
          Select your account type to access the appropriate
          financial management portal.
        </p>

        <div className="role-grid">
          {roles.map((role) => {
            const Icon = role.icon;

            //admin connection
            const destination =
              role.name === "Admin"
                ? "/admin"
                : `/login?role=${encodeURIComponent(role.name)}`;
            return (
              <Link
                key={role.name}
                href={`/login?role=${encodeURIComponent(role.name)}`}
                className="role-card"
              >
                <div className={`role-icon ${role.color}`}>
                  <Icon size={34} strokeWidth={1.7} />
                </div>

                <h2>{role.name}</h2>

                <p>{role.description}</p>

                <span className="role-continue">
                  Continue <ArrowRight size={17} />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="selection-register">
          New to Rainbow?

          <Link href="/register">
            Create a Customer Account
          </Link>
        </div>

        <p className="auth-security">
          <ShieldCheck size={16} />
          Secure Financial Risk & Loan Management System
        </p>
      </section>
    </main>
  );
}
