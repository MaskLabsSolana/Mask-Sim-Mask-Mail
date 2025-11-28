import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HeroSection from "./components/HeroSection";
import ServicesPage from "./components/ServicesPage"; // Adjust path as needed
import CountriesPage from "./components/CountriesPage";
import TempEmailPage from "./components/TempEmail/TempEmailPage";
import EmailDetailPage from "./components/TempEmail/EmailDetailPage";
import MaskSimPage from "./pages/MaskSimPage";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <HeroSection />
            </div>
          }
        />
        <Route path="/mask-sim" element={<MaskSimPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/countries" element={<CountriesPage />} />
        <Route path="/emails" element={<TempEmailPage />} />
        <Route path="/email/:id" element={<EmailDetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
