import React from "react";
import { motion } from "framer-motion";
import Button from "../Components/Button";
import img1 from "../assets/myFortiviaAbout.jpg"; // Add your hero image in assets
import FeaturedServices from "../Components/FeatueredServices";
import { useNavigate } from "react-router-dom";

const About = () => {

  const navigate = useNavigate();
 const handleSignup = () => {
  navigate('/signup')
 }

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
            About Fortivia Capital
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Building smarter financial solutions for tomorrow’s investors.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <div className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl font-semibold mb-4"
          >
            Our Story
          </motion.h2>
          <p className="text-gray-300 leading-relaxed">
            Fortivia Capital was built on the belief that financial growth
            should be accessible, transparent, and sustainable. From day one,
            our mission has been to give investors the confidence and tools they
            need to succeed in the fast-moving world of digital assets and
            modern finance.
            <br />
            <br />
            What started as a vision shared by a small group of financial
            experts and blockchain innovators has grown into a trusted
            investment platform serving clients worldwide. We combine
            cutting-edge technology with disciplined strategies to deliver
            consistent results while keeping integrity at the core of everything
            we do.
            <br />
            <br />
            At Fortivia, we don’t just manage investments—we build lasting
            partnerships. Every plan we create is designed with one goal in
            mind: helping our clients achieve financial freedom with confidence
            and peace of mind.
          </p>
        </div>

        {/* Image with hover animation */}
        <div className="relative group rounded-lg overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a"
            alt="Team working"
            className="rounded-lg cursor-pointer transform transition-transform duration-500 ease-in-out group-hover:scale-105"
          />

          {/* Light overlay */}
          <div
            className="absolute inset-0 
               bg-gradient-to-b from-gray-800/60 to-gray-600/90 
               rounded-lg transform -translate-y-full 
               group-hover:translate-y-0 
               transition-transform duration-500 ease-in-out 
               flex items-center justify-center cursor-pointer"
          >
            <p className="text-white text-lg font-semibold drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">
              Fortivia Capital
            </p>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-gray-800 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl font-semibold mb-10"
          >
            Our Core Values
          </motion.h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Innovation */}
            <div className="bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-[0_0_25px_rgba(79,209,197,0.6)] transition duration-500">
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-400">
                At Fortivia Capital, we embrace cutting-edge financial
                technologies and data-driven strategies to create smarter,
                faster, and more secure investment opportunities for our clients.
              </p>
            </div>

            {/* Integrity */}
            <div className="bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition duration-500">
              <h3 className="text-xl font-semibold mb-3">Integrity</h3>
              <p className="text-gray-400">
                Trust is the foundation of everything we do. We operate with
                complete transparency, ensuring that every decision we make
                serves the best interest of our investors.
              </p>
            </div>

            {/* Excellence */}
            <div className="bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-[0_0_25px_rgba(45,92,198,0.6)] transition duration-500">
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-gray-400">
                We set the bar high—delivering consistent results through
                precision, expertise, and a relentless commitment to helping our
                clients achieve lasting financial growth.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Service */}
      <FeaturedServices />

      {/* Call to Action */}
      <div className="text-center py-16 bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 rounded-2xl shadow-lg">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6 text-white"
        >
          Ready to grow with us?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-gray-200 mb-8 text-sm sm:text-base"
        >
          At Fortivia Capital, we don’t just create opportunities — we build
          lasting wealth. Join thousands of investors already taking advantage
          of our crypto, real estate, gold mining, and loan services. Your
          financial freedom starts with a single step.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button
            btnText="Open an Account"
           btnStyle="bg-white hover:bg-gray-100 text-gray-900 font-bold px-10 py-4 rounded-xl text-lg transition-all transform hover:scale-105 shadow-lg cursor-pointer hover:shadow-[0_0_25px_rgba(255,255,255,0.8)]"
            onClick={handleSignup}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
