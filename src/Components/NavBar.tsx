import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, ChevronUp, UserPlus, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import logo from "../assets/Fortivia-logo.png";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isInvestmentOpen, setIsInvestmentOpen] = useState(false);
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [investmentHover, setInvestmentHover] = useState(false);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dropdownVariants: Variants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: "easeIn" } },
  };

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    {
      name: "Investment",
      dropdown: [
        { name: "Cryptocurrency", path: "/investment/cryptocurrency" },
        { name: "Gold Investment", path: "/investment/gold" },
        { name: "Real Estate", path: "/investment/real-estate" },
        { name: "Loan", path: "/investment/loan" },
      ],
    },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
    { name: "Affiliate", path: "/affiliate" },
    { name: "Legal", path: "/legal" },
    { name: "Buy Digital Asset", path: "/buy-digital-asset" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY < lastScrollY || window.scrollY === 0);
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleMouseEnter = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setInvestmentHover(true);
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => {
      setInvestmentHover(false);
    }, 150);
  };

  const handleNavClick = () => {
    setIsOpen(false);
    setIsInvestmentOpen(false);
  };

  return (
    <div
      className={`fixed top-0 md:top-20 left-0 w-full z-50 text-white transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="container mx-auto px-4 bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 md:bg-transparent backdrop-blur-sm md:backdrop-blur-0 rounded-b-xl md:rounded-none">
        <div className="flex justify-between items-center py-4">
          {/* Logo (mobile) */}
          <div className="md:hidden">
            <Link to='/'>
              <img src={logo} alt="Fortivia Capital" className="w-14 h-14" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 font-semibold relative">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="relative"
                onMouseEnter={() =>
                  item.name === "Investment" && handleMouseEnter()
                }
                onMouseLeave={() =>
                  item.name === "Investment" && handleMouseLeave()
                }
              >
                {item.dropdown ? (
                  <span className="cursor-default transition duration-300 hover:text-gray-300">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    to={item.path!}
                    className="transition duration-300 hover:text-gray-300"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown for Investment (desktop hover) */}
                {item.dropdown && (
                  <AnimatePresence>
                    {investmentHover && (
                      <motion.ul
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={dropdownVariants}
                        className="absolute top-full left-0 mt-4 w-56 bg-white text-gray-900 rounded-xl shadow-lg overflow-hidden z-50"
                      >
                        {item.dropdown.map((subItem, subIndex) => (
                          <motion.li
                            key={subIndex}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.2 }}
                            className="px-4 py-3 transition cursor-pointer hover:bg-gradient-to-r hover:from-green-400 hover:via-emerald-500 hover:to-teal-600 hover:text-white"
                          >
                            <Link to={subItem.path} className="block w-full h-full">
                              {subItem.name}
                            </Link>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Right Section: Icons + Hamburger */}
          <div className="flex items-center gap-4 md:hidden">
            <Link to="/signup" className="p-2 rounded-full hover:bg-gray-700 transition">
              <UserPlus size={22} />
            </Link>
            <Link to="/login" className="p-2 rounded-full hover:bg-gray-700 transition">
              <LogIn size={22} />
            </Link>
            <button className="text-white" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <ul className="flex flex-col items-start h-screen gap-4 py-4 md:hidden font-semibold rounded-lg p-4">
            {menuItems.map((item, index) => (
              <li key={index} className="w-full">
                {item.dropdown ? (
                  <>
                    {/* Investment with toggle */}
                    <button
                      onClick={() => setIsInvestmentOpen(!isInvestmentOpen)}
                      className="flex justify-between items-center w-full hover:text-gray-300 transition duration-300"
                    >
                      {item.name}
                      {isInvestmentOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>

                    {/* Submenu */}
                    <AnimatePresence>
                      {isInvestmentOpen && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="pl-4 mt-2 flex flex-col gap-2 overflow-hidden"
                        >
                          {item.dropdown.map((subItem, subIndex) => (
                            <li key={subIndex}>
                              <Link
                                to={subItem.path}
                                onClick={handleNavClick}
                                className="hover:text-gray-500 transition"
                              >
                                {subItem.name}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={item.path!}
                    onClick={handleNavClick}
                    className="hover:text-gray-300 transition duration-300"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </nav>
    </div>
  );
}

export default NavBar;
