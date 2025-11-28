// components/BuyNumber/ServiceGrid.jsx

import React from "react";
import "./ServiceGrid.css";

// Top popular services with icons (update icon paths accordingly)
const popularServices = [
  { name: "Telegram", code: "opt29", icon: "/icons/telegram.svg" },
  { name: "WhatsApp", code: "opt20", icon: "/icons/whatsapp.svg" },
  { name: "Google", code: "opt1", icon: "/icons/google.svg" },
  { name: "Facebook", code: "opt2", icon: "/icons/facebook.svg" },
  { name: "Instagram", code: "opt16", icon: "/icons/instagram.svg" },
  { name: "Apple", code: "opt131", icon: "/icons/apple.svg" },
  { name: "Twitter (X)", code: "opt41", icon: "/icons/twitter.svg" },
  { name: "Microsoft", code: "opt15", icon: "/icons/microsoft.svg" },
  { name: "PayPal", code: "opt83", icon: "/icons/paypal.svg" },
  { name: "Amazon", code: "opt44", icon: "/icons/amazon.svg" },
  { name: "Tinder", code: "opt9", icon: "/icons/tinder.svg" },
  { name: "Shopee", code: "opt48", icon: "/icons/shopify.svg" },
];

const ServiceGrid = ({ selected, onSelect }) => {
  return (
    <div className="service-section-wrapper">
      <div className="service-section-header">Select service</div>
      <div className="service-grid">
        {popularServices.map((service) => (
          <div
            key={service.code}
            className={`service-card ${
              selected?.code === service.code ? "selected" : ""
            }`}
            onClick={() => onSelect(service)}
          >
            <img src={service.icon} alt={service.name} />
            <span>{service.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceGrid;
