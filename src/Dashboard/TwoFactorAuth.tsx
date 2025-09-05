import React, { useState } from "react";

const TwoFactorAuth: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(false); // backend should provide this
  const [code, setCode] = useState(""); // user input
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleToggle = () => {
    // 🔗 Backend: request enable/disable 2FA
    setIsEnabled(!isEnabled);
    setMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // 🔗 Backend: validate code here
      // Simulating API delay
      setTimeout(() => {
        if (code === "123456") {
          setIsEnabled(true);
          setMessage({
            type: "success",
            text: "Your 2FA security has been authenticated successfully ✅",
          });
        } else {
          setMessage({
            type: "error",
            text: "Invalid code ❌ Please try again.",
          });
        }
        setLoading(false);
      }, 1200);
    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong. Try again later.",
      });
      setLoading(false);
    }

    setTimeout(() => setMessage(null), 4000); // auto-hide message
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-teal-500 to-gray-700 p-8 flex flex-col md:flex-row items-center md:items-end gap-6">
        <img
          src="https://via.placeholder.com/100"
          alt="User Avatar"
          className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
        />
        <div>
          <h1 className="text-2xl font-bold">Two-Factor Authentication</h1>
          <p className="text-sm text-gray-100">Secure your account with 2FA</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto p-6 space-y-8">
        {/* Status Card */}
        <div className="bg-transparent border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-teal-400 mb-4">
            Status:{" "}
            <span
              className={`${
                isEnabled ? "text-green-400" : "text-red-400"
              } font-bold`}
            >
              {isEnabled ? "Enabled" : "Disabled"}
            </span>
          </h2>
          <button
            onClick={handleToggle}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              isEnabled
                ? "bg-red-500 hover:bg-red-600"
                : "bg-teal-500 hover:bg-teal-600"
            }`}
          >
            {isEnabled ? "Disable 2FA" : "Enable 2FA"}
          </button>
        </div>

        {/* QR Code Setup (only if enabling) */}
        {!isEnabled && (
          <div className="bg-transparent border border-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-teal-400 mb-4">
              Setup 2FA
            </h2>
            <p className="text-sm text-gray-400 mb-4">
              Scan the QR code below with your authenticator app.
            </p>

            {/* 🔗 Backend: Replace with QR code from server */}
            <div className="flex justify-center mb-4">
              <div className="w-40 h-40 bg-gray-700 flex items-center justify-center rounded-lg">
                <span className="text-gray-400 text-xs">
                  QR Code Placeholder
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-300"
              />
              <button
                type="submit"
                disabled={loading}
                className={`w-full px-6 py-2 rounded-lg text-white font-semibold shadow ${
                  loading
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-teal-500 hover:bg-teal-600"
                }`}
              >
                {loading ? "Verifying..." : "Verify & Enable"}
              </button>
            </form>

            {/* Feedback */}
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
          </div>
        )}

        {/* 🔗 Backend note */}
        <div className="text-xs text-gray-500 italic">
          {/* Backend:
              - GET 2FA status from server
              - If enabling: return QR code + secret
              - POST entered code for verification
              - Update status accordingly
          */}
        </div>
      </div>
    </div>
  );
};

export default TwoFactorAuth;
