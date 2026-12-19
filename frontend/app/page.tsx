"use client";

import Link from "next/link";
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
  CircleHelp,
  ChevronRight,
} from "lucide-react";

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
    question: "What is RAINBOW BANK?",
    answer:
      "RAINBOW is a Financial Risk and Loan Management System designed to organize financial services, loan operations and risk analysis in one digital platform.",
  },
  {
    question: "Who can access the RAINBOW platform?",
    answer:
      "The platform provides separate access portals for Customers, Employees, Admins and Super Admins.",
  },
  {
    question: "How can I access my account?",
    answer:
      "Choose the Login option and enter your account credentials. Your access will depend on the role assigned to your account.",
  },
  {
    question: "Can customers apply for loans?",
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
            className="bank-motion-lines"
            viewBox="0 0 1200 800"
            preserveAspectRatio="none"
          >
            <path d="M-100 500 C200 150 400 750 650 400 S1000 100 1300 350" />
            <path d="M-100 620 C250 250 420 850 700 500 S1000 250 1300 450" />
            <path d="M-100 250 C200 500 500 100 750 350 S1050 650 1300 200" />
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
                href={`/login?role=${encodeURIComponent(role.name)}`}
              >
                {role.name}
              </Link>
            ))}
          </nav>
        </header>

        <div className="bank-hero-content">
          <div className="bank-hero-kicker">
            <span />
            THE FUTURE OF SMART FINANCE
          </div>

          <p className="bank-pre-title">
            POWERING TRUST. TRANSFORMING FINANCE.
          </p>

          <h1 className="bank-main-title rb-hero-drift">
            <span className="bank-title-line logo-word">
              {"RAINBOW".split("").map((letter, index) => (
                <span key={index} style={{ animationDelay: `${0.3 + index * 0.12}s` }}>
                  {letter}
                </span>
              ))}
            </span>

            <span className="bank-title-line bank-title-second logo-word">
              {"BANK".split("").map((letter, index) => (
                <span key={index} style={{ animationDelay: `${1.15 + index * 0.12}s` }}>
                  {letter}
                </span>
              ))}
              <span style={{ animationDelay: "1.65s" }}>.</span>
            </span>
          </h1>

          <div className="bank-title-underline" />

          <p className="bank-hero-description">
            Intelligent Financial Risk &amp; Loan Management.
            <br />
            Designed for a smarter and more secure financial future.
          </p>

          <div className="hero-actions">
            <a href="#about" className="primary-btn">
              Explore More <ArrowRight size={18} />
            </a>
            <a href="#services" className="secondary-btn">
              Our Services <ChevronRight size={17} />
            </a>
          </div>

          <div className="hero-trust">
            <span><ShieldCheck size={17} /> Secure Platform</span>
            <span><BrainCircuit size={17} /> AI Powered</span>
            <span><Landmark size={17} /> Smart Banking</span>
          </div>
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

          <p>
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
          <p>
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
                <p>{feature.description}</p>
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
          <p>
            RAINBOW is a Financial Risk and Loan Management
            System designed to bring financial services,
            loan operations and risk analysis together in
            one organized digital platform.
          </p>
          <p>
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
      <section className="roles-section rb-full-bleed-roles" id="roles">
        <div className="rb-roles-header">
          <span className="section-tag">ONE PLATFORM, MULTIPLE PORTALS</span>
          <h2>Designed for Every User</h2>
          <p>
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
          <p>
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
                <p>{service.description}</p>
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
          <p>
            Find answers to common questions about the RAINBOW platform.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                <CircleHelp size={17} />
                {faq.question}
              </summary>
              <p>{faq.answer}</p>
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
          <p>
            By accessing the RAINBOW platform, users agree to use
            the system responsibly and only for their authorized
            purposes.
          </p>
          <p>
            Users must keep their login credentials confidential
            and must not attempt to access another user&apos;s account
            or information without authorization.
          </p>
          <p>
            Information and features displayed on this project
            platform are intended for demonstration of the
            Financial Risk and Loan Management System.
          </p>
          <p>
            Access to system features may depend on the user&apos;s
            assigned role and the services implemented in the
            application.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div>
          <span className="section-tag">GET STARTED WITH RAINBOW</span>
          <h2>Your Financial Journey Starts Here.</h2>
          <p>
            Explore the Rainbow portal for organized and smarter
            financial risk and loan management.
          </p>
          <p>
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

        <p>Financial Risk &amp; Loan Management System</p>

        <span>© 2026 RAINBOW BANK. All Rights Reserved.</span>
      </footer>
    </main>
  );
}
