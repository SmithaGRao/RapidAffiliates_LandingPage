import "./LandingPage.css";
import { useState } from "react";

export default function LandingPage({ goToLogin, goToPricing, sendingData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  console.log("Rendering LandingPage", goToLogin);
  console.log("Received data:", sendingData);

  const handleNavClick = (callback) => {
    callback();
    setMenuOpen(false);
  };

  return (
    <div className="landing-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo-icon">📈</div>
          <span className="logo-text">Rapid Affiliates</span>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li onClick={() => handleNavClick(goToLogin)}>Products</li>
          <li onClick={() => handleNavClick(goToLogin)}>Solutions</li>
          <li onClick={() => handleNavClick(goToLogin)}>Integration</li>
          <button className="price" onClick={() => handleNavClick(goToPricing)}>Pricing</button>
          <li onClick={() => handleNavClick(goToLogin)}>Resources</li>
          <div className="nav-divider"></div>
          <button className="menu-btn btn-outline" onClick={() => handleNavClick(goToLogin)}>
            LOGIN
          </button>
          <button className="menu-btn btn-primary" onClick={() => handleNavClick(() => {})}>
            START FREE TRIAL
          </button>
        </ul>
      </nav>

      {menuOpen && <div className="nav-overlay active" onClick={() => setMenuOpen(false)}></div>}

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            <span className="highlight">Rapid Affiliates</span> – Your
            <br />
            budget friendly Path To
            <br />
            <strong>10X Growth</strong>
          </h1>

          <p>
            Manage affiliates, track performance, and scale
            <br />
            growth in just a few clicks.
          </p>

          <button className="btn-white">
            Start Your 14 Days Trial
          </button>
        </div>

        <div className="hero-right">
          <div className="image-circle large">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c" alt="Team" />
          </div>

          <div className="image-card">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71" alt="Growth" />
          </div>

          <div className="image-circle small">
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" alt="Office" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card">
          <h3>100k+</h3>
          <p>Active affiliates</p>
        </div>
        <div className="stat-card">
          <h3>40k+</h3>
          <p>Conversions</p>
        </div>
        <div className="stat-card">
          <h3>30%</h3>
          <p>Conversion rate</p>
        </div>
      </section>

      <div className="floating-menu">☰</div>
    </div>
  );
}

