import React, { useState, useEffect } from "react";
import creditManager, {
  CREDITS_PER_NUMBER,
  MAX_DEPOSIT_ETH,
} from "../utils/creditManager";
import "./CreditTest.css";

const CreditTest = () => {
  const [credits, setCredits] = useState(0);
  const [testAmount, setTestAmount] = useState("0.01");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadCredits();
  }, []);

  const loadCredits = async () => {
    await creditManager.loadCredits();
    setCredits(creditManager.getCredits());
  };

  const addTestCredits = async () => {
    const amount = parseInt(testAmount) || 10;
    await creditManager.addCredits(amount);
    setCredits(creditManager.getCredits());
    setMessage(`Added ${amount} credits!`);
    setTimeout(() => setMessage(""), 3000);
  };

  const deductTestCredits = async () => {
    const amount = parseInt(testAmount) || 5;
    const success = await creditManager.deductCredits(amount);
    if (success) {
      setCredits(creditManager.getCredits());
      setMessage(`Deducted ${amount} credits!`);
    } else {
      setMessage("Insufficient credits!");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  const resetCredits = async () => {
    // Reset to 0 by deducting all credits
    await creditManager.deductCredits(credits);
    setCredits(0);
    setMessage("Credits reset to 0!");
    setTimeout(() => setMessage(""), 3000);
  };

  const testBuyNumber = async () => {
    if (creditManager.canBuyNumber()) {
      const success = await creditManager.deductCredits(CREDITS_PER_NUMBER);
      if (success) {
        setCredits(creditManager.getCredits());
        setMessage(
          `Successfully bought a number! Deducted ${CREDITS_PER_NUMBER} credits.`
        );
      } else {
        setMessage("Failed to deduct credits!");
      }
    } else {
      setMessage(`Need ${CREDITS_PER_NUMBER} credits to buy a number!`);
    }
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="credit-test">
      <h3>🧪 Credit System Test</h3>

      <div className="test-info">
        <p>
          <strong>Current Credits:</strong> {credits}
        </p>
        <p>
          <strong>Number Cost:</strong> {CREDITS_PER_NUMBER} credits
        </p>
        <p>
          <strong>Max Deposit:</strong> {MAX_DEPOSIT_ETH} ETH
        </p>
        <p>
          <strong>Can Buy Number:</strong>{" "}
          {creditManager.canBuyNumber() ? "✅ Yes" : "❌ No"}
        </p>
      </div>

      <div className="test-controls">
        <div className="input-group">
          <label>Test Amount:</label>
          <input
            type="number"
            value={testAmount}
            onChange={(e) => setTestAmount(e.target.value)}
            placeholder="10"
          />
        </div>

        <div className="button-group">
          <button onClick={addTestCredits} className="test-btn add">
            ➕ Add Credits
          </button>
          <button onClick={deductTestCredits} className="test-btn deduct">
            ➖ Deduct Credits
          </button>
          <button onClick={testBuyNumber} className="test-btn buy">
            🛒 Test Buy Number
          </button>
          <button onClick={resetCredits} className="test-btn reset">
            🔄 Reset Credits
          </button>
        </div>
      </div>

      {message && <div className="test-message">{message}</div>}

      <div className="test-note">
        <p>
          <strong>Note:</strong> This is a test component for development. Use
          the main CreditDisplay component for production.
        </p>
      </div>
    </div>
  );
};

export default CreditTest;
