import React, { useEffect, useState, useRef, useCallback } from "react";
import "./SelectedNumberBox.css";
import countries from "../../data/countries.json";

const SelectedNumberBox = ({
  service,
  country,
  onNumberBought,
  orderId,
  number,
  otp,
  setOtp,
  onReset,
}) => {
  const [countdown, setCountdown] = useState(null);
  const [copied, setCopied] = useState(false);
  const [phoneCode, setPhoneCode] = useState("");
  const [pollingOtp, setPollingOtp] = useState(false);

  const hasBought = useRef(false);
  const hasBanned = useRef(false);
  const hasRefused = useRef(false);

  useEffect(() => {
    if (country?.code) {
      const match = countries.find(
        (c) => c.isoCode.toLowerCase() === country.code.toLowerCase()
      );
      if (match) setPhoneCode(match.phoneCode);
    }
  }, [country]);

  const buyNumber = useCallback(async () => {
    try {
      const res = await fetch(
        "https://shadow-bcakend-notluci.replit.app/api/smspva/buy",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            country: country.code,
            service: service.code,
          }),
        }
      );
      const json = await res.json();

      if (json.statusCode === 200) {
        const fullNumber = `${json.data.phoneNumber}`;
        onNumberBought(fullNumber, json.data.orderId);
        setCountdown(json.data.orderExpireIn);
      } else {
        alert("Failed to buy number: " + (json.message || "Try again"));
        hasBought.current = false;
        onReset();
      }
    } catch (e) {
      console.error("Buy error:", e);
      alert(
        "Buy number failed , No Numbers available for this country yet , Try a diffrent one."
      );
      hasBought.current = false;
      onReset();
    }
  }, [country.code, service.code, onNumberBought, onReset]);

  useEffect(() => {
    if (!hasBought.current && service && country) {
      hasBought.current = true;
      buyNumber();
    }
  }, [service, country, buyNumber]);

  useEffect(() => {
    if (countdown === null) return;

    if (countdown <= 0) {
      setPollingOtp(false);
      onReset();
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown, onReset]);

  const getOtp = () => {
    if (pollingOtp || otp || countdown <= 0) return;

    setPollingOtp(true);

    const interval = setInterval(async () => {
      try {
        const res = await fetch(
          `https://shadow-bcakend-notluci.replit.app/api/smspva/otp/${orderId}`,
          { method: "GET", headers: { "Cache-Control": "no-cache" } }
        );
        const json = await res.json();

        if (json.statusCode === 200 && json.data?.sms?.code) {
          setOtp(json.data.sms.code);
          setPollingOtp(false);
          clearInterval(interval);
          return;
        }

        if (countdown <= 0) {
          console.warn("Countdown expired. Stopping OTP polling.");
          clearInterval(interval);
          setPollingOtp(false);
        }
      } catch (e) {
        console.error("OTP fetch error:", e);
        clearInterval(interval);
        setPollingOtp(false);
      }
    }, 15000);
  };

  const handleCopy = () => {
    if (!number) return;
    navigator.clipboard.writeText(number);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRefuse = async () => {
    if (!orderId || hasRefused.current) return;
    hasRefused.current = true;
    try {
      const res = await fetch(
        `https://shadow-bcakend-notluci.replit.app/api/smspva/refuse/${orderId}`,
        { method: "PUT" }
      );
      const json = await res.json();
      if (res.ok) {
        alert("Number refused successfully.");
        hasBought.current = false;
        onReset();
      } else {
        alert("Refuse failed: " + (json.error || "Unknown error"));
        hasRefused.current = false;
      }
    } catch (e) {
      console.error("Refuse error:", e);
      alert("Failed to refuse number.");
      hasRefused.current = false;
    }
  };

  const handleBan = async () => {
    if (!orderId || hasBanned.current) return;
    hasBanned.current = true;
    try {
      const res = await fetch(
        `https://shadow-bcakend-notluci.replit.app/api/smspva/ban/${orderId}`,
        { method: "PUT" }
      );
      const json = await res.json();
      if (res.ok) {
        alert("Number banned successfully.");
        hasBought.current = false;
        onReset();
      } else {
        alert("Ban failed: " + (json.error || "Unknown error"));
        hasBanned.current = false;
      }
    } catch (e) {
      console.error("Ban error:", e);
      alert("Failed to ban number.");
      hasBanned.current = false;
    }
  };

  const formatCountdown = () => {
    const mins = Math.floor(countdown / 60);
    const secs = countdown % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="order-wrapper">
      <div className="order-header">
        <div className="cell">Service</div>
        <div className="cell">Phone number</div>
        <div className="cell">Activation code</div>
        <div className="cell">Action</div>
      </div>

      <div className="order-row">
        <div className="cell service-cell">
          <div className="timer">Timer {formatCountdown()}</div>
          <div className="service-details">
            <img
              src={`https://flagcdn.com/24x18/${country.code.toLowerCase()}.png`}
              alt="flag"
            />
            <span className="service-name">{service.name}</span>
          </div>
        </div>

        <div className="cell phone-cell" onClick={handleCopy}>
          <div className="phone-pill">+{phoneCode}</div>
          <div className="phone-pill number">
            {number} {copied && "copied"}
          </div>
          <div className="sms-status">Waiting for the signal...</div>
        </div>

        <div className="cell otp-cell">
          {otp ? (
            <div className="otp-box">OTP: {otp}</div>
          ) : countdown <= 0 ? (
            <div className="otp-loading">Timer ended</div>
          ) : pollingOtp ? (
            <div className="otp-loading">Fetching OTP...</div>
          ) : (
            <button className="otp-button" onClick={getOtp}>
              Get OTP
            </button>
          )}
        </div>

        <div className="cell action-cell">
          <button className="action-btn refuse" onClick={handleRefuse}>
            Refuse
          </button>
          <button className="action-btn ban" onClick={handleBan}>
            Ban
          </button>
        </div>
      </div>

      <p className="number-note">
        Some routes will be flagged by the target service. If no OTP arrives or
        you only see voice-call prompts, cancel the channel and draw a new
        number. To improve your odds:
      </p>
      <ul className="number-note-list">
        <li>
          Route requests through a proxy or VPN inside the target country.
        </li>
        <li>Use isolated browser profiles or disposable machines.</li>
        <li>Purge cookies and cache after each verification.</li>
        <li>Never reuse the same IP for multiple masked accounts.</li>
      </ul>
    </div>
  );
};

export default SelectedNumberBox;
