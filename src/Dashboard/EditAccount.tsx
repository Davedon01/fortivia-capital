// src/pages/EditAccount.tsx
import React, { useState } from "react";

interface UserData {
  username: string;
  regDate: string;
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  paymentAccounts: {
    btc: string;
    eth: string;
    usdt: string;
    bnb: string;
  };
}

const EditAccount: React.FC = () => {
  const [user, setUser] = useState<UserData>({
    username: "JohnDoe",
    regDate: "2024-08-12",
    fullName: "John Doe",
    email: "johndoe@example.com",
    password: "",
    confirmPassword: "",
    paymentAccounts: {
      btc: "",
      eth: "",
      usdt: "",
      bnb: "",
    },
  });

  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    section?: keyof UserData["paymentAccounts"]
  ) => {
    const { name, value } = e.target;

    if (section) {
      setUser((prev) => ({
        ...prev,
        paymentAccounts: { ...prev.paymentAccounts, [section]: value },
      }));
    } else {
      setUser((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // ✅ Frontend validations
    if (!user.fullName.trim() || !user.email.trim()) {
      setMessage({ type: "error", text: "Full Name and Email are required!" });
      return;
    }

    if (user.password !== user.confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match!" });
      return;
    }

    if (
      !user.paymentAccounts.btc &&
      !user.paymentAccounts.eth &&
      !user.paymentAccounts.usdt &&
      !user.paymentAccounts.bnb
    ) {
      setMessage({ type: "error", text: "At least one payment account must be provided!" });
      return;
    }

    try {
      setLoading(true);

      // 🔗 Backend call placeholder
      // const res = await fetch("/api/update-account", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(user),
      // });

      console.log("Updated User Data:", user);

      // Simulate backend response
      setTimeout(() => {
        setMessage({ type: "success", text: "Changes updated successfully ✅" });
        setLoading(false);
      }, 1500);
    } catch (error) {
      setMessage({ type: "error", text: "Something went wrong. Try again." });
      setLoading(false);
    }

    // Auto-hide after 4s
    setTimeout(() => setMessage(null), 4000);
  };

  const passwordMismatch =
    user.password && user.confirmPassword && user.password !== user.confirmPassword;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      {/* Top Section */}
      <div className="relative z-0 bg-gradient-to-r from-teal-500 to-gray-700 p-8 flex flex-col md:flex-row items-center md:items-end gap-6 overflow-hidden">
        <img
          src="https://via.placeholder.com/100"
          alt="User Avatar"
          className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
        />
        <div>
          <h1 className="text-2xl font-bold">{user.username}</h1>
          <p className="text-sm text-gray-100">Manage your account settings</p>
        </div>
      </div>

      {/* Forms */}
      <form
        onSubmit={handleSubmit}
        className="max-w-5xl mx-auto p-6 md:p-10 space-y-10"
      >
        {/* Personal Info */}
        <section className="bg-transparent border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-teal-400">
            Personal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-1">Username</label>
              <input
                type="text"
                name="username"
                value={user.username}
                disabled
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Registration Date</label>
              <input
                type="text"
                value={user.regDate}
                disabled
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={user.fullName}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Set Password</label>
              <input
                type="password"
                name="password"
                value={user.password}
                onChange={handleChange}
                className={`w-full px-3 py-2 rounded-lg bg-gray-800 border ${
                  passwordMismatch ? "border-red-500" : "border-gray-700"
                } text-gray-300`}
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={user.confirmPassword}
                onChange={handleChange}
                className={`w-full px-3 py-2 rounded-lg bg-gray-800 border ${
                  passwordMismatch ? "border-red-500" : "border-gray-700"
                } text-gray-300`}
              />
              {passwordMismatch && (
                <p className="text-red-500 text-xs mt-1">Passwords do not match</p>
              )}
            </div>
          </div>
        </section>

        {/* Payment Accounts */}
        <section className="bg-transparent border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-teal-400">
            Payment Accounts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(user.paymentAccounts).map(([coin, value]) => (
              <div key={coin}>
                <label className="block text-sm mb-1 capitalize">
                  {coin.toUpperCase()}
                </label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) =>
                    handleChange(e, coin as keyof UserData["paymentAccounts"])
                  }
                  placeholder={`Enter your ${coin.toUpperCase()} address`}
                  className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-300"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-2 rounded-lg text-white font-semibold shadow flex items-center justify-center ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-teal-500 hover:bg-teal-600"
            }`}
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>

        {/* ✅ Feedback message */}
        {message && (
          <div
            className={`mt-4 p-3 rounded-lg text-sm font-medium ${
              message.type === "success"
                ? "bg-green-600 text-white"
                : "bg-red-600 text-white"
            }`}
          >
            {message.text}
          </div>
        )}
      </form>

      {/* 🔗 Backend integration note */}
      <div className="max-w-5xl mx-auto mt-4 text-xs text-gray-500 italic">
        {/* Backend: Fetch user details & update on form submit */}
      </div>
    </div>
  );
};

export default EditAccount;
