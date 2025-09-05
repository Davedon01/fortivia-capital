import { ChartBarIcon, RectangleStackIcon } from "@heroicons/react/24/outline";
import Button from "./Button";
import laptop from "../assets/ChatGPT_Image_Aug_28__2025__01_24_17_PM-removebg-preview.png";
import { ChartBar } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useNavigate } from "react-router-dom";

const textVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.2, ease: "easeOut" },
  }),
};

const AboutSection = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/about");
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-800 via-gray-600 to-gray-400">
      <div className="mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-1 mb-5">
            <motion.h3
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="text-3xl md:text-4xl font-bold mb-2 tracking-wide 
               bg-gradient-to-r from-white via-gray-400 to-black 
               bg-clip-text text-transparent animate-gradient"
            >
              Fortivia Capital
            </motion.h3>

            <motion.h2
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-2xl md:text-3xl font-semibold text-white mb-6 leading-snug"
            >
              Redefining Smart Investments for a Secure Future
            </motion.h2>

            <motion.p
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={2}
              className="text-gray-50 mb-8 leading-relaxed"
            >
              At Fortivia Capital, we go beyond traditional finance. Our mission
              is to empower individuals and businesses with innovative
              investment solutions that are transparent, profitable, and built
              for long-term growth. Whether you’re seeking stability or
              exploring new opportunities, we provide the tools to help you
              achieve financial independence with confidence.
            </motion.p>

            <motion.div
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={3}
            >
              <Button
                btnText="Discover More"
                btnStyle="bg-[#ffffff] text-gray-800 font-semibold shadow-md hover:bg-gray-200
                transition-all duration-200 ease-in-out px-8 py-3 rounded"
                onClick={handleClick}
              />
            </motion.div>
          </div>

          {/* Right Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Trade An Asset Card */}
            <motion.div
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={4}
              className="bg-[#102441] border border-[#c9ede6] text-white p-8 rounded-lg text-center 
                shadow-[0_0_25px_8px_rgba(255,255,255,0.4)] 
                hover:shadow-[0_0_45px_15px_rgba(255,255,255,0.6)] 
                transition-shadow duration-500"
            >
              <div className="flex justify-center mb-6">
                <ChartBar className="h-16 w-16 text-[#1ABC9C] drop-shadow-[0_0_20px_rgba(255,255,255,0.9)]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                Trade Global Assets
              </h3>
              <p className="text-gray-200 leading-relaxed">
                Fortivia Capital empowers you to explore opportunities in
                cryptocurrency investment, gold mining, real estate, and
                loans—all under one trusted platform designed for long-term
                growth and financial security.
              </p>
            </motion.div>

            {/* Build A Portfolio Card */}
            <motion.div
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={5}
              className="bg-[#102441] border border-[#c9ede6] text-white p-8 rounded-lg text-center 
                shadow-[0_0_25px_8px_rgba(255,255,255,0.4)] 
                hover:shadow-[0_0_45px_15px_rgba(255,255,255,0.6)] 
                transition-shadow duration-500"
            >
              <div className="flex justify-center mb-6">
                <RectangleStackIcon className="h-16 w-16 text-[#1ABC9C] drop-shadow-[0_0_20px_rgba(255,255,255,0.9)]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                Build Strong Portfolios
              </h3>
              <p className="text-gray-200 leading-relaxed">
                Diversify your investments with Fortivia Capital. Combine
                crypto, gold, real estate, and loan-backed ventures to create a
                portfolio tailored to your financial goals, reducing risks while
                maximizing potential returns.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Platform Section */}
      <section className="bg-gradient-to-br from-gray-400 via-gray-600 to-gray-800 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="relative group w-full max-w-lg mx-auto overflow-hidden">
              <img
                src={laptop}
                alt="Trading Platform"
                className="w-full h-auto rounded-lg shadow-lg"
              />
              <div
                className="absolute inset-0 
               bg-gradient-to-b from-gray-800/60 to-gray-600/90 
               rounded-lg transform -translate-y-full 
               group-hover:translate-y-0 
               transition-transform duration-500 ease-in-out 
               flex items-center justify-center"
              >
                <p className="text-white text-lg font-semibold drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">
                  Fortivia Capital Platform
                </p>
              </div>
            </div>

            {/* Right Text */}
            <div className="text-left">
              <motion.p
                variants={textVariants}
                initial="hidden"
                animate="visible"
                custom={6}
                className="text-gray-200 font-semibold mb-3"
              >
                CAN BE ACCESSED ON ALL WEB BROWSERS
              </motion.p>

              <motion.h2
                variants={textVariants}
                initial="hidden"
                animate="visible"
                custom={7}
                className="text-4xl md:text-5xl font-bold text-white mb-6 leading-snug 
               [text-shadow:_2px_2px_4px_rgba(0,0,0,0.7),_0_0_12px_rgba(255,255,255,0.8)]"
              >
                World class platform <br /> trade without a doubt.
              </motion.h2>

              <motion.p
                variants={textVariants}
                initial="hidden"
                animate="visible"
                custom={8}
                className="text-gray-200 mb-8 max-w-lg"
              >
                At vero eos et accusamus et iusto odio dignissimos ducimus qui
                blanditiis praesentium voluptatum.
              </motion.p>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default AboutSection;
