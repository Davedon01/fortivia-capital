import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../Components/Button";

const WithdrawalConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { coin, amount, comment, walletAddress } = state || {}; // ✅ from Withdrawal page

  const [message, setMessage] = useState("");

  // ✅ Handle confirmation
  const handleConfirm = () => {
    if (!coin || !amount) return;

    const newWithdrawal = {
      coin,
      amount: Number(amount),
      comment,
      walletAddress: walletAddress || "🔗 Backend: User’s Wallet Address",
      date: new Date().toISOString(),
      status: "pending", // 🔗 Backend will update this
    };

    // ✅ Temporary localStorage (replace with backend API)
    const withdrawals = JSON.parse(localStorage.getItem("withdrawals") || "[]");
    withdrawals.push(newWithdrawal);
    localStorage.setItem("withdrawals", JSON.stringify(withdrawals));

    // 🔗 Backend placeholder
    // await api.post("/withdrawals", newWithdrawal);

    setMessage("✅ Withdrawal request has been sent.");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
      <div className="bg-gray-800 rounded-2xl shadow-xl p-6 max-w-2xl w-full">
        <h2 className="text-2xl font-bold mb-6">Withdrawal Confirmation</h2>

        {/* ✅ Success message */}
        {message && (
          <div className="mb-6 p-3 rounded-lg bg-green-700 text-center font-semibold">
            {message}
          </div>
        )}

        {/* ✅ Confirm Button */}
        <div className="flex justify-end mb-6">
          <Button
            btnText='Confirm Withdrawal'
            btnStyle="bg-teal-500 px-3 py-2 cursor-pointer rounded-sm hover:bg-teal-600 text-white"
            onClick={handleConfirm}
          />
        </div>

        {/* ✅ Withdrawal Details */}
        <div className="border-t border-gray-700 pt-4">
          <ul className="divide-y divide-gray-700 text-sm">
            <li className="py-2">
              <span className="font-semibold">Payment System:</span> {coin}
            </li>
            <li className="py-2">
              <span className="font-semibold">Account (Wallet):</span>{" "}
              {walletAddress || "🔗 Backend: User’s Wallet Address"}
            </li>
            <li className="py-2">
              <span className="font-semibold">Debit Amount:</span> ${amount}
            </li>
            <li className="py-2">
              <span className="font-semibold">Withdrawal Fee:</span> $0
            </li>
            <li className="py-2">
              <span className="font-semibold">Credit Amount:</span> ${amount}
            </li>
            <li className="py-2">
              <span className="font-semibold">Note:</span>{" "}
              {comment || "No comment provided"}
            </li>
          </ul>
        </div>

        {/* Cancel Button */}
        <div className="flex justify-end mt-6">
          <Button
            btnText='Cancel'
            btnStyle="bg-red-600 px-3 py-2 cursor-pointer rounded-sm hover:bg-red-500 text-white"
            onClick={() => navigate(-1)}
          />
        </div>
      </div>
    </div>
  );
};

export default WithdrawalConfirmation;
