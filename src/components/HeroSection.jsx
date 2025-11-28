import React from "react";
import "../css/HeroSection.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const heroMarks = [
  "Disposable SIMs in 20 seconds",
  "Masked inboxes with live mirroring",
  "Encrypted relays across six continents",
];

const heroStats = [
  { label: "Ghosted Signups", value: "48K+" },
  { label: "Relay Uptime", value: "99.97%" },
  { label: "Detection Events", value: "0 leaked" },
];

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-centered">
      <div className="noise-overlay" />
      <div className="hero-navbar">
        <div className="navbar-left">
          <img src={logo} alt="Mask Labs" className="navbar-logo" />
          <span className="navbar-mark">mask labs</span>
        </div>
        <div className="navbar-right">
          <button
            className="nav-link"
            onClick={() =>
              (window.location.href = "https://store.masklabs.space")
            }
          >
            Mask Tunnel
          </button>
        </div>
      </div>

      <div className="hero-body">
        <div className="hero-copy">
          <p className="signal-tag"></p>
          <h1>Mask Labs builds a private identity layer for the internet.</h1>
          <p className="hero-description">
            Generate disposable phone numbers and masked email addresses with a
            single tap. Every artifact routes through our encrypted relay
            network so verifications from Telegram, WhatsApp, X, Instagram,
            banking apps and more flow into your dashboard without betraying
            your real-world identity..
          </p>

          <div className="hero-marks">
            {heroMarks.map((mark) => (
              <div key={mark} className="hero-mark">
                <span>[ ]</span>
                <p>{mark}</p>
              </div>
            ))}
          </div>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/mask-sim")}
            >
              Try Mask SIM
            </button>
            <button
              className="secondary-btn"
              onClick={() => navigate("/emails")}
            >
              Try Mask Mail
            </button>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-panel-grid">
            {heroStats.map((stat) => (
              <div key={stat.label} className="hero-panel-card">
                <span className="panel-value">{stat.value}</span>
                <span className="panel-label">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="hero-panel-footer">
            <p>Trace-blocked relay</p>
            <div className="panel-wave">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
