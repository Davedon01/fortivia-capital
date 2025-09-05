import React from "react";
import { motion } from "framer-motion";
import Button from "./Button"; // adjust the import path if needed
import { useNavigate } from "react-router-dom";

const StrategySection = () => {

  const navigate = useNavigate();
 const handleSignup = () => {
  navigate('/signup')
 }

  return (
    <section className="bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content with animation */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-[#C0C0C0] mb-6"
            >
              Smarter Strategies. Stronger Returns.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-gray-200 leading-relaxed mb-8 text-lg"
            >
              We don’t just manage wealth — we create opportunities.
              <br />
              Our seasoned experts design innovative financial solutions
              that maximize growth while minimizing risks.
              <br />
              With Fortivia Capital, your success is never left to chance.
            </motion.p>
          </div>

          {/* Button with slight animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end"
          >
            <Button
              btnText="Open an Account"
              btnStyle="bg-[#ffffff] hover:bg-gray-300 text-gray-800 px-10 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg"
              onClick={handleSignup}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StrategySection;
