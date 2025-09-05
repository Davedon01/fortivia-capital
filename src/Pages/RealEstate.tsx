import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import realEstateHero from "../assets/Realestatebg.jpg"; // Replace with your hero image
import InvestmentInfo from "../Components/InvestmentInfo";
import InvestmentCard from "../Components/InvestmentPlan";
import { useNavigate } from "react-router-dom";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" as const },
  }),
};

const RealEstate = () => {
  const benefits = [
    {
      title: "Stable Returns",
      desc: "Real estate investments provide steady returns over time.",
    },
    {
      title: "Tangible Asset",
      desc: "Investing in property gives you a real, physical asset.",
    },
    {
      title: "Portfolio Diversification",
      desc: "Reduce risk by diversifying with property alongside other investments.",
    },
  ];

    const navigate = useNavigate();
  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] px-4 sm:px-6 lg:px-8 bg-fixed bg-center bg-cover bg-no-repeat flex items-center text-white"
        style={{ backgroundImage: `url(${realEstateHero})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
        <div className="relative w-full text-center z-10">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-r from-green-400 via-teal-300 to-blue-400 bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            Fortivia Real Estate Investments
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Unlock premium real estate opportunities with Fortivia Capital.
            Invest in high-value properties and benefit from long-term growth
            and stable income.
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
            Why Invest in Real Estate with Fortivia
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="text-lg leading-relaxed max-w-3xl mx-auto"
          >
            Real estate has long been a proven way to grow wealth. With Fortivia
            Capital, you gain access to prime properties, expert analysis, and
            innovative investment strategies designed to maximize your returns.
            Whether you're seeking short-term profits or long-term stability,
            real estate investment offers unmatched potential.
          </motion.p>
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
          Key Benefits of Real Estate Investment
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {benefits.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={i}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 text-center transform transition duration-300 hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.2),0_0_30px_rgba(0,200,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25),0_0_50px_rgba(0,200,255,0.15)]"
            >
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

       {/* Investment Plan Section */}
      <section className="py-16 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300">
  <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
    {/* Investment Card */}
    <div className="w-full lg:w-1/2 animate-fadeInLeft">
      <InvestmentCard
        rate="3%"
        duration="Daily For 5 Days"
        title="Real-Estate Plan"
        min="$1000"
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


      {/* Real Estate Details Section */}
      <section className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-500"
          >
            Real Estate Investments with Fortivia Capital
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-lg leading-relaxed max-w-3xl mx-auto mb-8 text-gray-200"
          >
            Real estate has long been recognized as one of the most stable and
            rewarding forms of investment. It provides tangible assets,
            consistent appreciation, and reliable rental income. At Fortivia
            Capital, we understand the enduring power of property ownership,
            which is why real estate plays a central role in our diverse
            portfolio of investment opportunities.
          </motion.p>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-lg leading-relaxed max-w-3xl mx-auto mb-8 text-gray-200"
          >
            Our real estate division specializes in acquiring, developing, and
            managing premium properties across major international markets. From
            luxury residential complexes and commercial office spaces to
            large-scale mixed developments, our strategy is designed to maximize
            value for both short-term and long-term investors.
          </motion.p>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-lg leading-relaxed max-w-3xl mx-auto text-gray-200"
          >
            Fortivia Capital currently owns and manages properties across
            multiple continents, including key markets in{" "}
            <span className="font-semibold text-green-400">Europe</span>,
            <span className="font-semibold text-blue-400">North America</span>,
            and
            <span className="font-semibold text-purple-400">Asia</span>. These
            regions offer strong economic growth, stable property demand, and
            world-class infrastructure, making them ideal for sustainable
            investment returns. By diversifying across these international
            markets, we ensure our clients benefit from consistent opportunities
            regardless of local fluctuations.
          </motion.p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-12 text-gray-800"
          >
            How It Works
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Explore Properties", "Invest & Manage", "Earn Returns"].map(
              (step, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  custom={i}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-md p-8 hover:scale-105 hover:shadow-2xl transition"
                >
                  <div className="text-4xl font-extrabold text-green-600 mb-4">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {step}
                  </h3>
                  <p className="text-gray-600">
                    {step === "Explore Properties" &&
                      "Browse our curated selection of high-value properties."}
                    {step === "Invest & Manage" &&
                      "Easily invest and monitor your real estate portfolio through Fortivia."}
                    {step === "Earn Returns" &&
                      "Receive consistent returns from rental income and property appreciation."}
                  </p>
                </motion.div>
              )
            )}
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
          Start Your Real Estate Journey Today
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
          viewport={{ once: true }}
          className="text-lg max-w-2xl mx-auto mb-8 text-gray-300 leading-relaxed"
        >
          Partner with Fortivia Capital to access premium real estate
          opportunities. Build your wealth with confidence and expertise.
        </motion.p>
        <motion.button
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-400 to-teal-400 text-gray-900 font-semibold px-10 py-4 rounded-full cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition transform hover:scale-105"
          onClick={handleLogin}
        >
          Invest Now
        </motion.button>
      </section>
    </div>
  );
};

export default RealEstate;
