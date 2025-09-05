import React from "react";
import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import cryptoHero from "../assets/CryptoBg.jpg"; // Replace with your crypto hero image
import InvestmentCard from "../Components/InvestmentPlan";
import InvestmentInfo from "../Components/InvestmentInfo";
import { useNavigate } from "react-router-dom";

// Fade-in animation variant
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const Cryptocurrency = () => {
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate("/login");
  };
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] px-4 sm:px-6 lg:px-8 bg-fixed bg-center bg-cover bg-no-repeat flex items-center text-white"
        style={{ backgroundImage: `url(${cryptoHero})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

        <div className="relative w-full text-center z-10">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="bg-gradient-to-br from-white via-blue-200 to-blue-500 bg-clip-text text-transparent text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 italic"
          >
            Cryptocurrency Investments
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Explore the world of digital assets with{" "}
            <span className="font-bold text-white">Fortivia Capital</span> – the
            platform that empowers you to earn through smart cryptocurrency
            investments.
          </motion.p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-300 via-blue-300 to-teal-400 bg-clip-text text-transparent"
          >
            Why Invest in Cryptocurrency?
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="text-lg leading-relaxed max-w-3xl mx-auto"
          >
            Cryptocurrencies are transforming global finance, providing
            opportunities for significant short-term gains. With Fortivia
            Capital, you can participate in crypto investments confidently,
            supported by a secure, user-friendly platform and expert insights.{" "}
            <br />
            <br />
            By diversifying your portfolio into digital assets, you can harness
            the volatility of the market to your advantage while keeping control
            over your investments.
          </motion.p>
        </div>
      </section>

      {/* Investment Plan Section */}
      <section className="py-16 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Investment Card */}
          <div className="w-full lg:w-1/2 animate-fadeInLeft">
            <InvestmentCard
              rate="1.5%"
              duration="Daily For 5 Days"
              title="Digital-asset Plan"
              min="$100"
              max="Unlimited"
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
      <section className="py-16 max-w-6xl mx-auto px-6">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12 text-gray-800"
        >
          Benefits of Short-Term Crypto Investments
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "High Liquidity",
              desc: "Quickly buy and sell assets for fast returns without long lock-ins.",
            },
            {
              title: "Diversified Portfolio",
              desc: "Invest across top cryptocurrencies to balance risk and reward.",
            },
            {
              title: "Expert Guidance",
              desc: "Leverage Fortivia Capital’s insights to make informed decisions.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={i}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 py-20 text-center text-white">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-6 bg-gradient-to-r from-green-400 via-teal-300 to-blue-400 bg-clip-text text-transparent"
        >
          Ready to Invest in Cryptocurrency?
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
          viewport={{ once: true }}
          className="text-lg max-w-2xl mx-auto mb-8 text-gray-300 leading-relaxed"
        >
          Take control of your crypto journey. Start investing today with{" "}
          <span className="font-semibold text-green-400">Fortivia Capital</span>{" "}
          and unlock your potential for short-term gains.
        </motion.p>

        <motion.button
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-400 to-teal-400 text-gray-900 font-semibold px-10 py-4 rounded-full shadow-lg cursor-pointer hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition transform hover:scale-105"
          onClick={handleLogin}
        >
          Start Investing
        </motion.button>
      </section>
    </div>
  );
};

export default Cryptocurrency;
