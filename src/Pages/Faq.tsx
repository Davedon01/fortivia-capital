import React, { useState } from "react";
import faqHero from "../assets/FortivaFaq.jpg"; // replace with your FAQ hero image
import img from "../assets/FaqImage.jpg";

// Custom Accordion Component
const AccordionItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden shadow-sm animate-fadeInUp">
      {/* Question */}
      <button
        className="w-full flex justify-between items-center p-5 text-left text-lg font-semibold text-gray-800 hover:bg-gray-100 transition"
        onClick={() => setOpen(!open)}
      >
        {question}
        <span
          className={`transform transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {/* Answer */}
      <div
        className={`px-5 pb-4 text-gray-600 leading-relaxed transition-all duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        {answer}
      </div>
    </div>
  );
};

const FAQ = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="relative 
          h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] 
          px-4 sm:px-6 lg:px-8 
          bg-fixed bg-center bg-cover bg-no-repeat 
          text-white flex items-center justify-center text-center">
        <img
          src={faqHero}
          alt="FAQ Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fadeInUp">
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Get quick answers to the most common questions about{" "}
            <span className="font-semibold text-white">Fortivia Capital</span>.
          </p>
        </div>
      </section>

      {/* Faq intro  */}
      <section className="bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="overflow-hidden relative group rounded-2xl shadow-2xl">
            <img
              src={img}
              alt="Investments"
              className="rounded-2xl shadow-2xl w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover 
               transform transition-transform duration-700 ease-in-out hover:scale-105 hover:-translate-y-2"
            />

            {/* Light overlay */}
            <div
              className="absolute inset-0 
               bg-gradient-to-b from-gray-800/60 to-gray-600/90 
               rounded-lg transform -translate-y-full 
               group-hover:translate-y-0 
               transition-transform duration-500 ease-in-out 
               flex items-center justify-center"
            >
              <p className="text-white text-lg font-semibold drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">
                Fortivia Capital
              </p>
            </div>
          </div>

          {/* Text Section */}
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6 animate-fadeInUp">
              Frequently Asked Questions
            </h2>
            <p className="text-lg leading-relaxed mb-4 animate-fadeInUp delay-200">
              At <span className="font-semibold">Fortivia Capital</span>, we
              believe that clarity builds trust. That’s why we’ve created this
              FAQ page to give you straightforward answers about who we are,
              what we do, and how your investments work.
            </p>
            <p className="text-lg leading-relaxed animate-fadeInUp delay-400">
              Our investment strategies span across{" "}
              <span className="font-semibold">
                cryptocurrencies, real estate, gold, and loans
              </span>
              . Each area is carefully selected to provide both growth and
              security for your portfolio—whether you’re seeking high potential
              returns in digital assets, stability in real estate, or the
              timeless value of gold.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 animate-fadeInUp">
          Your Questions, Answered
        </h2>

        <div className="space-y-4">
          <AccordionItem
            question="What is Fortivia Capital?"
            answer="Fortivia Capital is a trusted crypto investment platform offering innovative investment plans designed to help investors grow their wealth in a secure and transparent environment."
          />
          <AccordionItem
            question="How do I open an account?"
            answer="Simply click on the 'Open an Account' button on the homepage, fill in your details, and verify your email. Once completed, you can fund your account and start investing immediately."
          />
          <AccordionItem
            question="Is my investment safe?"
            answer="Yes, we prioritize security by using top-tier encryption, regulated custody solutions, and compliance measures to safeguard your funds and personal information."
          />
          <AccordionItem
            question="Can I withdraw my profits anytime?"
            answer="Profits can be withdrawn according to the terms of your chosen investment plan. Your capital remains invested until the plan matures, ensuring maximum returns."
          />
          <AccordionItem
            question="How do I contact support?"
            answer="Our support team is available 24/7. You can reach us via live chat, email, or the 'Get Support' page on our website."
          />
        </div>
      </section>

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeInUp {
            animation: fadeInUp 1s ease-out forwards;
          }
          .delay-200 { animation-delay: 0.2s; }
          .delay-400 { animation-delay: 0.4s; }
        `}
      </style>
    </div>
  );
};

export default FAQ;
