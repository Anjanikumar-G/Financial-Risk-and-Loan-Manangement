"use client";

import Link from "next/link";
import { Dancing_Script } from "next/font/google";
import {
  Landmark,
  ShieldCheck,
  BrainCircuit,
  Wallet,
  ChartNoAxesCombined,
  ArrowRight,
  LockKeyhole,
  Users,
  Sparkles,
  UserRound,
  BriefcaseBusiness,
  Crown,
  ChevronDown,
} from "lucide-react";
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["700"],
});
const features = [
  {
    title: "Secure Financial Management",
    description:
      "Manage financial information through a secure and organized banking platform.",
    icon: ShieldCheck,
    color: "lavender",
  },
  {
    title: "AI-Powered Risk Analysis",
    description:
      "Analyze financial risk with intelligent insights and data-driven assessment.",
    icon: BrainCircuit,
    color: "pink",
  },
  {
    title: "Smart Loan Processing",
    description:
      "Simplify loan applications and support efficient loan management.",
    icon: Wallet,
    color: "peach",
  },
  {
    title: "Financial Insights",
    description:
      "Understand financial performance with clear reports and useful insights.",
    icon: ChartNoAxesCombined,
    color: "blue",
  },
];

const roles = [
  {
    name: "Customer",
    description: "Explore loan services and manage your financial applications.",
    icon: UserRound,
  },
  {
    name: "Employee",
    description: "Access customer services and loan processing activities.",
    icon: BriefcaseBusiness,
  },
  {
    name: "Admin",
    description: "Manage operations, users and financial activities.",
    icon: ShieldCheck,
  },
  {
    name: "Super Admin",
    description: "Oversee platform administration and system management.",
    icon: Crown,
  },
];

const loanServices = [
  {
    title: "Loan Application Management",
    description:
      "Manage borrower applications, personal and financial details, requested loan amounts and application status through an organized digital workflow.",
    icon: Wallet,
  },
  {
    title: "Financial Risk & Credit Assessment",
    description:
      "Evaluate borrower financial information, income, repayment capacity and credit-risk indicators to support informed loan decisions.",
    icon: BrainCircuit,
  },
  {
    title: "Loan Approval & Processing",
    description:
      "Support loan review with application verification, risk-based assessment, approval tracking and decision management.",
    icon: ShieldCheck,
  },
  {
    title: "Repayment & Monitoring",
    description:
      "Track repayment schedules, instalment status, outstanding balances and overdue payments.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Financial Reports & Analytics",
    description:
      "Present loan portfolios, application statistics, repayment trends and risk information through useful financial reports.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Role-Based Banking Access",
    description:
      "Provide separate portals for Customers, Employees, Admins and Super Admins according to their responsibilities.",
    icon: Users,
  },
];

const faqs = [
  {
    question: "What is RAINBOW BANK",
    answer:
      "RAINBOW is a Financial Risk and Loan Management System designed to organize financial services, loan operations and risk analysis in one digital platform.",
  },
  {
    question: "Who can access the RAINBOW platform",
    answer:
      "The platform provides separate access portals for Customers, Employees, Admins and Super Admins.",
  },
  {
    question: "How can I access my account",
    answer:
      "Choose the Login option and enter your account credentials. Your access will depend on the role assigned to your account.",
  },
  {
    question: "Can customers apply for loans",
    answer:
      "The platform is designed to support customer loan application and management workflows. Available features depend on the connected application services.",
  },
];

export default function Home() {
  return (
    <main className="rainbow-page" id="home">
      {/* 1. OPENING SLIDE (Moving RAINBOW BANK title) */}
      <section className="rainbow-intro" id="intro">
        <div className="bank-motion-background" aria-hidden="true">
          <div className="bank-glow bank-glow-one" />
          <div className="bank-glow bank-glow-two" />

          <span className="bank-particle particle-1" />
          <span className="bank-particle particle-2" />
          <span className="bank-particle particle-3" />
          <span className="bank-particle particle-4" />
          <span className="bank-particle particle-5" />

          <svg
  className="rainbow-arches"
  viewBox="0 0 1200 650"
  preserveAspectRatio="xMidYMid meet"
  aria-hidden="true"
>
  <path fill="none" d="M250 620 A350 350 0 0 1 950 620" stroke="#E77AB5" />
  <path fill="none" d="M210 620 A390 390 0 0 1 990 620" stroke="#FFAC78" />
  <path fill="none" d="M170 620 A430 430 0 0 1 1030 620" stroke="#B58AE8" />
  <path fill="none" d="M130 620 A470 470 0 0 1 1070 620" stroke="#86B8ED" />
  <path fill="none" d="M90 620 A510 510 0 0 1 1110 620" stroke="#83CDAF" />
</svg>
        </div>

        <header className="bank-intro-header">
          <Link href="/#welcome" className="bank-wordmark">
            <Landmark size={24} />
            <span>RAINBOW BANK</span>
          </Link>

          <nav className="bank-intro-nav" aria-label="Banking portals">
            {roles.map((role) => (
              <Link
                key={role.name}
                href={
  role.name === "Customer"
    ? "/customer/dashboard"
    : `/login?role=${encodeURIComponent(role.name)}`
}
              >
                {role.name}
              </Link>
            ))}
          </nav>
        </header>

        <div className="bank-hero-content">
          <div className="bank-hero-kicker">
            <span />
          
          </div>

          <p className="bank-pre-title">
          </p>

          <h1 className={`${dancingScript.className} bank-main-title rb-hero-drift`} style={{ fontFamily: "'inherit", fontStyle: "italic", fontWeight: 800, letterSpacing: "0.035em" }}>
            <span className={`${dancingScript.className} bank-title-line logo-word`} style={{ fontFamily: "inherit", fontStyle: "italic", fontWeight: 800, letterSpacing: "0.035em" }}>
              {"Rainbow".split("").map((letter, index) => (
                <span key={index} style={{ animationDelay: `${0.3 + index * 0.12}s` }}>
                  {letter}
                </span>
              ))}
            </span>

            <span className={`${dancingScript.className} bank-title-line bank-title-second logo-word`} style={{ fontFamily: "inherit", fontStyle: "italic", fontWeight: 800, letterSpacing: "0.035em" }}>
              {"Bank".split("").map((letter, index) => (
                <span key={index} style={{ animationDelay: `${1.15 + index * 0.12}s` }}>
                  {letter}
                </span>
              ))}
            </span>
          </h1>

          <div className="bank-title-underline" />

          <p className="bank-hero-description">
            Intelligent Financial Risk &amp; Loan Management.
            <br />
            Designed for a smarter and more secure financial future.
          </p>
        </div>

        <div className="bank-bottom-info">
          <span>SMART FINANCE. TRUSTED FUTURE.</span>
          <span>01 — RAINBOW BANK</span>
        </div>

        <a
          href="#welcome"
          className="bank-scroll-indicator"
          aria-label="Scroll to homepage"
        >
          <span />
        </a>
      </section>

      {/* 2. STICKY NAVBAR FROM SECOND SLIDE ONWARD */}
      <header className="navbar rb-sticky-from-second">
        <Link href="/#welcome" className="brand">
          <span className="brand-mark">
            <Landmark size={25} />
          </span>
          <span className="brand-name">RAINBOW BANK</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#welcome">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#terms">T&amp;C</a>
          <a href="#faqs">FAQs</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <Link href="/login" className="login-btn">
            Login
          </Link>
          <Link href="/register" className="register-btn">
            Register
          </Link>
        </div>
      </header>

      {/* SECOND SLIDE: WELCOME */}
      <section className="hero-section" id="welcome">
        <div className="hero-content">
          <div className="welcome-label">
            <Sparkles size={15} />
            WELCOME TO RAINBOW
          </div>

          <h1>
            Banking Made
            <span className="rainbow-title">Smarter &amp; Safer.</span>
          </h1>

          <h2>
            Smart Financial Risk &amp; Loan Management System
          </h2>

          <p style={{ fontWeight: 500 }}>
            Experience a modern financial management platform
            designed to simplify loan processing, improve risk
            assessment and provide organized financial services.
          </p>

          <div className="hero-actions">
            <a href="#loan-services" className="primary-btn">
              Get Started <ArrowRight size={18} />
            </a>

            <a href="#about" className="secondary-btn">
              Explore Our Project
            </a>
          </div>

          <div className="hero-trust">
            <span><ShieldCheck size={17} /> Secure Platform</span>
            <span><LockKeyhole size={17} /> Protected Access</span>
            <span><Users size={17} /> Multi-Role Portal</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-circle">
            <div className="art-inner">
              <Landmark size={76} strokeWidth={1.3} />
              <strong>RAINBOW</strong>
              <small>SMART FINANCE</small>
            </div>
          </div>

          <div className="floating-info info-top">
            <div className="float-icon">
              <ShieldCheck size={23} />
            </div>
            <div>
              <strong>Secure Banking</strong>
              <small>Trusted financial access</small>
            </div>
          </div>

          <div className="floating-info info-bottom">
            <div className="float-icon">
              <ChartNoAxesCombined size={23} />
            </div>
            <div>
              <strong>Smart Analytics</strong>
              <small>Better financial insights</small>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="features-section" id="services">
        <div className="section-intro">
          <span className="section-tag">WHAT WE PROVIDE</span>
          <h2>Financial Services Made Simple</h2>
          <p style={{ fontWeight: 500 }}>
            Everything you need for smarter financial risk and
            loan management in one platform.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.title}>
                <div className={`feature-icon ${feature.color}`}>
                  <Icon size={29} />
                </div>
                <h3>{feature.title}</h3>
                <p style={{ fontWeight: 500 }}>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-visual">
          <div className="about-orbit">
            <div className="about-center">
              <Landmark size={48} />
              <strong>RAINBOW</strong>
            </div>
            <div className="orbit-icon orbit-one">
              <ShieldCheck size={24} />
            </div>
            <div className="orbit-icon orbit-two">
              <Wallet size={24} />
            </div>
            <div className="orbit-icon orbit-three">
              <BrainCircuit size={24} />
            </div>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT RAINBOW</span>
          <h2>
            Building a <span>Smarter Financial Future</span>
          </h2>
          <p style={{ fontWeight: 500 }}>
            RAINBOW is a Financial Risk and Loan Management
            System designed to bring financial services,
            loan operations and risk analysis together in
            one organized digital platform.
          </p>
          <p style={{ fontWeight: 500 }}>
            Our platform provides dedicated access for
            Customers, Employees, Admins and Super Admins,
            helping each user access the appropriate portal.
          </p>
          <Link href="/login" className="primary-btn">
            Explore Our Portal <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* 3. FOUR ROLE STORY CARDS (100% window width, attached to each other) */}
      <section className="roles-section rb-full-bleed-roles" id="roles" style={{ display: "none" }}>
        <div className="rb-roles-header">
          <span className="section-tag">ONE PLATFORM, MULTIPLE PORTALS</span>
          <h2>Designed for Every User</h2>
          <p style={{ fontWeight: 500 }}>
            Select your account type and access your dedicated
            Rainbow financial portal.
          </p>
        </div>

        <div className="rb-attached-role-row">
          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <Link
                href={`/login?role=${encodeURIComponent(role.name)}`}
                className="home-role-card rb-attached-role-card"
                key={role.name}
              >
                <span className="home-role-icon">
                  <Icon size={25} />
                </span>
                <strong>{role.name}</strong>
                <small>{role.description}</small>
                <span className="home-role-continue">
                  Continue <ArrowRight size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* LOAN SERVICES */}
      <section className="extra-content-section" id="loan-services">
        <div className="section-intro">
          <span className="section-tag">OUR LOAN SERVICES</span>
          <h2>Smarter Loan Management</h2>
          <p style={{ fontWeight: 500 }}>
            Explore the tools and workflows designed to support
            loan applications, assessment and management.
          </p>
        </div>

        <div className="loan-service-grid">
          {loanServices.map((service) => {
            const Icon = service.icon;

            return (
              <article key={service.title}>
                <Icon size={32} />
                <h3>{service.title}</h3>
                <p style={{ fontWeight: 500 }}>{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* FAQs */}
      <section className="extra-content-section faq-section" id="faqs">
        <div className="section-intro">
          <span className="section-tag">HELP &amp; SUPPORT</span>
          <h2>Frequently Asked Questions</h2>
          <p style={{ fontWeight: 500 }}>
            Find answers to common questions about the RAINBOW platform.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <span>{faq.question}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p style={{ fontWeight: 500 }}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* TERMS AND CONDITIONS */}
      <section className="extra-content-section terms-section" id="terms">
        <div className="section-intro">
          <span className="section-tag">PLEASE READ</span>
          <h2>Terms &amp; Conditions</h2>
        </div>

        <div className="terms-copy">
          <ul style={{ fontWeight: 500, lineHeight: 1.8 }}>
            <li>Users must access the platform only for authorized purposes.</li>
            <li>Users must keep their login credentials confidential and must not share them with others.</li>
            <li>Users must not access another person&apos;s account or financial information without permission.</li>
            <li>Users must provide accurate information when using loan and financial services.</li>
            <li>Users must use the platform responsibly and must not misuse or disrupt its services.</li>
            <li>Each user may access only the features permitted by their assigned role.</li>
            <li>Platform information and features are provided for the Financial Risk and Loan Management System project.</li>
            <li>Features and services are subject to the functionality implemented in the application.</li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div>
          <span className="section-tag">GET STARTED WITH RAINBOW</span>
          <h2>Your Financial Journey Starts Here.</h2>
          <p style={{ fontWeight: 500 }}>
            Explore the Rainbow portal for organized and smarter
            financial risk and loan management.
          </p>
          <p style={{ fontWeight: 500 }}>
            <ShieldCheck size={16} /> Secure financial management platform
          </p>
        </div>

        <Link href="/login" className="contact-btn">
          Access Your Portal <ArrowRight size={17} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <Link href="/#welcome" className="footer-brand">
          <Landmark size={25} />
          RAINBOW BANK
        </Link>

        <p style={{ fontWeight: 500 }}>Financial Risk &amp; Loan Management System</p>

        <span>© 2026 RAINBOW BANK. All Rights Reserved.</span>
      </footer>
    </main>
  );
}
