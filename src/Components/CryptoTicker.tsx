import { useState, useEffect } from "react";

const cryptoList = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "tether", symbol: "USDT", name: "Tether USD" },
  { id: "ripple", symbol: "XRP", name: "XRP" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin" },
  { id: "binancecoin", symbol: "BNB", name: "BNB" },
  { id: "axie-infinity", symbol: "AXS", name: "Axie Infinity" },
  { id: "terra-luna", symbol: "LUNA", name: "Luna Classic" },
];

const CryptoTicker = () => {
  const [displayData, setDisplayData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch live prices
  const fetchData = async () => {
    try {
      const ids = cryptoList.map((c) => c.id).join(",");
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
      );
      const data = await res.json();

      const updated = cryptoList.map((c) => {
        const price = data[c.id]?.usd || 0;
        const change = data[c.id]?.usd_24h_change || 0;
        return {
          ...c,
          price: `$${price.toLocaleString()}`,
          change: `${change.toFixed(2)}%`,
          changeClass: change >= 0 ? "text-green-500" : "text-red-500",
        };
      });
      setDisplayData(updated);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching crypto data:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 text-white py-3 overflow-hidden relative">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .marquee {
            display: flex;
            white-space: nowrap;
            animation: marquee 25s linear infinite;
          }
          .shimmer {
            background: linear-gradient(
              90deg,
              rgba(255,255,255,0.1) 25%,
              rgba(255,255,255,0.2) 50%,
              rgba(255,255,255,0.1) 75%
            );
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
          }
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `}
      </style>

      {loading ? (
        <div className="flex gap-8 px-8 animate-pulse">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full shimmer" />
              <div className="w-12 h-4 rounded shimmer" />
              <div className="w-20 h-4 rounded shimmer" />
              <div className="w-16 h-4 rounded shimmer" />
            </div>
          ))}
        </div>
      ) : (
        <div className="marquee">
          {[...displayData, ...displayData].map((crypto, index) => (
            <div
              key={`${crypto.symbol}-${index}`}
              className="inline-flex items-center mx-8 text-sm"
            >
              <img
                src={`https://assets.coincap.io/assets/icons/${crypto.symbol.toLowerCase()}@2x.png`}
                alt={crypto.symbol}
                className="w-5 h-5 mr-2"
                onError={(e) => {
                  e.currentTarget.src = `https://via.placeholder.com/20x20/666/fff?text=${crypto.symbol.charAt(0)}`;
                }}
              />
              <span className="font-semibold mr-2">{crypto.symbol}</span>
              <span className="text-gray-300 mr-2">{crypto.name}</span>
              <span className="font-bold mr-2">{crypto.price}</span>
              <span className={`font-semibold ${crypto.changeClass}`}>
                {crypto.change}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CryptoTicker;
