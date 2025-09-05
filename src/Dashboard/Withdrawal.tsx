// src/pages/Withdrawal.tsx
import React, { useState } from "react";
import Button from "../Components/Button";
import { useNavigate } from "react-router-dom";

const Withdrawal: React.FC = () => {
  const [amount, setAmount] = useState("");
  const [comment, setComment] = useState("");
  const [selectedCoin, setSelectedCoin] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // ✅ Backend placeholder: User balances for each coin
  const coinBalances = [
    { symbol: "BTC", balance: 0.0521 }, // 🔗 Replace with backend balance
    { symbol: "ETH", balance: 1.35 },   // 🔗 Replace with backend balance
    { symbol: "USDT", balance: 250 },   // 🔗 Replace with backend balance
    { symbol: "LTC", balance: 5.6 },    // 🔗 Replace with backend balance
  ];

  const handleRequest = () => {
    setError("");

    if (!amount || !selectedCoin) {
      setError("⚠️ Please enter an amount and select a coin.");
      return;
    }

    const withdrawalDate = new Date().toISOString();

    // ✅ Build withdrawal object
    const newWithdrawal = {
      coin: selectedCoin,
      amount: Number(amount),
      comment,
      date: withdrawalDate,
      status: "pending", // 🔗 Backend will update later
    };

    // ✅ Save withdrawals in localStorage (simulate backend)
    const withdrawals = JSON.parse(localStorage.getItem("withdrawals") || "[]");
    withdrawals.push(newWithdrawal);
    localStorage.setItem("withdrawals", JSON.stringify(withdrawals));

    // ✅ Update dashboard stats in localStorage (simulate backend)
    const dashboardStats = JSON.parse(localStorage.getItem("dashboardStats") || "{}");

    const updatedStats = {
      ...dashboardStats,
      pendingWithdrawals: (dashboardStats.pendingWithdrawals || 0) + Number(amount),
      totalWithdrawals: (dashboardStats.totalWithdrawals || 0) + Number(amount),
      lastWithdrawalDate: withdrawalDate,
    };

    localStorage.setItem("dashboardStats", JSON.stringify(updatedStats));

    // ✅ Navigate to confirmation page with state
    navigate("/dashboard/withdrawal-confirmation", {
      state: {
        coin: selectedCoin,
        amount,
        comment,
        walletAddress: "🔗 Backend: Load user’s wallet address",
      },
    });

    // Reset form
    setAmount("");
    setComment("");
    setSelectedCoin("");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col md:flex-row gap-6">
      {/* Card 1: Withdrawal Form */}
      <div className="bg-gray-800 rounded-2xl shadow-xl p-6 flex-1">
        <h2 className="text-xl font-bold mb-4">Withdrawal Request</h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-700 text-center">
            {error}
          </div>
        )}

        <label className="block mb-3 text-sm font-semibold">
          Withdrawal Amount
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full mt-1 p-3 rounded-lg bg-gray-700 focus:outline-none"
          />
        </label>

        <label className="block mb-4 text-sm font-semibold">
          Comment (optional)
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter comment..."
            className="w-full mt-1 p-3 rounded-lg bg-gray-700 focus:outline-none resize-none"
            rows={3}
          />
        </label>

        <Button
          btnText='Request Withdrawal'
          btnStyle="bg-teal-500 px-3 py-2 cursor-pointer rounded-sm hover:bg-teal-600 text-white w-full"
          onClick={handleRequest}
        />
      </div>

      {/* Card 2: Coins & Balances */}
      <div className="bg-gray-800 rounded-2xl shadow-xl p-6 flex-1">
        <h2 className="text-xl font-bold mb-4">Available Coins</h2>

        <ul className="divide-y divide-gray-700">
          {coinBalances.map((coin) => (
            <li
              key={coin.symbol}
              className="flex items-center justify-between py-3"
            >
              <div>
                <p className="font-semibold">{coin.symbol}</p>
                <p className="text-sm text-gray-400">
                  Balance: {coin.balance} {coin.symbol}
                </p>
              </div>

              <input
                type="radio"
                name="coin"
                value={coin.symbol}
                checked={selectedCoin === coin.symbol}
                onChange={(e) => setSelectedCoin(e.target.value)}
                className="h-4 w-4 text-teal-500 focus:ring-0"
              />
            </li>
          ))}
        </ul>

        {/* ✅ Backend placeholder for balances */}
        <p className="mt-4 text-xs text-gray-400">
          * Balances are loaded dynamically from backend.
        </p>
      </div>
    </div>
  );
};

export default Withdrawal;
