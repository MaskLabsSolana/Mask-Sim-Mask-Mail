import React from "react";
import { Link } from "react-router-dom";
import BuyNumberSection from "../components/BuyNumber/BuyNumberSection";
import "../css/MaskSimPage.css";

const MaskSimPage = () => {
  return (
    <section className="mask-sim-wrapper">
      <div className="mask-sim-topbar">
        <Link to="/" className="back-pill">
          ← Back to the veil
        </Link>
      </div>

      <div className="mask-sim-grid">
        <div className="mask-sim-copy">
          <p className="page-label">Mask SIM Ritual</p>
          <h1>
            Route every verification through a phantom relay and keep your identity
            off the grid.
          </h1>
          <p className="page-subtext">
            Pick a service, pick a nation, and we will emit a burning SIM that expires
            the moment you are verified. Every call, OTP, and whisper is mirrored
            through our mask so no trace touches your devices.
          </p>
          <div className="mask-sim-meta">
            <div className="meta-card">
              <span className="meta-label">Live Countries</span>
              <span className="meta-value">70+</span>
            </div>
            <div className="meta-card">
              <span className="meta-label">Services Cloaked</span>
              <span className="meta-value">120+</span>
            </div>
            <div className="meta-card">
              <span className="meta-label">Daily Masked Sims</span>
              <span className="meta-value">2 per soul</span>
            </div>
          </div>
        </div>
      </div>

      <BuyNumberSection />
    </section>
  );
};

export default MaskSimPage;
