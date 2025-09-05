import React from "react";
import { motion } from "framer-motion";
import Button from "../Components/Button";
import img1 from "../assets/myFortiviaAbout.jpg"; // Replace with your Terms hero image
import { useNavigate } from "react-router-dom";

const TermsAndConditions = () => {
  const navigate = useNavigate();

  const handleSupport = () => {
    navigate("/contact"); // 👈 make sure you have this route in your Router
  };

  return (
    <section className="bg-gray-900 text-white">
      {/* Hero Section */}
      <section
        className="
          relative 
          h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] 
          px-4 sm:px-6 lg:px-8 
          bg-fixed bg-center bg-cover bg-no-repeat 
          text-white flex items-center
        "
        style={{ backgroundImage: `url(${img1})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

        {/* Content */}
        <div className="relative w-full text-center z-10">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="
              bg-gradient-to-br from-white via-blue-200 to-blue-500
              bg-clip-text text-transparent 
              text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
              font-bold mb-4 italic
            "
          >
            Terms & Conditions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Please read these terms carefully before using Fortivia Capital.
          </motion.p>
        </div>
      </section>

      {/* Terms Content */}
      <div className="max-w-6xl mx-auto py-16 px-6 space-y-12">
        {/* Section 1 */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-4"
          >
            1. Acceptance of Terms
          </motion.h2>
          <p className="text-gray-300 leading-relaxed">
            By accessing and using Fortivia Capital’s services, you agree to be
            bound by these Terms & Conditions and our Privacy Policy. If you do
            not agree, you should not use our platform.
          </p>
        </div>

        {/* Section 2 */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-4"
          >
            2. Eligibility
          </motion.h2>
          <p className="text-gray-300 leading-relaxed">
            You must be at least 18 years of age to use our services. By using
            Fortivia Capital, you confirm that you meet this requirement.
          </p>
        </div>

        {/* Section 3 */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-4"
          >
            3. Investments & Risks
          </motion.h2>
          <p className="text-gray-300 leading-relaxed">
            All investments involve risks, including the possible loss of
            capital. Fortivia Capital does not guarantee profits and advises all
            users to invest responsibly.
          </p>
        </div>

        {/* Section 4 */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-4"
          >
            4. User Responsibilities
          </motion.h2>
          <p className="text-gray-300 leading-relaxed">
            Users are responsible for maintaining the confidentiality of their
            accounts and for all activities under their login credentials.
          </p>
        </div>

        {/* Section 5 */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mb-4"
          >
            5. Amendments
          </motion.h2>
          <p className="text-gray-300 leading-relaxed">
            Fortivia Capital reserves the right to update these Terms &
            Conditions at any time. Updates will be posted on this page with the
            revised date.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center py-16 bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 rounded-2xl shadow-lg">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6 text-white"
        >
          Have Questions?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-gray-200 mb-8 text-sm sm:text-base"
        >
          If you have any questions regarding our Terms & Conditions, please
          reach out to our support team for assistance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button
            btnText="Contact Support"
            btnStyle="bg-[#00E396] hover:bg-[#00b87a] text-gray-900 font-bold px-10 py-4 rounded-xl text-lg transition-all shadow-lg hover:shadow-[0_0_25px_rgba(0,227,150,0.6)]"
            onClick={handleSupport}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TermsAndConditions;
