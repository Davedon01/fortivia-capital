import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import cryptoHero from "../assets/Buycurrencybg.jpg"; // Replace with your hero image

// Reusable fadeInUp variant
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" },
  }),
};

// Array of crypto exchanges
const exchanges = [
  { name: "Binance", url: "https://www.binance.com/", logo: "/logos/binance.png" },
  { name: "Coinbase", url: "https://www.coinbase.com/", logo: "/logos/coinbase.png" },
  { name: "Kraken", url: "https://www.kraken.com/", logo: "/logos/kraken.png" },
  { name: "Bitstamp", url: "https://www.bitstamp.net/", logo: "/logos/bitstamp.png" },
  { name: "Gemini", url: "https://www.gemini.com/", logo: "/logos/gemini.png" },
  { name: "Huobi", url: "https://www.huobi.com/", logo: "/logos/huobi.png" },
    { name: "OKX", url: "https://www.okx.com/", logo: "/logos/okx.png" },
    { name: "KuCoin", url: "https://www.kucoin.com/", logo: "/logos/kucoin.png" },
    { name: "Bitfinex", url: "https://www.bitfinex.com/", logo: "/logos/bitfinex.png" },
    { name: "Bittrex", url: "https://www.bittrex.com/", logo: "/logos/bittrex.png" },
    { name: "Poloniex", url: "https://poloniex.com/", logo: "/logos/poloniex.png" },
    { name: "Crypto.com", url: "https://crypto.com/", logo: "/logos/crypto-com.png" },
    { name: "Bybit", url: "https://www.bybit.com/", logo: "/logos/bybit.png" },
];

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

const BuyDigitalAsset = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] px-4 sm:px-6 lg:px-8 bg-fixed bg-center bg-cover bg-no-repeat text-white flex items-center"
        style={{ backgroundImage: `url(${cryptoHero})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
        <div className="relative w-full text-center z-10">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white via-blue-200 to-blue-500 bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 italic"
          >
            Buy Digital Currency
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Discover the best exchanges to buy cryptocurrencies safely and quickly. Explore leading platforms where you can invest in Bitcoin, Ethereum, and many other digital assets.
          </motion.p>
        </div>
      </section>

      {/* Exchanges Section */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-gray-800"
        >
          Top Crypto Exchanges
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {exchanges.map((exchange, i) => (
            <motion.a
              key={i}
              href={exchange.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={i}
              viewport={{ once: true }}
              className="flex flex-col items-center bg-white rounded-2xl shadow-lg p-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <img src={exchange.logo} alt={exchange.name} className="w-20 h-20 mb-4 object-contain" />
              <h3 className="text-xl font-bold text-gray-800">{exchange.name}</h3>
            </motion.a>
          ))}
        </div>
      </section>

      {/* How to Buy Section */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-12 text-gray-800"
          >
            How to Buy Crypto
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "Create an Account", desc: "Sign up on your preferred crypto exchange and complete verification." },
              { step: "Deposit Funds", desc: "Add funds using bank transfer, credit card, or other supported methods." },
              { step: "Buy Your Crypto", desc: "Choose your cryptocurrency and complete the purchase." },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                custom={i}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-md p-8 hover:scale-105 hover:shadow-2xl transition"
              >
                <div className="text-4xl font-extrabold text-green-600 mb-4">{i + 1}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.step}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 py-20 text-center text-white">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-6 bg-gradient-to-r from-green-400 via-teal-300 to-blue-400 bg-clip-text text-transparent"
        >
          Start Buying Crypto Today
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
          viewport={{ once: true }}
          className="text-lg max-w-2xl mx-auto mb-8 text-gray-300 leading-relaxed"
        >
          Choose your exchange and begin your crypto journey securely and efficiently.
        </motion.p>
        <motion.button
          onClick={scrollToTop}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-400 to-teal-400 text-gray-900 font-semibold px-10 py-4 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition transform hover:scale-105"
        >
          Explore Exchanges
        </motion.button>
      </section>
    </div>
  );
};

export default BuyDigitalAsset;
