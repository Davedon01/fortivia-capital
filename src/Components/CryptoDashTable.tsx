// src/Components/CryptoTable.tsx
import React, { useEffect, useState } from "react";

interface Coin {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
}

const CryptoDashTable: React.FC = () => {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch live prices from CoinGecko
  const fetchData = async () => {
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,binancecoin,tether&order=market_cap_desc&sparkline=false&price_change_percentage=24h"
      );
      const data = await res.json();
      setCoins(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching crypto data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 1000); // refresh every second
    return () => clearInterval(interval);
  }, []);

  // Export to CSV
  const handleExportCSV = () => {
    const headers = ["Name", "Symbol", "Price (USD)", "24h Change (%)"];
    const rows = coins.map((coin) => [
      coin.name,
      coin.symbol.toUpperCase(),
      coin.current_price.toString(),
      coin.price_change_percentage_24h.toFixed(2) + "%",
    ]);

    const csvContent =
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "crypto_prices.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-transparent border border-gray-700 rounded-2xl p-6 shadow-lg backdrop-blur-md w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white">Live Crypto Market</h2>
        <button
          onClick={handleExportCSV}
          className="px-4 py-2 text-sm font-semibold rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition"
        >
          Export CSV
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-gray-300 text-sm md:text-base">
          <thead>
            <tr className="border-b border-gray-600">
              <th className="py-2 px-2">Name</th>
              <th className="py-2 px-2">Symbol</th>
              <th className="py-2 px-2">Price (USD)</th>
              <th className="py-2 px-2">24h Change</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-500">
                  Loading live prices...
                </td>
              </tr>
            ) : (
              coins.map((coin) => (
                <tr
                  key={coin.id}
                  className="border-b border-gray-700 last:border-none hover:bg-gray-800/50 transition"
                >
                  <td className="py-2 px-2">{coin.name}</td>
                  <td className="py-2 px-2 uppercase">{coin.symbol}</td>
                  <td className="py-2 px-2 font-semibold text-green-400">
                    ${coin.current_price.toLocaleString()}
                  </td>
                  <td
                    className={`py-2 px-2 font-semibold ${
                      coin.price_change_percentage_24h >= 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {coin.price_change_percentage_24h.toFixed(2)}%
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CryptoDashTable;
