import React from "react";
import "./UtilitiesSection.css";

// Inline SVG Icons
const IconShield = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 3l7 3v5c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-3z"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="rgba(255,255,255,0.06)"
    />
    <path
      d="M9 12l2 2 4-4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const IconPhone = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M6 2h8a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="10" cy="19" r="1" fill="currentColor" />
  </svg>
);
const IconMail = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M4 7l8 6 8-6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);
const IconVault = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="4"
      y="4"
      width="16"
      height="16"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M18 12h2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);
const IconProxy = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 5a7 7 0 017 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M12 19a7 7 0 01-7-7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);
const IconGlasses = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M3 13h3a3 3 0 016 0h0a3 3 0 016 0h3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="8" cy="14" r="3" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="16" cy="14" r="3" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
const IconWaves = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M3 9c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);
const IconBridge = (props) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M3 14h18"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M6 14V9a6 6 0 0112 0v5" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M3 18h18"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const UTILITIES = [
  {
    number: 1,
    heading: "ShadowGuard",
    description: `Protect Your Wallet.
A browser extension that scans every site for wallet drainer traps, malicious signatures, and fake dApps — before they touch your assets.`,
    icon: <IconShield />,
  },
  {
    number: 2,
    heading: "ShadowNumber",
    description: `Burner Phone Numbers.
Get disposable numbers for signups, verifications, and apps. No SIMs. No ID. No tracking.`,
    icon: <IconPhone />,
  },
  {
    number: 3,
    heading: "ShadowMail",
    description: `Private, Disposable Email.
Create temporary inboxes to receive OTPs, newsletters, or confirmations — without giving away your real identity.`,
    icon: <IconMail />,
  },
  {
    number: 4,
    heading: "ShadowVault",
    description: `Encrypted Storage for Everything.
Upload passwords, files, notes, or secrets with full end-to-end encryption and wallet-based access.`,
    icon: <IconVault />,
  },
  {
    number: 5,
    heading: "ShadowProxy",
    description: `Your Private Gateway.
A proxy tool that lets you route any app or site through anonymous, rotating IPs — ideal for Telegram, dApps, or stealth browsing.`,
    icon: <IconProxy />,
  },
  {
    number: 6,
    heading: "ShadowOS",
    description: `Live in Stealth Mode.
A privacy-first web OS with built-in tools, tracking protection, encrypted browsing, and on-chain identity shielding.`,
    icon: <IconGlasses />,
  },
  {
    number: 7,
    heading: "ShadowPool",
    description: `Trade in the Dark.
A privacy-first liquidity pool for ETH and tokens—deposit, swap, and withdraw with zero tracing, full anonymity, and transparent on-chain balance tracking.`,
    icon: <IconWaves />,
  },
  {
    number: 8,
    heading: "ShadowBridge",
    description: `Cross Chains, Leave No Trace.
A stealth bridge that moves assets across blockchains with encrypted routing, peer-to-peer relayers, and built-in privacy shielding.`,
    icon: <IconBridge />,
  },
];

const UtilitiesSection = ({ onBuyClick }) => {
  const handleTry = (heading) => {
    if (heading === "ShadowNumber") {
      if (onBuyClick) {
        onBuyClick();
      } else {
        const el = document.getElementById("buy-number-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    } else if (heading === "ShadowMail") {
      window.location.href = "/emails";
    } else if (heading === "ShadowVault") {
      window.open("https://app.0xshadow.online", "_blank");
    } else if (heading === "ShadowProxy") {
      window.open("https://t.me/ZeroXShadowBot", "_blank");
    } else if (heading === "ShadowGuard") {
      window.open("https://github.com/0xShadowETH/ShadowGuard.git", "_blank");
    } else if (heading === "ShadowBridge") {
      window.open("https://t.me/BridgeShadowBot", "_blank");
    } else if (heading === "ShadowPool") {
      window.open("https://t.me/ShadowPoolBot", "_blank");
    } else {
      alert(`Coming soon: ${heading}`);
    }
  };

  return (
    <section className="utilities-section">
      <div className="utilities-container">
        <h2 className="utilities-title">Shadow Utilities</h2>
        <p className="utilities-subtitle">
          Privacy-first tools for everyday stealth
        </p>
        <div className="utilities-grid">
          {UTILITIES.map((u) => (
            <div key={u.number} className="utility-card">
              <div className="utility-badge">
                {String(u.number).padStart(2, "0")}
              </div>
              <div className="utility-icon" aria-hidden>
                {u.icon}
              </div>
              <h3 className="utility-heading">{u.heading}</h3>
              <p className="utility-desc">
                {u.description.split("\n").map((line, idx) => (
                  <span key={idx}>
                    {line}
                    {idx === 0 ? <br /> : null}
                  </span>
                ))}
              </p>
              <div className="utility-actions">
                <button
                  className="utility-btn primary full"
                  onClick={() => handleTry(u.heading)}
                >
                  {`Try ${u.heading}`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UtilitiesSection;
