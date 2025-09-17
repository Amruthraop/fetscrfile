import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./payment.css";

const PaymentPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null); // "credit-card" or "upi"
  const [selectedUpiPlatform, setSelectedUpiPlatform] = useState(null); // "PhonePe" or "Google Pay"
  const [upiId, setUpiId] = useState("");

  if (!state) {
    return (
      <div>
        <h2>No payment info found.</h2>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  const { plan, queries, results, amount } = state;

  const handlePayWithUpi = () => {
    if (!selectedUpiPlatform) {
      alert("Please select a UPI platform.");
      return;
    }
    if (!upiId) {
      alert("Please enter your UPI ID.");
      return;
    }

    alert(`Initiating payment of ${amount} via ${selectedUpiPlatform} with UPI ID: ${upiId}`);

    // Save active plan info to localStorage for homepage
    localStorage.setItem("activePlan", JSON.stringify({ plan, amount }));

    // Redirect to homepage showing updated plan info
    navigate("/home");
  };

  return (
    <div className="payment-container">
      <h2>Payment for Plan: {plan ? plan.toUpperCase() : "Unknown"}</h2>
      <p>
        Number of Queries: {queries}
        <br />
        Results per Query: {results}
        <br />
        <b>Amount to pay: {amount}</b>
      </p>

      {!selectedPaymentMethod && (
        <>
          <h3>Select Payment Method</h3>
          <div className="payment-options">
            <button onClick={() => setSelectedPaymentMethod("credit-card")}>
              Pay with Credit Card
            </button>
            <button onClick={() => setSelectedPaymentMethod("upi")}>Pay with UPI</button>
          </div>
        </>
      )}

      {selectedPaymentMethod === "credit-card" && (
        <div className="credit-card-section">
          <p>Redirecting to credit card payment...</p>
          <button onClick={() => navigate("/credit-card-payment", { state: { amount, plan } })}>
            Go to Credit Card Payment
          </button>
          <button onClick={() => setSelectedPaymentMethod(null)}>Back</button>
        </div>
      )}

      {selectedPaymentMethod === "upi" && (
        <div className="upi-section">
          {!selectedUpiPlatform && (
            <>
              <h3>Select UPI Platform</h3>
              <button onClick={() => setSelectedUpiPlatform("PhonePe")}>PhonePe</button>
              <button onClick={() => setSelectedUpiPlatform("Google Pay")}>Google Pay</button>
              <button onClick={() => setSelectedPaymentMethod(null)}>Back</button>
            </>
          )}

          {selectedUpiPlatform && (
            <>
              <h3>{selectedUpiPlatform} UPI Payment</h3>
              <p>Amount: <b>{amount}</b></p>
              <label htmlFor="upi-id-input">Enter your UPI ID:</label>
              <input
                type="text"
                id="upi-id-input"
                value={upiId}
                placeholder="e.g. yourname@okaxis"
                onChange={(e) => setUpiId(e.target.value.trim())}
              />
              <button onClick={handlePayWithUpi}>Pay Now</button>
              <button onClick={() => setSelectedUpiPlatform(null)}>Back</button>
            </>
          )}
        </div>
      )}

      <button className="back-btn" onClick={() => navigate(-1)}>⬅ Back</button>
    </div>
  );
};

export default PaymentPage;
