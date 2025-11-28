import React, { useState } from "react";
import "./CountryList.css";

const countries = [
  { name: "United States", code: "US" },
  { name: "Canada", code: "CA" },
  { name: "United Kingdom", code: "UK" },
  { name: "France", code: "FR" },
  { name: "Germany", code: "DE" },
  { name: "Italy", code: "IT" },
  { name: "Spain", code: "ES" },
  { name: "Albania", code: "AL" },
  { name: "Argentina", code: "AR" },
  { name: "Armenia", code: "AM" },
  { name: "Australia", code: "AU" },
  { name: "Austria", code: "AT" },
  { name: "Bangladesh", code: "BD" },
  { name: "Belgium", code: "BE" },
  { name: "Bos. and Herz.", code: "BA" },
  { name: "Brazil", code: "BR" },
  { name: "Bulgaria", code: "BG" },
  { name: "Cambodia", code: "KH" },
  { name: "Cameroon", code: "CM" },
  { name: "Chile", code: "CL" },
  { name: "Colombia", code: "CO" },
  { name: "Cote D'Ivoire", code: "CI" },
  { name: "Croatia", code: "HR" },
  { name: "Cyprus", code: "CY" },
  { name: "Czech Republic", code: "CZ" },
  { name: "Denmark", code: "DK" },
  { name: "Dominicana", code: "DO" },
  { name: "Egypt", code: "EG" },
  { name: "Estonia", code: "EE" },
  { name: "Finland", code: "FI" },
  { name: "Georgia", code: "GE" },
  { name: "Ghana (Virtual)", code: "GH" },
  { name: "Gibraltar", code: "GI" },
  { name: "Greece", code: "GR" },
  { name: "Hong Kong", code: "HK" },
  { name: "Hungary", code: "HU" },
  { name: "India", code: "IN" },
  { name: "Japan", code: "JP" },
  { name: "Kyrgyzstan (Virtual)", code: "KG" },
  { name: "Malta", code: "MT" },
  { name: "Norway", code: "NO" },
  { name: "Pakistan (Virtual)", code: "PK" },
  { name: "Saudi Arabia", code: "SA" },
  { name: "Singapore", code: "SG" },
  { name: "Switzerland", code: "CH" },
  { name: "Tanzania", code: "TZ" },
  { name: "Uzbekistan (Virtual)", code: "UZ" },
  { name: "Indonesia", code: "ID" },
  { name: "Ireland", code: "IE" },
  { name: "Israel", code: "IL" },
  { name: "Kazakhstan", code: "KZ" },
  { name: "Kenya", code: "KE" },
  { name: "Latvia", code: "LV" },
  { name: "Lithuania", code: "LT" },
  { name: "Macedonia", code: "MK" },
  { name: "Malaysia", code: "MY" },
  { name: "Mexico", code: "MX" },
  { name: "Moldova", code: "MD" },
  { name: "Morocco", code: "MA" },
  { name: "Netherlands", code: "NL" },
  { name: "New Zealand", code: "NZ" },
  { name: "Nigeria", code: "NG" },
  { name: "Paraguay", code: "PY" },
  { name: "Philippines", code: "PH" },
  { name: "Poland", code: "PL" },
  { name: "Portugal", code: "PT" },
  { name: "Romania", code: "RO" },
  { name: "Russian Federation", code: "RU" },
  { name: "Serbia", code: "RS" },
  { name: "Slovakia", code: "SK" },
  { name: "Slovenia", code: "SI" },
  { name: "South Africa", code: "ZA" },
  { name: "Sweden", code: "SE" },
  { name: "Thailand", code: "TH" },
  { name: "Turkey", code: "TR" },
  { name: "Ukraine", code: "UA" },
  { name: "Vietnam", code: "VN" },
];

const CountryList = ({ selectedCountry, onSelectCountry }) => {
  const [search, setSearch] = useState("");

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );
  const visibleCountries = filtered.slice(0, 20);

  return (
    <div className="country-card">
      <div className="country-search-bar">
        <input
          type="text"
          className="country-search-input"
          placeholder="Search countries"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="country-search-icon">⌕</span>
      </div>

      <div className="country-grid">
        {visibleCountries.map((country) => (
          <div className="country-block" key={country.code}>
            <div className="country-left">
              <img
                src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                alt={country.code}
                className="flag-img"
              />
              <div>
                <p className="country-name">{country.name}</p>
                <p className="country-code-badge">{country.code}</p>
              </div>
            </div>
            <button
              className={`country-select-btn ${
                selectedCountry?.code === country.code ? "selected" : ""
              }`}
              onClick={() =>
                onSelectCountry(
                  selectedCountry?.code === country.code ? null : country
                )
              }
            >
              {selectedCountry?.code === country.code ? "Selected" : "Select"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryList;
