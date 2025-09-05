// src/pages/AccountHistory.tsx
import React, { useEffect, useState } from "react";

interface Transaction {
  id: string;
  type: "deposit" | "withdrawal" | "bonus" | "profit";
  amount: number;
  method: string;
  status: "pending" | "completed" | "failed";
  date: number; // timestamp
  details?: string;
}

const AccountHistory: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filtered, setFiltered] = useState<Transaction[]>([]);

  // Filters
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  useEffect(() => {
    // ✅ Load from localStorage (replace with API later)
    const stored: Transaction[] = JSON.parse(
      localStorage.getItem("transactions") || "[]"
    );
    setTransactions(stored);
    setFiltered(stored);
  }, []);

  useEffect(() => {
    let data = [...transactions];

    if (typeFilter) {
      data = data.filter((t) => t.type === typeFilter);
    }

    if (statusFilter) {
      data = data.filter((t) => t.status === statusFilter);
    }

    if (fromDate) {
      const from = new Date(fromDate).getTime();
      data = data.filter((t) => t.date >= from);
    }

    if (toDate) {
      const to = new Date(toDate).getTime();
      data = data.filter((t) => t.date <= to);
    }

    setFiltered(data);
  }, [typeFilter, statusFilter, fromDate, toDate, transactions]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">📜 Account History</h1>

      {/* 🔍 Filters */}
      <div className="bg-gray-800 rounded-xl p-4 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="p-2 rounded-lg bg-gray-700 focus:outline-none"
        >
          <option value="">All Types</option>
          <option value="deposit">Deposit</option>
          <option value="withdrawal">Withdrawal</option>
          <option value="bonus">Bonus</option>
          <option value="profit">Profit</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-2 rounded-lg bg-gray-700 focus:outline-none"
        >
          <option value="">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="p-2 rounded-lg bg-gray-700 focus:outline-none"
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="p-2 rounded-lg bg-gray-700 focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-400 text-center">No transactions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-800 rounded-xl overflow-hidden">
            <thead className="bg-gray-700 text-sm">
              <tr>
                <th className="px-4 py-3 text-left">Date & Time</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Method</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700 text-sm">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-700 transition">
                  <td className="px-4 py-3">
                    {new Date(tx.date).toLocaleDateString()}{" "}
                    {new Date(tx.date).toLocaleTimeString()}
                  </td>
                  <td className="px-4 py-3 capitalize">{tx.type}</td>
                  <td className="px-4 py-3">{tx.method}</td>
                  <td className="px-4 py-3 font-semibold">
                    ${tx.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        tx.status === "completed"
                          ? "bg-green-500/20 text-green-400"
                          : tx.status === "pending"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{tx.details || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 🔗 Backend integration placeholder */}
      <p className="text-xs text-gray-500 mt-6">
        * Transactions are currently loaded from <code>localStorage</code>.
        Replace with API fetch (<code>/api/transactions</code>) when backend is ready.
      </p>
    </div>
  );
};

export default AccountHistory;
