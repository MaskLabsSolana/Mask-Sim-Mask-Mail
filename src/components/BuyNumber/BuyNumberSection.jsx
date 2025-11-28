// components/BuyNumber/BuyNumberSection.jsx

import React, { useState, useEffect, useCallback } from "react";
import ServiceGrid from "./ServiceGrid";
import AllServicesDropdown from "./AllServicesDropdown";
import CountryList from "./CountryList";
import SelectedNumberBox from "./SelectedNumberBox";
import "./BuyNumberSection.css";

const DAILY_LIMIT = 2;
const DAILY_LIMIT_KEY = "daily_number_usage";

const getTodayString = () => new Date().toISOString().split("T")[0];

const getUsageForToday = () => {
  const today = getTodayString();
  const defaultUsage = { date: today, count: 0 };

  if (typeof window === "undefined") {
    return defaultUsage;
  }

  try {
    const stored = window.localStorage.getItem(DAILY_LIMIT_KEY);
    if (!stored) {
      return defaultUsage;
    }

    const parsed = JSON.parse(stored);
    if (parsed?.date !== today) {
      return defaultUsage;
    }

    return {
      date: today,
      count: Number(parsed.count) || 0,
    };
  } catch (error) {
    console.warn("Failed to parse daily usage", error);
    return defaultUsage;
  }
};

const saveUsage = (usage) => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(DAILY_LIMIT_KEY, JSON.stringify(usage));
};

const BuyNumberSection = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [purchasedNumber, setPurchasedNumber] = useState(null);
  const [showNumberBox, setShowNumberBox] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [otp, setOtp] = useState(null);
  const [limitMessage, setLimitMessage] = useState("");
  const [remainingPurchases, setRemainingPurchases] = useState(DAILY_LIMIT);

  const getRemainingPurchases = useCallback(() => {
    const usage = getUsageForToday();
    return Math.max(0, DAILY_LIMIT - usage.count);
  }, []);

  const incrementUsage = useCallback(() => {
    const today = getTodayString();
    const usage = getUsageForToday();
    const updated =
      usage.date === today
        ? { date: today, count: usage.count + 1 }
        : { date: today, count: 1 };

    saveUsage(updated);
    setRemainingPurchases(Math.max(0, DAILY_LIMIT - updated.count));
  }, []);

  useEffect(() => {
    setRemainingPurchases(getRemainingPurchases());
  }, [getRemainingPurchases]);

  const handleReset = useCallback(() => {
    setSelectedService(null);
    setSelectedCountry(null);
    setPurchasedNumber(null);
    setOrderId(null);
    setOtp(null);
    setShowNumberBox(false);
  }, []);

  const handleBuyClick = () => {
    const remaining = getRemainingPurchases();
    setRemainingPurchases(remaining);

    if (remaining <= 0) {
      setLimitMessage("All channels consumed. Try again after midnight UTC.");
      return;
    }

    setLimitMessage("");
    setShowNumberBox(true);
  };

  const handleNumberBought = useCallback(
    (number, id) => {
      setPurchasedNumber(number);
      setOrderId(id);
      incrementUsage();
    },
    [incrementUsage]
  );

  return (
    <div className="buy-number-wrapper">
      <div className="section-heading">
        <p className="section-label">summoning steps</p>
        <h2>Mask SIM Steps</h2>
        <p className="section-subtext">
          Choose the platform you want to infiltrate, bind it to a nation, then
          open the channel. The mask grants two fresh incantations every 24
          hours.
        </p>
      </div>

      <div className="daily-limit-info">
        {remainingPurchases > 0 ? (
          <>
            {remainingPurchases} mask{" "}
            {remainingPurchases === 1 ? "channel remains." : "channels remain."}
            <span> Limit resets at midnight UTC.</span>
          </>
        ) : (
          <>You've sealed every channel for today. Return after midnight.</>
        )}
      </div>

      {limitMessage && (
        <div className="limit-warning">
          <div className="limit-warning-content">
            <h3>Daily limit reached</h3>
            <p>{limitMessage}</p>
          </div>
        </div>
      )}

      {!selectedService && (
        <>
          <ServiceGrid
            onSelect={(service) => setSelectedService(service)}
            selected={selectedService}
          />

          <AllServicesDropdown
            onSelect={(service) => setSelectedService(service)}
            selected={selectedService}
          />
        </>
      )}

      {selectedService && !showNumberBox && (
        <div className="selected-service-banner">
          <div>
            <p className="banner-label">Selected Service</p>
            <h3>{selectedService.name}</h3>
          </div>
          <button className="banner-reset" onClick={handleReset}>
            Change Service
          </button>
        </div>
      )}

      {selectedService && (
        <CountryList
          selectedService={selectedService}
          onSelectCountry={setSelectedCountry}
          selectedCountry={selectedCountry}
        />
      )}

      {selectedService && selectedCountry && !showNumberBox && (
        <button className="buy-btn" onClick={handleBuyClick}>
          Get Number (Free)
        </button>
      )}

      {showNumberBox && (
        <SelectedNumberBox
          service={selectedService}
          country={selectedCountry}
          onNumberBought={handleNumberBought}
          orderId={orderId}
          number={purchasedNumber}
          otp={otp}
          setOtp={setOtp}
          onReset={handleReset}
        />
      )}
    </div>
  );
};

export default BuyNumberSection;
