// components/BuyNumber/AllServicesDropdown.jsx

import React, { useState } from "react";
import "./AllServicesDropdown.css";

// Example full services list (can be replaced with API later)
const allServices = [
  { name: "1cupis & okcupid & winline", code: "opt48" },
  { name: "1xbet", code: "opt77" },
  { name: "Airbnb (VRBO.com, HomeAway)", code: "opt46" },
  { name: "airtm", code: "opt204" },
  { name: "airwallex.com", code: "opt161" },
  { name: "Alibaba Group (TaoBao, AliPay, etc)", code: "opt61" },
  { name: "Amazon", code: "opt44" },
  { name: "Apple", code: "opt154" },
  { name: "Ari10", code: "opt206" },
  { name: "astropay.com", code: "opt102" },
  { name: "Avito", code: "opt59" },
  { name: "B100", code: "opt215" },
  { name: "bankera.com", code: "opt45" },
  { name: "Batery.in (baterybet)", code: "opt184" },
  { name: "Bazos", code: "opt193" },
  { name: "BBVA", code: "opt141" },
  { name: "bet365", code: "opt43" },
  { name: "Betano", code: "opt210" },
  { name: "betcris.mx", code: "opt229" },
  { name: "betly", code: "opt231" },
  { name: "betwinner3.com", code: "opt51" },
  { name: "Bilderlings", code: "opt177" },
  { name: "Binance", code: "opt10" },
  { name: "bit2me", code: "opt203" },
  { name: "Bitnovo", code: "opt207" },
  { name: "Bitpanda", code: "opt199" },
  { name: "BITSA", code: "BITSO" },
  { name: "Bitwala", code: "opt94" },
  { name: "blackcatcard", code: "opt144" },
  { name: "Blizzard(+battle.net)", code: "opt3" },
  { name: "bluevine", code: "opt49" },
  { name: "Bnext", code: "opt25" },
  { name: "booking", code: "opt88" },
  { name: "Bovada", code: "opt214" },
  { name: "bpay.md", code: "opt232" },
  { name: "Brighty.app", code: "opt213" },
  { name: "Bumble.com", code: "opt165" },
  { name: "BUNQ", code: "opt21" },
  { name: "casa.it", code: "opt98" },
  { name: "Chase", code: "opt40" },
  { name: "CoinBase", code: "opt70" },
  { name: "CONTACT", code: "opt164" },
  { name: "Crypto.com", code: "opt56" },
  { name: "Discord", code: "opt147" },
  { name: "DPD UK", code: "opt221" },
  { name: "dukascopy", code: "opt91" },
  { name: "Dzing", code: "opt71" },
  { name: "enel.it", code: "opt224" },
  { name: "Esselunga", code: "opt194" },
  { name: "EUROBET", code: "opt68" },
  { name: "Facebook", code: "opt2" },
  { name: "Fbet", code: "opt171" },
  { name: "Finom", code: "opt179" },
  { name: "Fiverr", code: "opt6" },
  { name: "Flowbank", code: "opt181" },
  { name: "fonbet", code: "opt158" },
  { name: "Foxpay", code: "opt190" },
  { name: "gemini.com", code: "opt54" },
  { name: "GLOBAL66", code: "opt230" },
  { name: "Google (GMail, YTube, etc.)", code: "opt1" },
  { name: "Green Dot", code: "opt220" },
  { name: "Guavapay(+Myguava)", code: "opt152" },
  { name: "HardRock.bet", code: "opt223" },
  { name: "Hinge", code: "opt185" },
  { name: "Holvi", code: "opt80" },
  { name: "huobi.com", code: "opt150" },
  { name: "hype.it", code: "opt105" },
  { name: "iCard", code: "opt99" },
  { name: "imagin", code: "opt89" },
  { name: "Indeed.com", code: "opt34" },
  { name: "ing (.es, .it, etc)", code: "opt174" },
  { name: "Instagram (+Threads)", code: "opt16" },
  { name: "JD.com", code: "opt198" },
  { name: "Joust2trade", code: "opt92" },
  { name: "KCEX", code: "opt201" },
  { name: "Klarna", code: "opt156" },
  { name: "Kleinanzeigen", code: "opt178" },
  { name: "Kraken", code: "opt81" },
  { name: "kucoin/bybit", code: "opt166" },
  { name: "Leboncoin", code: "opt216" },
  { name: "libero.it", code: "opt187" },
  { name: "LINE", code: "opt32" },
  { name: "LinkedIn", code: "opt8" },
  { name: "Lottomatica.it (Better, Goldbet, Betflag)", code: "opt175" },
  { name: "Lydia(+Sumeria)", code: "opt167" },
  { name: "Mail.RU (VK, OK, Youla)", code: "opt33" },
  { name: "Mail.ru Group", code: "opt4" },
  { name: "match.com", code: "opt96" },
  { name: "Microsoft (Azure, Bing, HotMail, etc.)", code: "opt15" },
  { name: "mobileDE", code: "opt222" },
  { name: "Monese", code: "opt97" },
  { name: "moneygram.com", code: "opt35" },
  { name: "Moneyjar", code: "opt140" },
  { name: "MoneyLion", code: "opt75" },
  { name: "Moneytopay", code: "opt162" },
  { name: "mooneygroup.it", code: "opt183" },
  { name: "Mostbet", code: "opt143" },
  { name: "MyBookie", code: "opt191" },
  { name: "myfin.bg", code: "opt168" },
  { name: "N26", code: "opt52" },
  { name: "NamirialTSP", code: "opt186" },
  { name: "NCSOFT", code: "opt211" },
  { name: "Neteller", code: "opt1001" },
  { name: "NETFLIX", code: "opt225" },
  { name: "nexo.io", code: "opt26" },
  { name: "PayPal", code: "opt83" },
  { name: "Payzy", code: "opt196" },
  { name: "pecunpay", code: "opt202" },
  { name: "Phyre", code: "opt93" },
  { name: "plazo.es", code: "opt145" },
  { name: "pockit", code: "opt157" },
  { name: "POF", code: "opt84" },
  { name: "Pointsbet&Betmgm&Chime&Schwab", code: "opt37" },
  { name: "Pyypl", code: "opt42" },
  { name: "Qiwi", code: "opt18" },
  { name: "qiwi.md", code: "opt233" },
  { name: "Qonto", code: "opt170" },
  { name: "Quicko", code: "opt227" },
  { name: "Rebellion", code: "opt73" },
  { name: "Rebet.com", code: "opt218" },
  { name: "RedotPay", code: "opt208" },
  { name: "relayfi.com", code: "opt53" },
  { name: "Revolut", code: "opt101" },
  { name: "REWARDCARD", code: "opt219" },
  { name: "riamoneytransfer", code: "opt60" },
  { name: "shine.fr", code: "opt176" },
  { name: "Signal", code: "opt153" },
  { name: "sisal", code: "opt155" },
  { name: "Skrill", code: "opt74" },
  { name: "Steam", code: "opt58" },
  { name: "SumUp", code: "opt182" },
  { name: "Swagbucks", code: "opt173" },
  { name: "swissmoney", code: "opt188" },
  { name: "Taptap", code: "opt212" },
  { name: "Telegram", code: "opt29" },
  { name: "Tic Life", code: "opt209" },
  { name: "Ticketmaster", code: "opt146" },
  { name: "TikTok", code: "opt104" },
  { name: "Tinder", code: "opt9" },
  { name: "TransferGo", code: "opt180" },
  { name: "trastra.com", code: "opt160" },
  { name: "Twilio & eToro", code: "opt66" },
  { name: "ValuedOpinions", code: "opt39" },
  { name: "Venmo", code: "opt85" },
  { name: "Verse", code: "opt17" },
  { name: "VFS Global application", code: "opt200" },
  { name: "Viber", code: "opt11" },
  { name: "Vinted", code: "opt31" },
  { name: "Vivastreet", code: "opt67" },
  { name: "Vivid", code: "opt100" },
  { name: "Volet(Advcash)", code: "opt78" },
  { name: "VRBO.com", code: "opt169" },
  { name: "wallester.com", code: "opt149" },
  { name: "Walmart", code: "opt192" },
  { name: "WebMoney&ENUM", code: "opt24" },
  { name: "weex", code: "opt226" },
  { name: "westernunion", code: "opt82" },
  { name: "Weststein(MasterCard)", code: "opt76" },
  { name: "WhatsAPP", code: "opt20" },
  { name: "Willhaben", code: "opt163" },
  { name: "Wirex", code: "opt7" },
  { name: "Wise (TransferWise)", code: "opt0" },
  { name: "WorldRemit", code: "opt228" },
  { name: "X (Twitter)", code: "opt41" },
  { name: "Yahoo", code: "opt65" },
  { name: "Yandex&YooMoney", code: "opt23" },
  { name: "zen", code: "opt151" },
];

const AllServicesDropdown = ({ selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (service) => {
    if (selected?.code === service.code) {
      onSelect(null);
    } else {
      onSelect(service);
    }
    setIsOpen(false);
  };

  const filtered = allServices.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dropdown-wrapper">
      <div className="dropdown-header" onClick={toggleDropdown}>
        {selected ? selected.name : "Summon another service"}
        <span className="dropdown-arrow">{isOpen ? "^" : "v"}</span>
      </div>

      {isOpen && (
        <div className="dropdown-body">
          <input
            type="text"
            placeholder="Search services..."
            className="dropdown-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="dropdown-list">
            {filtered.length === 0 && <p className="empty">No matches</p>}
            {filtered.map((service) => (
              <div
                key={service.code}
                className={`dropdown-item ${
                  selected?.code === service.code ? "selected" : ""
                }`}
                onClick={() => handleSelect(service)}
              >
                {service.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllServicesDropdown;
