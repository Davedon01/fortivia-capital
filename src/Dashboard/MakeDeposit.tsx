// src/pages/MakeDeposit.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Investment Plans with profit %, duration & limits
const plans = [
  {
    name: "Digital-Assets Plan",
    min: 100,
    max: Infinity, // ✅ Unlimited
    percentage: 1.5,
    duration: 5,
  },
  {
    name: "Gold Plan",
    min: 300,
    max: 50000, // ✅ Limited
    percentage: 2.3,
    duration: 10,
  },
  {
    name: "Real-Estate Plan",
    min: 30001,
    max: Infinity, // ✅ Unlimited
    percentage: 3.0,
    duration: 15,
  },
] as const;

type PlanName = typeof plans[number]["name"];

const payments = [
  { label: "Account Balance", value: "balance" },
  { label: "Bitcoin", value: "btc" },
  { label: "Ethereum", value: "eth" },
  { label: "USDT (Tether)", value: "usdt" },
] as const;

type PaymentMethod = typeof payments[number]["value"];

const MakeDeposit: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<PlanName>(plans[0].name);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(
    payments[0].value
  );
  const [amount, setAmount] = useState("");

  const navigate = useNavigate();

  const handleDeposit = () => {
    const plan = plans.find((p) => p.name === selectedPlan);
    if (!plan) return;

    const depositAmount = Number(amount);

    // ✅ Validation logic
    if (depositAmount < plan.min) {
      alert(`Minimum deposit for ${plan.name} is $${plan.min}`);
      return;
    }
    if (plan.max !== Infinity && depositAmount > plan.max) {
      alert(`Maximum deposit for ${plan.name} is $${plan.max}`);
      return;
    }

    // ✅ Pass full plan details
    navigate("/dashboard/deposit-confirmation", {
      state: {
        plan: plan.name,
        min: plan.min,
        max: plan.max,
        percentage: plan.percentage,
        duration: plan.duration,
        payment: selectedPayment,
        amount: depositAmount,
      },
    });
  };

  const currentPlan = plans.find((p) => p.name === selectedPlan);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        💰 Make a Deposit
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left - Investment Plan */}
        <div className="bg-black/30 p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg text-white mb-4">
            Select Investment Plan
          </h3>
          <select
            className="w-full p-3 rounded-md bg-gray-800 text-white"
            value={selectedPlan}
            onChange={(e) => setSelectedPlan(e.target.value as PlanName)}
          >
            {plans.map((plan) => (
              <option key={plan.name} value={plan.name}>
                {plan.name}
              </option>
            ))}
          </select>

          {/* ✅ Show Plan Details */}
          {currentPlan && (
            <div className="mt-4 text-sm text-gray-300 space-y-1">
              <p>
                Min: <span className="font-semibold">${currentPlan.min}</span> | 
                Max:{" "}
                <span className="font-semibold">
                  {currentPlan.max === Infinity
                    ? "Unlimited"
                    : `$${currentPlan.max}`}
                </span>
              </p>
              <p>
                Daily Profit:{" "}
                <span className="font-semibold">{currentPlan.percentage}%</span>
              </p>
              <p>
                Duration:{" "}
                <span className="font-semibold">
                  {currentPlan.duration} days
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Right - Payment & Amount */}
        <div className="bg-black/30 p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg text-white mb-4">
            Select Payment and Enter Amount
          </h3>

          <select
            className="w-full p-3 mb-4 rounded-md bg-gray-800 text-white"
            value={selectedPayment}
            onChange={(e) =>
              setSelectedPayment(e.target.value as PaymentMethod)
            }
          >
            {payments.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Enter Amount"
            className="w-full p-3 mb-4 rounded-md bg-gray-800 text-white"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            onClick={handleDeposit}
            className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-md font-semibold transition"
          >
            Make a Deposit
          </button>
        </div>
      </div>

      {/* 🔗 Backend Placeholder */}
      <p className="text-xs text-gray-400 mt-6">
        * Plans, balances, and deposits should be loaded & saved via backend
        (API). Currently, values are local placeholders.
      </p>
    </div>
  );
};

export default MakeDeposit;
