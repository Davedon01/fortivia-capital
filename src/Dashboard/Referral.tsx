// src/pages/Referral.tsx
import React, { useEffect, useState } from "react";

interface ReferralUser {
  id: string;
  username: string;
  generation: 1 | 2 | 3;
  dateJoined: number;
  depositAmount?: number;
}

interface User {
  id: string;
  username: string;
  referralCode: string;
}

const Referral: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [referrals, setReferrals] = useState<ReferralUser[]>([]);
  const [copied, setCopied] = useState(false);
  const [showTree, setShowTree] = useState(false);

  const commissionRates: Record<ReferralUser["generation"], number> = {
    1: 5,
    2: 3,
    3: 1,
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);

    const storedRefs = JSON.parse(localStorage.getItem("referrals") || "[]");
    setReferrals(storedRefs);
  }, []);

  const referralLink = user
    ? `${window.location.origin}/register?ref=${user.referralCode}`
    : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const commissions = referrals.reduce((sum, r) => {
    if (!r.depositAmount) return sum;
    const rate = commissionRates[r.generation] || 0;
    return sum + (r.depositAmount * rate) / 100;
  }, 0);

  // ✅ Group referrals by generation
  const grouped = {
    gen1: referrals.filter((r) => r.generation === 1),
    gen2: referrals.filter((r) => r.generation === 2),
    gen3: referrals.filter((r) => r.generation === 3),
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">👥 Referral Program</h1>

      {/* ✅ Referral Link */}
      <div className="bg-gray-800 rounded-xl p-6 mb-6 shadow-lg">
        <h2 className="text-lg font-semibold mb-2">Your Referral Link</h2>
        <div className="bg-gray-700 p-3 rounded-lg flex justify-between items-center text-sm break-all">
          <span>{referralLink}</span>
          <button
            onClick={handleCopy}
            className="ml-3 cursor-pointer text-teal-400 underline"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* ✅ Commission Summary */}
      <div className="bg-gray-800 rounded-xl p-6 mb-6 shadow-lg">
        <h2 className="text-lg font-semibold mb-2">Commission Summary</h2>
        <p className="text-sm text-gray-300 mb-3">
          1st Gen: <span className="font-semibold text-white">5%</span> | 2nd
          Gen: <span className="font-semibold text-white">3%</span> | 3rd Gen:{" "}
          <span className="font-semibold text-white">1%</span>
        </p>
        <div className="flex justify-between text-sm">
          <span>Total Earned Commission:</span>
          <span className="font-semibold text-green-400">
            ${commissions.toFixed(2)}
          </span>
        </div>
      </div>

      {/* ✅ Referral Table */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Your Referrals</h2>
        {referrals.length === 0 ? (
          <p className="text-gray-400">No referrals yet.</p>
        ) : (
          <table className="min-w-full text-sm">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Username</th>
                <th className="px-4 py-3 text-left">Generation</th>
                <th className="px-4 py-3 text-left">Date Joined</th>
                <th className="px-4 py-3 text-left">Deposit</th>
                <th className="px-4 py-3 text-left">Commission</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {referrals.map((ref) => {
                const commission =
                  ref.depositAmount && commissionRates[ref.generation]
                    ? (ref.depositAmount *
                        commissionRates[ref.generation]) /
                      100
                    : 0;

                return (
                  <tr key={ref.id} className="hover:bg-gray-700 transition">
                    <td className="px-4 py-3">{ref.username}</td>
                    <td className="px-4 py-3">Gen {ref.generation}</td>
                    <td className="px-4 py-3">
                      {new Date(ref.dateJoined).toLocaleDateString()}{" "}
                      {new Date(ref.dateJoined).toLocaleTimeString()}
                    </td>
                    <td className="px-4 py-3">
                      {ref.depositAmount
                        ? `$${ref.depositAmount.toLocaleString()}`
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-green-400">
                      ${commission.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* ✅ Referral Tree View */}
      <div className="bg-gray-800 rounded-xl p-6 mt-6 shadow-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Referral Tree</h2>
          <button
            onClick={() => setShowTree((prev) => !prev)}
            className="text-sm cursor-pointer text-teal-400 underline"
          >
            {showTree ? "Hide" : "Show"}
          </button>
        </div>

        {showTree && (
          <div className="mt-4 space-y-4 text-sm">
            {/* Generation 1 */}
            <div>
              <h3 className="font-semibold mb-2">1st Generation (5%)</h3>
              {grouped.gen1.length === 0 ? (
                <p className="text-gray-400">No referrals in this generation.</p>
              ) : (
                <ul className="pl-4 border-l border-gray-600 space-y-2">
                  {grouped.gen1.map((r) => (
                    <li key={r.id}>
                      <span className="font-semibold">{r.username}</span> –{" "}
                      {new Date(r.dateJoined).toLocaleDateString()}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Generation 2 */}
            <div>
              <h3 className="font-semibold mb-2">2nd Generation (3%)</h3>
              {grouped.gen2.length === 0 ? (
                <p className="text-gray-400">No referrals in this generation.</p>
              ) : (
                <ul className="pl-4 border-l border-gray-600 space-y-2">
                  {grouped.gen2.map((r) => (
                    <li key={r.id}>
                      <span className="font-semibold">{r.username}</span> –{" "}
                      {new Date(r.dateJoined).toLocaleDateString()}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Generation 3 */}
            <div>
              <h3 className="font-semibold mb-2">3rd Generation (1%)</h3>
              {grouped.gen3.length === 0 ? (
                <p className="text-gray-400">No referrals in this generation.</p>
              ) : (
                <ul className="pl-4 border-l border-gray-600 space-y-2">
                  {grouped.gen3.map((r) => (
                    <li key={r.id}>
                      <span className="font-semibold">{r.username}</span> –{" "}
                      {new Date(r.dateJoined).toLocaleDateString()}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 🔗 Backend integration placeholder */}
      <p className="text-xs text-gray-500 mt-6">
        * Data is currently from <code>localStorage</code>. Replace with API:
        <code>/api/user</code>, <code>/api/referrals</code> when backend is ready.
      </p>
    </div>
  );
};

export default Referral;
