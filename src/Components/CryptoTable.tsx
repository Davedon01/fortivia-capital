import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type CoinData = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  total_volume: number;
  price_change_percentage_24h: number;
};

const CryptoTable = () => {
  const [coins, setCoins] = useState<CoinData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_rank&per_page=10&page=1&sparkline=false"
      );
      const data = await res.json();
      setCoins(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <section className="bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 text-white py-10 px-4 sm:px-6 md:px-16">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-xl sm:text-2xl md:text-3xl font-bold mb-4"
      >
        Invest on{" "}
        <span className="text-[#2d5cc6] underline">Cryptocurrency Market</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-gray-200 mb-8 text-sm sm:text-base"
      >
        Invest in our diverse crypto offerings with transparent pricing and performance insights, updated every 10 seconds.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        viewport={{ once: true }}
        className="overflow-x-auto"
      >
        <table className="w-full border border-gray-700 rounded-lg text-xs sm:text-sm md:text-base">
          <thead>
            <tr className="bg-gray-800 text-gray-300">
              <th className="px-3 sm:px-4 py-2 text-left">Name</th>
              <th className="px-3 sm:px-4 py-2">Market Cap</th>
              <th className="px-3 sm:px-4 py-2">Price</th>
              <th className="px-3 sm:px-4 py-2">24h Volume</th>
              <th className="px-3 sm:px-4 py-2">% Change</th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <tr
                key={coin.id}
                className="border-b border-gray-700 hover:bg-gray-800 transition"
              >
                <td className="px-3 sm:px-4 py-2 flex items-center gap-2 whitespace-nowrap">
                  <img
                    src={coin.image}
                    alt={coin.symbol}
                    className="w-5 h-5 rounded-full"
                  />
                  <span className="font-medium">{coin.name}</span>
                  <span className="text-gray-400 text-[10px] sm:text-xs">
                    {coin.symbol.toUpperCase()}
                  </span>
                </td>
                <td className="px-3 sm:px-4 py-2">
                  ${coin.market_cap.toLocaleString()}
                </td>
                <td className="px-3 sm:px-4 py-2 font-semibold">
                  ${coin.current_price.toLocaleString()}
                </td>
                <td className="px-3 sm:px-4 py-2">
                  ${coin.total_volume.toLocaleString()}
                </td>
                <td
                  className={`px-3 sm:px-4 py-2 font-semibold ${
                    coin.price_change_percentage_24h >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
};

export default CryptoTable;
