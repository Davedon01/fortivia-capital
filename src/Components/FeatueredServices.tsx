import {
  CurrencyDollarIcon,
  BanknotesIcon,
  BuildingOfficeIcon,
  ScaleIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import bg from "../assets/3597399755-preview.mp4";
import img1 from '../assets/Goldbg.jpg';
import img2 from '../assets/cryptoimage.jpg';
import img3 from '../assets/Loanimage.jpg'

const FeaturedServices = () => {
  const services = [
    {
      title: "Crypto Investment",
      subtitle: "Fortivia Capital",
      description: [
        "We provide secure and profitable cryptocurrency investment solutions, giving investors access to Bitcoin, Ethereum, USDT, and other high-performing digital assets.",
        "With expert traders and AI-powered strategies, we help you maximize profits while minimizing risks in the ever-evolving crypto market.",
      ],
      img: img2,
      icon: (
        <CurrencyDollarIcon className="h-12 w-12 transition-colors duration-300 group-hover:text-[#00E396]" />
      ),
    },
    {
      title: "Gold Mining",
      subtitle: "Fortivia Capital",
      description: [
        "Gold has always been a symbol of wealth and stability. At Fortivia Capital, we invest in sustainable gold mining projects that ensure long-term profitability.",
        "Our gold mining ventures offer investors a reliable way to diversify their portfolios while benefiting from the timeless value of precious metals.",
      ],
      img: img1,
      icon: (
        <ScaleIcon className="h-12 w-12 transition-colors duration-300 group-hover:text-[#00E396]" />
      ),
    },
    {
      title: "Real Estate",
      subtitle: "Fortivia Capital",
      description: [
        "Real estate remains one of the most secure and profitable investments worldwide. We offer investors access to premium real estate developments across prime global locations.",
        "From luxury apartments to commercial hubs, our projects guarantee capital appreciation and steady rental income.",
      ],
      img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1920&auto=format&fit=crop",
      icon: (
        <BuildingOfficeIcon className="h-12 w-12 transition-colors duration-300 group-hover:text-[#00E396]" />
      ),
    },
    {
      title: "Loan Services",
      subtitle: "Fortivia Capital",
      description: [
        "We provide flexible loan packages tailored to meet the needs of our investors and partners. With transparent terms and competitive interest rates, you gain financial freedom without stress.",
        "Investors with portfolios above $50,000 gain access to exclusive loan facilities ranging from $200,000 to $1M yearly.",
      ],
      img: img3,
      icon: (
        <BanknotesIcon className="h-12 w-12 transition-colors duration-300 group-hover:text-[#00E396]" />
      ),
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-20"
        src={bg}
        autoPlay
        loop
        muted
        playsInline
      ></video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-white">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Our Featured Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-300 text-sm sm:text-base">
            At Fortivia Capital, we specialize in creating sustainable wealth
            through diversified investment opportunities across multiple sectors.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative bg-gray-900 rounded-2xl overflow-hidden shadow-lg 
                         hover:shadow-[0_0_35px_rgba(0,227,150,0.6)] transition duration-500"
            >
              {/* Image with hover animation */}
              <div className="relative overflow-hidden cursor-pointer">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-64 object-cover transform transition duration-700 ease-in-out group-hover:scale-110"
                />
                {/* Light cover animation */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute inset-0 bg-white/10 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
                {/* Icon */}
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md rounded-full p-3 transition-colors duration-300 group-hover:bg-[#00E396]/20">
                  {service.icon}
                </div>
              </div>

              {/* Text */}
              <div className="p-6">
                <span className="text-sm text-gray-400">{service.subtitle}</span>
                <h3
                  className="text-2xl font-bold mt-2 mb-4 
                             transition-colors duration-300 
                             group-hover:text-[#00E396]"
                >
                  {service.title}
                </h3>
                <div className="space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed">
                  {service.description.map((text, i) => (
                    <p
                      key={i}
                      className="relative transition-all duration-300 hover:text-white hover:pl-2"
                    >
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-[2px] bg-[#00E396] transition-all duration-300 group-hover:w-5"></span>
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
