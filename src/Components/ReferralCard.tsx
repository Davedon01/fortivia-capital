// src/components/ReferralCard.tsx
import React from "react";

const ReferralCard: React.FC = () => {
  const referralLink = "https://fortivia.com/signup?ref=yourUsername";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    alert("Referral link copied!");
  };

  return (
    <div className="bg-transparent p-6 rounded-xl shadow flex items-center justify-between">
      <div>
        <p className="text-gray-300 text-sm">Your Referral Link</p>
        <p className="text-white font-semibold">{referralLink}</p>
      </div>
      <button
        onClick={copyToClipboard}
        className="px-4 py-2 bg-teal-400 text-white rounded-lg hover:bg-teal-500 transition"
      >
        Copy
      </button>
    </div>
  );
};

export default ReferralCard;
