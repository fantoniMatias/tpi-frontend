export default function Hero({ setCurrentPage }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">SYSTEMS OPERATIONAL</span>

        <h1 className="hero-title">
          Forge Your World.
          <br />
          <span className="hero-highlight">Lag-Free Hosting.</span>
        </h1>

        <p className="hero-description">
          High-performance servers with 99.9% uptime, DDoS protection
          and instant setup. Deploy your world in seconds.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => setCurrentPage("login")}>Start Free Trial</button>
          <button className="btn-secondary" onClick={() => setCurrentPage("plans")}>View Plans</button>
        </div>
      </div>
    </section>
  );
}

