import React, { useState } from 'react';

export default function Navbar({ setCurrentPage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="navbar-logo">
          <span className="material-symbols-outlined navbar-logo-icon">token</span>
          <h2 className="navbar-brand">
            NexusHost
          </h2>
        </div>

        {/* Desktop menu */}
        <div className="navbar-menu">
          <div className="navbar-links">
            <a className="navbar-link" href="#features">Features</a>
            <a className="navbar-link" href="#" onClick={() => setCurrentPage("plans")}>Pricing</a>
            <a className="navbar-link" href="#">Support</a>
            <a className="navbar-link" href="#" onClick={() => setCurrentPage("login")}>Login</a>
          </div>

          <button className="navbar-button" onClick={() => setCurrentPage("login")}>
            Get Started
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="navbar-mobile-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
