// src/pages/ActiveDeposits.tsx
import React, { useEffect, useState } from "react";

interface Deposit {
  plan: string;
  amount: number;
  startDate: number; // timestamp
  duration: number; // days
  percentage: number; // daily %
  status: "active" | "completed" | "saved" | "processed";
}

const ActiveDeposits: React.FC = () => {
  const [deposits, setDeposits] = useState<Deposit[]>([]);

  useEffect(() => {
    // ✅ Load deposits from localStorage (replace with backend later)
    const stored: Deposit[] = JSON.parse(localStorage.getItem("deposits") || "[]");
    setDeposits(stored);
  }, []);

  // ✅ Group deposits by plan (strictly typed)
  const grouped: Record<string, Deposit[]> = deposits.reduce(
    (acc, dep) => {
      if (!acc[dep.plan]) acc[dep.plan] = [];
      acc[dep.plan].push(dep);
      return acc;
    },
    {} as Record<string, Deposit[]>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">Active Deposits</h1>

      {Object.keys(grouped).length === 0 && (
        <p className="text-gray-400">No active deposits yet.</p>
      )}

      {Object.entries(grouped).map(([planName, deposits]) => {
        const depositedTotal = deposits.reduce((sum, d) => sum + d.amount, 0);

        const todayProfit = deposits.reduce((sum, d) => {
          if (d.status === "active" || d.status === "processed") {
            return sum + (d.amount * d.percentage) / 100;
          }
          return sum;
        }, 0);

        const totalProfit = deposits.reduce((sum, d) => {
          const daysPassed = Math.floor(
            (Date.now() - d.startDate) / (1000 * 60 * 60 * 24)
          );
          const cappedDays = Math.min(daysPassed, d.duration);
          return sum + (d.amount * d.percentage * cappedDays) / 100;
        }, 0);

        return (
          <div
            key={planName}
            className="bg-gray-800 rounded-2xl shadow-xl p-6 mb-6"
          >
            <h2 className="text-xl font-semibold mb-4">{planName}</h2>

            <div className="flex justify-between text-sm mb-3">
              <span>Deposited Total:</span>
              <span>${depositedTotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-sm mb-3">
              <span>Profit Today:</span>
              <span>${todayProfit.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm mb-3">
              <span>Total Profit Accumulated:</span>
              <span>${totalProfit.toFixed(2)}</span>
            </div>

            {/* List each deposit */}
            <div className="mt-4">
              <h3 className="font-semibold text-sm mb-2">Deposits:</h3>
              <ul className="divide-y divide-gray-700 text-sm">
                {deposits.map((d, idx) => (
                  <li key={idx} className="py-2 flex justify-between">
                    <span>
                      ${d.amount} • {d.percentage}% daily • {d.duration} days
                    </span>
                    <span className="text-gray-400">
                      {new Date(d.startDate).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 🔗 Backend integration placeholder */}
            <p className="text-xs text-gray-500 mt-4">
              * Data loaded from localStorage. Replace with API fetch when backend is ready.
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default ActiveDeposits;
