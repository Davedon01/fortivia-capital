import React, { useState, useEffect } from "react";

interface StatCardProps {
  title: string;
  prefix?: string;
  value: string;
  icon: React.ReactNode;
    className?: string;
  children?: React.ReactNode; // ✅ Allow children

}

const StatCard: React.FC<StatCardProps> = ({ title, prefix = "$" }) => {
  const [value, setValue] = useState(1000);

  useEffect(() => {
    const interval = setInterval(() => {
      setValue((prev) => prev + Math.floor(Math.random() * 20)); // simulate growth
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-transparent border border-gray-200 rounded-xl shadow p-6 text-center">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-2xl font-bold">{prefix}{value}</p>
    </div>
  );
};

export default StatCard;
