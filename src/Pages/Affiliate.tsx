import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import affiliateHero from "../assets/AffiliateBgFortivia.jpg"; // replace with your affiliate hero image

// 🔥 Reusable fadeInUp variant that supports index-based delays
import type { Variants } from "framer-motion";
import { useNavigate } from "react-router-dom";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};


const Affiliate = () => {
  const navigate = useNavigate();
  const handleSignup = () => {
    navigate("/signup");
  }
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] px-4 sm:px-6 lg:px-8 bg-fixed bg-center bg-cover bg-no-repeat text-white flex items-center"
        style={{ backgroundImage: `url(${affiliateHero})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

        <div className="relative w-full text-center z-10">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="bg-gradient-to-br from-white via-blue-200 to-blue-500 bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 italic"
          >
            Fortivia Affiliate Program
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Earn generous commissions by inviting others to invest with{" "}
            <span className="font-semibold text-white">Fortivia Capital</span>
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
            custom={0}
            className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-300 via-blue-300 to-teal-400 bg-clip-text text-transparent"
          >
            Share. Earn. Grow.
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="text-lg leading-relaxed max-w-3xl mx-auto"
          >
            Unlock a world of opportunity with the{" "}
            <span className="font-semibold">Fortivia Affiliate Program</span>.
            By introducing others to our trusted investment platform, you can
            create a steady stream of passive income while empowering your
            network to grow financially.
            <br /> <br />
            Our multi-level referral system ensures that your efforts keep
            rewarding you:
            <span className="block mt-4 text-xl font-bold text-green-300">
              5% on First Generation • 3% on Second Generation • 1.5% on Third
              Generation
            </span>
            <br />
            Whether you’re an influencer, blogger, or simply passionate about
            smart investing, this is your chance to build long-term wealth by
            helping others succeed.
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
          custom={0}
          className="text-3xl font-bold text-center mb-12 text-gray-800"
        >
          Why Join Our Affiliate Program?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "High Commissions",
            "Fast & Transparent Payouts",
            "Dedicated 24/7 Support",
          ].map((title, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={i + 1}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {title === "High Commissions" &&
                  "Maximize your earnings with 5% on direct referrals, 3% on second generation, and 1.5% on third."}
                {title === "Fast & Transparent Payouts" &&
                  "Track commissions in real time with swift payouts and zero hidden fees."}
                {title === "Dedicated 24/7 Support" &&
                  "Our expert support team is here round-the-clock to help you succeed."}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="text-3xl font-bold mb-12 text-gray-800"
          >
            How It Works
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {["Sign Up", "Share", "Earn"].map((step, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                custom={i + 1}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-md p-8 hover:scale-105 hover:shadow-2xl transition"
              >
                <div className="text-4xl font-extrabold text-green-600 mb-4">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{step}</h3>
                <p className="text-gray-600">
                  {step === "Sign Up" &&
                    "Join and get your unique referral link instantly."}
                  {step === "Share" &&
                    "Promote Fortivia Capital with your link."}
                  {step === "Earn" &&
                    "Get commissions for every user who invests through your link."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Proof Section */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="text-3xl font-bold text-gray-800 mb-12"
        >
          Trusted by Affiliates Worldwide
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { end: 15000, label: "Active Affiliates", suffix: "+" },
            { end: 5000000, label: "Total Payouts", prefix: "$" },
            { end: 120, label: "Countries Reached", suffix: "+" },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={i + 1}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h3 className="text-4xl font-bold text-green-600">
                <CountUp
                  start={0}
                  end={item.end}
                  duration={2.5}
                  separator=","
                  prefix={item.prefix || ""}
                  suffix={item.suffix || ""}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </h3>
              <p className="text-gray-600 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Resources Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 py-20 text-white text-center">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="text-3xl md:text-4xl font-extrabold mb-6 bg-gradient-to-r from-green-400 to-teal-300 bg-clip-text text-transparent"
        >
          Get Everything You Need to Succeed
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-12 text-gray-300 leading-relaxed"
        >
          As a <span className="font-semibold text-green-400">Fortivia Affiliate</span>, you’ll unlock exclusive marketing resources tailored to help you grow faster.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {["Banners & Ads", "Social Media Kits", "Performance Dashboard"].map(
            (item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                custom={i + 2}
                viewport={{ once: true }}
                className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-400/30 to-teal-400/30 blur-xl opacity-30" />
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold text-green-300">{item}</h3>
                  <p className="text-gray-300 mt-3 text-sm leading-relaxed">
                    {item === "Banners & Ads" &&
                      "Ready-made creatives to boost conversions."}
                    {item === "Social Media Kits" &&
                      "Engaging content packs designed for socials."}
                    {item === "Performance Dashboard" &&
                      "Track clicks, signups, and commissions in real time."}
                  </p>
                </div>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="text-3xl font-bold text-center mb-12 text-gray-800"
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-6 max-w-3xl mx-auto">
          {[
            {
              q: "How do I receive my payouts?",
              a: "All commissions are paid directly to your Fortivia account balance for instant withdrawal.",
            },
            {
              q: "Is there a cost to join?",
              a: "No, joining the Fortivia Affiliate Program is completely free.",
            },
            {
              q: "How long does tracking last?",
              a: "We use advanced tracking with 30-day cookies.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={i + 1}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <h3 className="font-semibold text-gray-800 mb-2">{item.q}</h3>
              <p className="text-gray-600">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 py-20 text-center text-white">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="text-3xl md:text-4xl font-extrabold mb-6 bg-gradient-to-r from-green-400 via-teal-300 to-blue-400 bg-clip-text text-transparent"
        >
          Ready to Start Earning?
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
          viewport={{ once: true }}
          className="text-lg max-w-2xl mx-auto mb-8 text-gray-300 leading-relaxed"
        >
          Take the first step toward building passive income. Join the{" "}
          <span className="font-semibold text-green-400">
            Fortivia Affiliate Program
          </span>{" "}
          today.
        </motion.p>

        <motion.button
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-400 to-teal-400 text-gray-900 font-semibold px-10 py-4 rounded-full shadow-lg cursor-pointer hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition transform hover:scale-105"
          onClick={handleSignup}
        >
          Join Now
        </motion.button>
      </section>
    </div>
  );
};

export default Affiliate;
