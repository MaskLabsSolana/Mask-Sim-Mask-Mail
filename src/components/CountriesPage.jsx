import React from "react";
import countries from "../data/countries.json"; // Adjust path if needed
import "./CountriesPage.css";
import { Link } from "react-router-dom";

const CountriesPage = () => {
  return (
    <div className="countries-wrapper">
      <div className="country-header">
        <Link to="/" className="back-btn">
          ← Back
        </Link>
        <h1 className="countries-title">Available Countries</h1>
      </div>

      <div className="countries-grid">
        {countries.map((country, index) => (
          <div key={index} className="country-card">
            <img
              src={`https://flagcdn.com/w40/${country.isoCode.toLowerCase()}.png`}
              alt={country.name}
              className="country-flag"
            />
            <div className="country-info">
              <div className="country-name">{country.name}</div>
              <div className="country-code">+{country.phoneCode}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountriesPage;
