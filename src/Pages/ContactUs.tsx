import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import supportHero from "../assets/Contactusbg.jpg"; // Replace with your hero image
import Button from "../Components/Button";

// Reusable fadeInUp variant
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" },
  }),
};

const supportOptions = [
  { name: "Email Support", description: "Send us an email and we’ll respond within 24 hours.", icon: "/icons/email.png", link: "mailto:support@fortivia.com" },
  { name: "Live Chat", description: "Chat live with our support team for instant help.", icon: "/icons/chat.png", link: "#" },
  { name: "Phone Support", description: "Call us directly for immediate assistance.", icon: "/icons/phone.png", link: "tel:+1234567890" },
  { name: "Knowledge Base", description: "Explore FAQs and guides for self-help.", icon: "/icons/faq.png", link: "#" },
];

const GetSupport = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] px-4 sm:px-6 lg:px-8 bg-fixed bg-center bg-cover bg-no-repeat text-white flex items-center"
        style={{ backgroundImage: `url(${supportHero})` }}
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
            Get Support
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-semibold text-gray-200"
          >
            Our team is here to help you 24/7. Choose your preferred support method or fill out the form below.
          </motion.p>
        </div>
      </section>

      {/* Support Options Section */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-gray-800"
        >
          How Can We Assist You?
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {supportOptions.map((option, i) => (
            <motion.a
              key={i}
              href={option.link}
              target={option.link.startsWith("http") ? "_blank" : undefined}
              rel={option.link.startsWith("http") ? "noopener noreferrer" : undefined}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={i}
              viewport={{ once: true }}
              className="flex flex-col items-center bg-white rounded-2xl shadow-lg p-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <img src={option.icon} alt={option.name} className="w-16 h-16 mb-4 object-contain" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">{option.name}</h3>
              <p className="text-gray-600 text-sm">{option.description}</p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* How to Reach Us Section */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-12 text-gray-800"
          >
            Steps to Get Help
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "Choose a Method", desc: "Select the support channel that suits you best from the options above." },
              { step: "Reach Out", desc: "Send a message, start a chat, or call us directly for assistance." },
              { step: "Get Resolution", desc: "Our expert team will provide a prompt solution to your issue." },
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

      {/* Contact Form Section with Gradient Blur */}
      <section className="py-20 max-w-4xl mx-auto px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/30 via-teal-400/30 to-blue-400/30 rounded-3xl blur-3xl opacity-30 pointer-events-none"></div>
        <div className="relative bg-white/90 backdrop-blur-md rounded-3xl shadow-lg p-10">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-800"
          >
            Contact Us
          </motion.h2>

          {formSubmitted && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="mb-6 text-center text-green-600 font-semibold text-lg"
            >
              Message submitted! We will get back to you as soon as possible.
            </motion.div>
          )}

          <motion.form
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="grid gap-6"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 h-40 resize-none"
              required
            ></textarea>
            {/* <button
              type="submit"
              className="bg-gradient-to-r from-green-400 to-teal-400 text-gray-900 font-semibold px-10 py-4 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition transform hover:scale-105"
            >
              Send Message
            </button> */}
            <Button 
              type="Submit"
              btnStyle="bg-gradient-to-r from-green-400 to-teal-400 text-gray-900 font-semibold px-10 py-4 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition transform hover:scale-105 cursor-pointer" btnText='Submit'/>
          </motion.form>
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
          Need Immediate Assistance?
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
          viewport={{ once: true }}
          className="text-lg max-w-2xl mx-auto mb-8 text-gray-300 leading-relaxed"
        >
          Contact our support team now. We’re here to help you solve any issues efficiently.
        </motion.p>
        <motion.button
          onClick={scrollToTop}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-400 to-teal-400 text-gray-900 font-semibold px-10 py-4 rounded-full shadow-lg cursor-pointer hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] transition transform hover:scale-105"
        >
          Contact Support
        </motion.button>
      </section>
    </div>
  );
};

export default GetSupport;
