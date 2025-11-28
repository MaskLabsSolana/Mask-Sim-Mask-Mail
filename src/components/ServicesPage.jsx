import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ServicesPage.css";
import services from "../data/services.json";

const ServicesPage = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="services-wrapper">
      <div className="services-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          ⬅ Back
        </button>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="search-btn">
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>

      <h1 className="services-title">Available Services</h1>
      <div className="services-grid">
        {filteredServices.map((service, index) => (
          <div key={index} className="service-card">
            {service.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
