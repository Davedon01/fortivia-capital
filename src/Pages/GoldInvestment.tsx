import React from "react";
import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import goldHero from "../assets/Goldbg.jpg"; // Replace with your gold hero image
import InvestmentInfo from "../Components/InvestmentInfo";
import InvestmentCard from "../Components/InvestmentPlan";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const GoldInvestment = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] px-4 sm:px-6 lg:px-8 bg-fixed bg-center bg-cover flex items-center text-white"
        style={{ backgroundImage: `url(${goldHero})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

        <div className="relative w-full text-center z-10">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-yellow-400 via-yellow-300 to-yellow-200 bg-clip-text text-transparent text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 italic"
          >
            Gold Investment
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Invest in gold with <span className="font-bold text-yellow-300">Fortivia Capital</span> and secure your wealth with a stable and high-value asset. Gold trading allows you to benefit from both short-term price movements and long-term stability.
          </motion.p>
        </div>
      </section>

      {/* Informative Section */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12 text-gray-800"
        >
          Why Trade Gold?
        </motion.h2>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8 text-gray-700 text-justify"
        >
          <p>
            Surprisingly as it might be, anyone can invest in the gold market to make a profit. Online trading platforms allow individuals to use their savings to speculate on rising or falling gold prices. Simply choose your trading method between the CFDs offered by brokers, which are designed even for beginners. Fortivia Capital provides clear guidance on how to invest in gold and maximize your returns.
          </p>

          <p>
            <strong>CFDs for investing in gold:</strong> CFDs, or Contracts for Difference, are online tools that let you speculate on the price of gold per ounce. With just a few clicks, you can take buy or sell positions on the gold market. Your profit corresponds to the difference between the opening and closing prices in proportion to your investment, and losses work similarly. CFDs offer advantages such as ease of use, leverage to increase potential gains, and a variety of orders to manage risks effectively.
          </p>

          <p>
            <strong>Benefits of investing in gold:</strong> Gold is a highly liquid and globally recognized asset. It allows you to diversify your portfolio and hedge against inflation or economic instability. Unlike many other investments, gold retains intrinsic value and can generate profits through both short-term trading and long-term holding.
          </p>

          <p>
            <strong>Investment strategies:</strong> Depending on your goals, you can choose long-term gold holding for wealth preservation or short-term CFD trading for daily profits. Our platform provides all the tools and insights you need, including market charts, analysis techniques, and strategic advice to make informed trading decisions.
          </p>

          <p>
            <strong>Speculate online:</strong> Trading gold online is straightforward with Fortivia Capital. You can monitor price movements, analyze global economic factors, and make strategic decisions in real time. Understanding gold market fundamentals, including supply, demand, and geopolitical influences, can help you anticipate price trends and maximize returns.
          </p>

          <p>
            <strong>Choosing a platform:</strong> Numerous online platforms allow you to trade gold, but it is crucial to choose one that offers low spreads, high-quality tools, and excellent support. Fortivia Capital is designed to provide a secure, transparent, and professional trading environment for all levels of investors.
          </p>
        </motion.div>
      </section>

       {/* Investment Plan Section */}
      <section className="py-16 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300">
  <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
    {/* Investment Card */}
    <div className="w-full lg:w-1/2 animate-fadeInLeft">
      <InvestmentCard
        rate="2.3%"
        duration="Daily For 5 Days"
        title="Goldn Plan"
        min="$300"
        max="$50,000"
        withdrawal="Instant Withdrawal"
        bonus="5% Referral Bonus"
        buttonText="SIGN UP"
      />
    </div>

    {/* Investment Info */}
    <div className="w-full lg:w-1/2 animate-fadeInRight">
      <InvestmentInfo />
    </div>
  </div>
</section>


      {/* Benefits Section */}
      <section className="bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 py-20">
  <div className="max-w-6xl mx-auto px-6 text-center text-gray-900">
    <motion.h2
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
    >
      Advantages of Short-Term Gold Investments
    </motion.h2>

    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid md:grid-cols-3 gap-8 mt-8"
    >
      {[
        { title: "Stable Asset", desc: "Gold retains value even in volatile markets." },
        { title: "High Liquidity", desc: "Easily buy and sell gold to take advantage of market movements." },
        { title: "Diversification", desc: "Reduce risks by adding gold to your investment portfolio." },
      ].map((item, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl p-8 text-center transform transition duration-300 hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.2),0_0_30px_rgba(0,200,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25),0_0_50px_rgba(0,200,255,0.15)]"
        >
          <h3 className="text-xl font-bold mb-4">{item.title}</h3>
          <p className="text-gray-700">{item.desc}</p>
        </div>
      ))}
    </motion.div>
  </div>
</section>

    </div>
  );
};

export default GoldInvestment;
