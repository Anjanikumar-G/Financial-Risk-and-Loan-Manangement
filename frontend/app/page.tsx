import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  BrainCircuit,
  Landmark,
  ChartNoAxesCombined,
  FileCheck,
  Wallet,
  Users,
  Menu,
  Sparkles,
  ChevronRight,
} from "lucide-react";
const features = [
  {
    icon: ShieldCheck,
    title: "Secure Financial Management",
    description:
      "A reliable platform for managing financial information and protecting sensitive customer data.",
    color: "lavender",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Risk Analysis",
    description:
      "Use intelligent analysis to identify financial risks and support informed loan decisions.",
    color: "pink",
  },
  {
    icon: FileCheck,
    title: "Smart Loan Processing",
    description:
      "Organise loan applications, verification and documentation in one place.",
    color: "peach",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Financial Insights",
    description:
      "Understand financial information through structured reports and risk insights.",
    color: "blue",
  },
];

export default function Home() {
  return (
    <main className="rainbow-page" id="home">
            {/* RAINBOW INTRO SCREEN — first screen from the reference */}
      <section className="rainbow-intro" id="intro">
        <nav className="intro-role-nav" aria-label="User roles">
          <a href="#roles">Customer</a>
          <a href="#roles">Employee</a>
          <a href="#roles">Admin</a>
          <a href="#roles">Super Admin</a>
        </nav>

        <div className="intro-brand">
          <h1>RAINBOW</h1>
          <p>FINANCIAL RISK &amp; LOAN MANAGEMENT SYSTEM</p>
        </div>

        <a className="intro-scroll-hint" href="#welcome">
          SCROLL DOWN TO EXPLORE
          <span>↓</span>
        </a>
      </section>
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">R</span>
          <span className="brand-name">RAINBOW</span>
        </a>

        <nav className="nav-links">
          <a href="#welcome">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>


<div className="nav-actions">
  <Link href="/selection" className="login-btn">
    Login
  </Link>

  <Link href="/register" className="register-btn">
    Register <ArrowRight size={15} />
  </Link>
</div>


        <a href="#roles" className="mobile-menu" aria-label="Go to login">
          <Menu />
        </a>
      </header>

      <section className="hero-section" id="welcome">
        <div className="hero-decoration decoration-one" />
        <div className="hero-decoration decoration-two" />

        <div className="hero-content">
          <div className="welcome-label">
            <Sparkles size={15} />
            SMART FINANCIAL MANAGEMENT
          </div>

          <h1>
            Welcome to
            <span className="rainbow-title"> Rainbow</span>
          </h1>

          <h2>
            Smarter Financial Risk &amp; Loan Management
          </h2>

          <p>
            Experience a smarter way to manage loan applications,
            analyse financial risks and make informed financial
            decisions with intelligent technology.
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

        <div className="hero-art">
          <div className="art-circle">
            <div className="art-inner">
              <Landmark size={100} strokeWidth={1.15} />
              <span>RAINBOW</span>
              <small>FINANCIAL INTELLIGENCE</small>
            </div>
          </div>

          <div className="floating-info info-top">
            <span className="float-icon"><ShieldCheck /></span>
            <div>
              <strong>Secure &amp; Reliable</strong>
              <small>Financial Protection</small>
            </div>
          </div>

          <div className="floating-info info-bottom">
            <span className="float-icon pink-icon"><BrainCircuit /></span>
            <div>
              <strong>AI Risk Analysis</strong>
              <small>Intelligent Insights</small>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="services">
        <div className="section-intro">
          <span className="section-tag">WHAT WE OFFER</span>
          <h2>Everything You Need in One Place</h2>
          <p>
            Simplifying financial management with intelligent
            and secure solutions.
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
                <a href="#about" className="feature-link">
                  Learn More <ArrowRight size={15} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-visual">
          <div className="about-orbit">
            <div className="about-center">
              <Landmark size={65} />
              <strong>RAINBOW</strong>
            </div>
            <span className="orbit-icon orbit-one"><Wallet /></span>
            <span className="orbit-icon orbit-two"><Users /></span>
            <span className="orbit-icon orbit-three"><BrainCircuit /></span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT RAINBOW</span>
          <h2>
            Making Financial Decisions
            <span> Smarter and Easier</span>
          </h2>
          <p>
            Rainbow is an AI-powered Financial Risk and Loan
            Management System designed to simplify the loan
            assessment process.
          </p>
          <p>
            The platform brings customer information, financial
            verification, risk assessment and intelligent insights
            together to support better financial decisions.
          </p>

          <a href="#contact" className="primary-btn">
            Discover Rainbow <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="roles-section" id="roles">
        <span className="section-tag">RAINBOW PORTAL</span>
        <h2>Welcome to Your Financial Portal</h2>
        <p>
          Access the Rainbow platform through the appropriate
          user portal.
        </p>

<div className="roles-placeholder">
  <div className="placeholder-icon">
    <Users size={32} />
  </div>

  <div>
    <strong>Access Your Rainbow Portal</strong>
    <span>
      Select your account type to continue securely.
    </span>
  </div>

  <Link href="/selection" className="register-btn">
    Select Role <ArrowRight size={16} />
  </Link>
</div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <span className="section-tag">GET IN TOUCH</span>
          <h2>Let's Make Finance Smarter Together</h2>
          <p>
            Discover a smarter approach to financial risk
            and loan management with Rainbow.
          </p>
        </div>

        <a href="#home" className="contact-btn">
          Back to Top <ArrowRight size={17} />
        </a>
      </section>

      <footer className="footer">
        <a href="#home" className="footer-brand">
          <span className="brand-mark">R</span>
          RAINBOW
        </a>
        <p>AI-Powered Financial Risk and Loan Management System</p>
        <span>© 2026 Rainbow. All rights reserved.</span>
      </footer>
    </main>
  );
}