// src/pages/DashboardHome.tsx
import React, { useState, useEffect } from "react";
import StatCard from "../Components/StatCard";
import CryptoTable from "../Components/CryptoTable";
import ReferralCard from "../Components/ReferralCard";
import { DollarSign, Wallet, TrendingUp } from "lucide-react";
import UserInfoCard from "../Components/UserInfoCard";
import CryptoDashTable from "../Components/CryptoDashTable";

interface Deposit {
  plan: string;
  amount: number;
  payment: string;
  percentage: number;
  duration: number; // days
  startDate: number; // timestamp
  status: "saved" | "processed";
}

const DashboardHome: React.FC = () => {
  // --- Simulated User Info (replace with backend later)
  const user = {
    username: "JohnDoe", // 🔗 Replace with backend user data
    email: "johndoe@example.com", // 🔗 Replace with backend user data
  };

  // --- Dashboard State
  const [balance, setBalance] = useState(2500);
  const [earnings, setEarnings] = useState(1500);
  const [deposits, setDeposits] = useState<Deposit[]>([]);

  // --- Withdrawals
  const [lastWithdrawal, setLastWithdrawal] = useState<Date | null>(null);
  const [pendingWithdrawal, setPendingWithdrawal] = useState(0);
  const [totalWithdrawn, setTotalWithdrawn] = useState(0);

  // ✅ Load deposits from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("deposits") || "[]");
    setDeposits(stored);
  }, []);

  // ✅ Load withdrawal stats from localStorage
  useEffect(() => {
    const stats = JSON.parse(localStorage.getItem("dashboardStats") || "{}");

    if (stats.lastWithdrawalDate) {
      setLastWithdrawal(new Date(stats.lastWithdrawalDate));
    }
    if (stats.pendingWithdrawals) {
      setPendingWithdrawal(stats.pendingWithdrawals);
    }
    if (stats.totalWithdrawals) {
      setTotalWithdrawn(stats.totalWithdrawals);
    }
  }, []);

  // ✅ Update earnings once every 24 hours
  useEffect(() => {
    const interval = setInterval(() => {
      setEarnings((prev) => prev + calculateDailyProfits());
    }, 1000 * 60 * 60 * 24); // every 24 hours

    return () => clearInterval(interval);
  }, [deposits]);

  // ✅ Calculate profits for the last 24 hours
  const calculateDailyProfits = () => {
    return deposits
      .filter((d) => d.status === "processed")
      .reduce((sum, d) => {
        const now = Date.now();
        const elapsedDays = Math.floor(
          (now - d.startDate) / (1000 * 60 * 60 * 24)
        );
        if (elapsedDays < d.duration) {
          return sum + (d.amount * d.percentage) / 100;
        }
        return sum;
      }, 0);
  };

  // --- Aggregates
  const activeDeposits = deposits.filter((d) => d.status === "processed");
  const activeDepositTotal = activeDeposits.reduce((sum, d) => sum + d.amount, 0);
  const totalDeposits = deposits.reduce((sum, d) => sum + d.amount, 0);
  const lastDeposit = deposits.length > 0 ? deposits[deposits.length - 1] : null;

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {/* Account Balance */}
        <StatCard
          title="Account Balance"
          value={`$${balance.toLocaleString()}`}
          icon={<DollarSign />}
          className="bg-white/10 backdrop-blur-md border border-white/20"
        >
          <p className="text-xs text-gray-300 mt-1">
            {user.username} <br />
            <span className="text-gray-400">{user.email}</span>
          </p>
        </StatCard>

        {/* Active Deposit */}
        <StatCard
          title="Active Deposit"
          value={`$${activeDepositTotal.toLocaleString()}`}
          icon={<Wallet />}
          className="bg-white/10 backdrop-blur-md border border-white/20"
        >
          <p className="text-xs text-gray-300 mt-1">
            Last Deposit:{" "}
            {lastDeposit ? `$${lastDeposit.amount}` : "None"} <br />
            Total Deposits: ${totalDeposits}
          </p>
        </StatCard>

        {/* Total Earnings + Withdrawals */}
        <StatCard
          title="Total Earnings"
          value={`$${earnings.toLocaleString()}`}
          icon={<TrendingUp />}
          className="bg-white/10 backdrop-blur-md border border-white/20"
        >
          <p className="text-xs text-gray-300 mt-1">
            Last Withdrawal:{" "}
            {lastWithdrawal
              ? lastWithdrawal.toLocaleString()
              : "No withdrawals yet"}
            <br />
            Pending: ${pendingWithdrawal} | Total: ${totalWithdrawn}
          </p>
        </StatCard>
      </div>

            {/* Info + Crypto Section */}
      <div className="grid grid-cols-1 md:flex md:gap-6">
        {/* User Info */}
        <div className="flex-1">
          <UserInfoCard
            user={{
              twoFA: true,
              signupDate: "2024-08-12",
              lastLogin: "2025-09-01 15:00",
              ipAddress: "192.168.1.1",
              os: "Windows 11",
              browser: "Chrome",
            }}
          />
        </div>

        {/* Crypto Table */}
        <div className="flex-1 mt-6 md:mt-0">
          <CryptoDashTable />
        </div>
      </div>

      {/* Active Deposits List */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">Active Deposits</h3>
        {activeDeposits.length === 0 ? (
          <p className="text-gray-400">No active deposits yet.</p>
        ) : (
          <ul className="divide-y divide-gray-700">
            {activeDeposits.map((d, i) => {
              const now = Date.now();
              const elapsedDays = Math.floor(
                (now - d.startDate) / (1000 * 60 * 60 * 24)
              );
              const remainingDays = Math.max(d.duration - elapsedDays, 0);

              return (
                <li key={i} className="py-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-semibold">{d.plan}</span>
                    <span className="text-gray-400">${d.amount}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>Daily Rate: {d.percentage}%</span>
                    <span>{remainingDays} days remaining</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Referral */}
      <ReferralCard />

      {/* 🔗 Placeholder for Backend Integration */}
      {/* 
        TODO: 
        - Replace user info with real data from backend.
        - Replace deposits & withdrawals with DB queries.
        - Calculate pending & total withdrawals from backend.
        - Admin approval process for withdrawals.
        - Add transaction history & notifications.
      */}
    </div>
  );
};

export default DashboardHome;
