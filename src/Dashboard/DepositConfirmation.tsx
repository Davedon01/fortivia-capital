// src/pages/DepositConfirmation.tsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../Components/Button";

const DepositConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const { plan, amount, payment, percentage, duration } = state || {};

  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Loader state

  // ✅ Save deposit (with backend request placeholder)
  const handleSaveDeposit = async () => {
    if (!plan) return;

    setLoading(true); // show loader
    setMessage("");   // clear old messages

    const newDeposit = {
      plan,
      amount: Number(amount),
      payment,
      percentage,
      duration,
      startDate: Date.now(),
      status: payment === "balance" ? "processed" : "saved",
    };

    try {
      // ==============================
      // 🚀 BACKEND REQUEST SPACE
      // Replace this block with API call
      // Example: 
      // const response = await fetch("/api/deposits", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(newDeposit),
      // });
      // const result = await response.json();
      // if (!response.ok) throw new Error(result.message);
      // ==============================

      // Temporary local save (remove after backend is ready)
      const deposits = JSON.parse(localStorage.getItem("deposits") || "[]");
      deposits.push(newDeposit);
      localStorage.setItem("deposits", JSON.stringify(deposits));

      // ✅ Simulated success response
      setTimeout(() => {
        setLoading(false);
        setMessage("✅ Your deposit has been sent to admin and saved successfully.");
      }, 1500);

    } catch (error) {
      setLoading(false);
      setMessage("❌ Failed to save deposit. Please try again.");
    }
  };

  // ✅ Copy wallet address
  const handleCopy = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        <h2 className="text-2xl font-bold mb-6">Deposit Confirmation</h2>

        {/* ✅ Loader */}
        {loading && (
          <div className="mb-6 p-3 rounded-lg bg-yellow-600 text-center font-semibold animate-pulse">
            ⏳ Sending deposit request...
          </div>
        )}

        {/* ✅ Success/Error message */}
        {message && !loading && (
          <div className="mb-6 p-3 rounded-lg bg-teal-600 text-center font-semibold">
            {message}
          </div>
        )}

        {/* --- rest of your code (wallet, transaction, details, buttons etc) stays same --- */}
        
        {payment !== "balance" ? (
          <>
            <p className="mb-4">
              Please send your payment to the following{" "}
              <span className="font-semibold">{payment?.toUpperCase()}</span>{" "}
              wallet address:
            </p>

            {/* ✅ Wallet address with copy */}
            <div className="bg-gray-700 p-3 rounded-lg font-mono break-all flex justify-between items-center">
              <span>
                {payment === "btc" && "bc1qnd95cdq2lgte5rr9gmzdxyk5s7earfcurqmvf"}
                {payment === "eth" && "0x9a23c2dE5Ff8D82dB91B25Ae1F4E0cEa93fA43c1"}
                {payment === "usdt" && "TQp6ns5D5z9cFvBYw5Kjrx3bFzCtQ8z5sN"}
              </span>
              <button
                onClick={() =>
                  handleCopy(
                    payment === "btc"
                      ? "bc1qnd95cdq2lgte5rr9gmzdxyk5s7earfcurqmvf"
                      : payment === "eth"
                      ? "0x9a23c2dE5Ff8D82dB91B25Ae1F4E0cEa93fA43c1"
                      : "TQp6ns5D5z9cFvBYw5Kjrx3bFzCtQ8z5sN"
                  )
                }
                className="ml-3 text-sm text-teal-400 underline"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* ✅ Transaction input */}
            <p className="mt-4 text-sm text-gray-400">
              After payment, enter your transaction ID below:
            </p>
            <input
              type="text"
              placeholder="Transaction ID"
              className="w-full mt-2 p-3 rounded-lg bg-gray-700 focus:outline-none"
            />

            {/* ✅ Action buttons */}
            <div className="flex justify-end gap-4 mt-6">
              <Button
                btnText={loading ? "Saving..." : "Save"}
                btnStyle="bg-teal-500 px-3 cursor-pointer py-2 hover:bg-teal-600 text-white disabled:opacity-50"
                onClick={handleSaveDeposit}
              />
              <Button
                btnText="Cancel"
                btnStyle="bg-red-600 px-3 cursor-pointer py-2 hover:bg-red-500 text-white"
                onClick={() => navigate(-1)}
              />
            </div>
          </>
        ) : (
          <>
            <div className="flex justify-end gap-4 mb-6">
              <Button
                btnText={loading ? "Processing..." : "Process Deposit"}
                btnStyle="bg-teal-500 hover:bg-teal-600 text-white disabled:opacity-50"
                onClick={handleSaveDeposit}
              />
              <Button
                btnText="Cancel"
                btnStyle="bg-red-600 hover:bg-red-500 text-white"
                onClick={() => navigate(-1)}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DepositConfirmation;
