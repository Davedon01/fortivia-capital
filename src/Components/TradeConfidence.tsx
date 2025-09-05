import React from "react";
import { motion } from "framer-motion";
import bg from "../assets/hero-part.mp4";
import { Bitcoin, ChartNoAxesCombined } from "lucide-react";

const TradeConfidence = () => {
  return (
    <section className="relative py-16 px-6 md:px-16 overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover -z-10"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={bg} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 to-gray-800/80 -z-10"></div>

      {/* Content Grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        {/* LEFT SIDE: Floating Circles */}
        <div className="relative w-[280px] sm:w-[400px] md:w-[500px] h-[280px] sm:h-[400px] md:h-[500px] mx-auto">
          <style>
            {`
              @keyframes float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-15px); }
              }
              @keyframes moveAround {
                0% { transform: translate(0, 0); }
                25% { transform: translate(15px, -10px); }
                50% { transform: translate(0, -20px); }
                75% { transform: translate(-15px, -10px); }
                100% { transform: translate(0, 0); }
              }
              .animate-float {
                animation: float 3s ease-in-out infinite;
              }
              .animate-moveAround {
                animation: moveAround 6s ease-in-out infinite;
              }
            `}
          </style>

          {/* ETH */}
          <div className="absolute top-6 left-8 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-black flex items-center justify-center text-white text-lg sm:text-2xl shadow-lg animate-float">
            ETH
          </div>

          {/* BNB */}
          <div className="absolute top-28 left-40 sm:top-40 sm:left-72 w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-[#f0ddbc] flex items-center justify-center text-black text-sm sm:text-2xl font-bold shadow-lg animate-moveAround">
            BNB
          </div>

          {/* BTC */}
          <div className="absolute top-44 left-16 sm:top-72 sm:left-24 w-28 h-28 sm:w-48 sm:h-48 rounded-full bg-[#696055] flex items-center justify-center text-white text-2xl sm:text-6xl shadow-lg animate-float">
            BTC
          </div>

          {/* USDT */}
          <div className="absolute top-32 left-4 sm:top-44 sm:left-0 w-16 h-16 sm:w-28 sm:h-28 rounded-full bg-[#26A17B] flex items-center justify-center text-white text-xs sm:text-lg font-bold shadow-lg animate-float">
            USDT
          </div>

          {/* Decorative Circles */}
          <div className="absolute top-16 left-1/2 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-green-500 shadow-lg animate-float"></div>
          <div className="absolute bottom-8 right-10 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-sky-400 shadow-lg animate-moveAround"></div>
          <div className="absolute top-20 left-1/3 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-[#d1b072] shadow-lg animate-float"></div>
        </div>

        {/* RIGHT SIDE: Text and Cards */}
        <div className="relative z-10 text-white text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
          >
            Trade with <span className="text-[#E5C07B] underline">confidence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-gray-200 mb-8 text-sm sm:text-base md:text-lg"
          >
            Managed portfolios are built by experts to target sustainable,
            long-term results and the highest returns for your risk level.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {/* Stocks & ETFs */}
            <div className="border rounded-lg p-4 sm:p-6 flex flex-col items-center shadow hover:shadow-lg transition bg-white/10 backdrop-blur-sm">
              <ChartNoAxesCombined className="text-2xl sm:text-4xl text-[#E5C07B] mb-3" />
              <h3 className="font-semibold text-sm sm:text-base">Stocks & ETFs</h3>
              <p className="text-[#E5C07B] text-xs sm:text-sm mt-2 cursor-pointer">
                Learn more
              </p>
            </div>

            {/* Cryptocurrencies */}
            <div className="border rounded-lg p-4 sm:p-6 flex flex-col items-center shadow hover:shadow-lg transition bg-white/10 backdrop-blur-sm">
              <Bitcoin className="text-2xl sm:text-4xl text-[#E5C07B] mb-3" />
              <h3 className="font-semibold text-sm sm:text-base">Cryptocurrencies</h3>
              <p className="text-[#E5C07B] text-xs sm:text-sm mt-2 cursor-pointer">
                Learn more
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TradeConfidence;
