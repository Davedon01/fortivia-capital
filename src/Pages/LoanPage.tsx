import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import loanBg from "../assets/LoanBg.jpg"; // Replace with your loan page image
import { useNavigate } from "react-router-dom";
import Button from "../Components/Button";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }, // smooth easing
  },
};

export default function LoanPage() {
    const navigate = useNavigate();
  const handleClick = () => {
    navigate("/contact");
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-700 text-white">
      {/* Hero Section */}
      <section
        className="relative 
          h-[50vh] sm:h-[60vh] md:h-[64vh] lg:h-[72vh] 
          px-4 sm:px-6 lg:px-8 
          bg-fixed bg-center bg-cover bg-no-repeat 
          text-white flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${loanBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-gray-800/60 to-black/70"></div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="relative z-10 px-6"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 drop-shadow-lg">
            Flexible Loan Solutions with Fortivia Capital
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
            Empowering you with smart financing options to achieve your personal and business goals.
          </p>
        </motion.div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-500"
        >
          Why Choose Fortivia Capital Loans?
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto mb-10"
        >
          At Fortivia Capital, we believe financial support should be accessible, transparent,
          and tailored to your needs. Whether you’re looking to expand your business, invest
          in property, or cover unexpected expenses, our loan packages are designed to provide
          you with the capital you need—without unnecessary hurdles or hidden fees.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mt-10"
        >
          {[
            {
              title: "Quick Approval",
              desc: "Our streamlined process ensures you get access to funds faster, when you need them most.",
            },
            {
              title: "Flexible Terms",
              desc: "Choose repayment options that align with your income and goals for stress-free financing.",
            },
            {
              title: "Trusted Global Partner",
              desc: "With clients across Europe, America, and Asia, Fortivia Capital is a name you can rely on.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(100,200,255,0.6)] transform transition duration-300 hover:scale-105 p-8"
            >
              <h3 className="text-xl font-semibold mb-3 text-green-300 drop-shadow-sm">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12"
        >
          {/* <button className="px-8 py-3 rounded-2xl font-semibold bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg hover:shadow-[0_0_30px_rgba(100,200,255,0.8)] transform hover:scale-105 transition duration-300">
            Apply for a Loan Today
          </button> */}
          <Button
          btnText='Apply for a Loan Today' 
          btnStyle="px-8 py-3 rounded-2xl font-semibold bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg hover:shadow-[0_0_30px_rgba(100,200,255,0.8)] transform hover:scale-105 transition duration-300 cursor-pointer"
          onClick={handleClick}/>
        </motion.div>
      </section>

      {/* Loan Types Section */}
      <section className="py-20 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-green-400 to-purple-500"
          >
            Types of Loans We Offer
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Business Loans",
                desc: "Boost your company’s growth with capital tailored for expansion, operations, or new ventures.",
              },
              {
                title: "Personal Loans",
                desc: "Cover life’s unexpected costs with a transparent and flexible repayment structure.",
              },
              {
                title: "Real Estate Loans",
                desc: "Finance property investments with competitive rates and support from global experts.",
              },
            ].map((loan, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-[0_0_20px_rgba(200,200,255,0.5)] p-8 transition transform hover:scale-105"
              >
                <h3 className="text-xl font-semibold mb-3 text-blue-300">
                  {loan.title}
                </h3>
                <p className="text-gray-300">{loan.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-500"
        >
          What Our Clients Say
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              quote:
                "Fortivia Capital made it so easy to secure funding for my business expansion. Truly professional and reliable!",
              name: "James Carter – Entrepreneur",
            },
            {
              quote:
                "I never imagined getting a personal loan could be this smooth and transparent. Fortivia Capital is a lifesaver!",
              name: "Sophia Martinez – Designer",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-[0_0_20px_rgba(180,220,255,0.6)] p-8"
            >
              <p className="italic text-gray-200 mb-4">“{t.quote}”</p>
              <h4 className="text-green-300 font-semibold">{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
