// src/components/InfoCard.tsx
import React from "react";

interface InfoCardProps {
  label: string;
  value: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ label, value }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow hover:shadow-md transition">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-gray-800 font-semibold">{value}</p>
    </div>
  );
};

export default InfoCard;
