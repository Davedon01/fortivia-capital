import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import logo from "../assets/Fortivia-logo.png";
import bg from "../assets/3597399755-preview.mp4";

const Footer = () => {
  return (
    <footer className="relative text-white overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover -z-10"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={bg} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/95 via-gray-700/85 to-gray-600/90 -z-10"></div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Company Info */}
            <div className="animate-fadeInUp">
              <img
                src={logo}
                alt="Fortivia Capital"
                className="h-24 w-auto mb-6 transition-transform duration-500 hover:scale-105"
              />
              <p className="text-gray-100 leading-relaxed mb-6 transition duration-500 hover:text-white hover:tracking-wide">
                At <span className="font-semibold text-white">Fortivia Capital</span>, 
                we provide investors with smarter, simpler, and more profitable ways 
                to grow their wealth and achieve financial freedom.
              </p>
            </div>

            {/* Useful Links */}
            <div className="animate-fadeInUp delay-200">
              <h4 className="text-xl font-semibold mb-6 text-gray-100">Useful Links</h4>
              <div className="space-y-3">
                <Link to="/" className="block text-gray-200 hover:text-white transition-all duration-300 transform hover:translate-x-1">Home</Link>
                <Link to="/about" className="block text-gray-200 hover:text-white transition-all duration-300 transform hover:translate-x-1">About Us</Link>
                <Link to="/signup" className="block text-gray-200 hover:text-white transition-all duration-300 transform hover:translate-x-1">Sign Up</Link>
                <Link to="/login" className="block text-gray-200 hover:text-white transition-all duration-300 transform hover:translate-x-1">Login</Link>
                <Link to="/contact" className="block text-gray-200 hover:text-white transition-all duration-300 transform hover:translate-x-1">Get Support</Link>
                <Link to="/legal" className="block text-gray-200 hover:text-white transition-all duration-300 transform hover:translate-x-1">Legal</Link>
                <Link to="/privacy" className="block text-gray-200 hover:text-white transition-all duration-300 transform hover:translate-x-1">Privacy</Link>
              </div>
            </div>

            {/* Risk Disclaimer */}
            <div className="animate-fadeInUp delay-300">
              <h4 className="text-xl font-semibold mb-6 text-gray-100">RISK DISCLAIMER</h4>
              <p className="text-gray-200 text-sm leading-relaxed transition duration-500 hover:text-white hover:tracking-wide">
                Nothing contained in this website should be construed as a solicitation 
                or offer, or recommendation, to acquire or dispose of any investment or 
                to engage in any other transaction. The information provided herein is 
                not intended for distribution to, or use by, any person or entity in any 
                jurisdiction or country where such distribution or use would be contrary 
                to law or regulation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Regulatory Information */}
      <div className="border-t border-gray-700/80 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Regulatory Logos */}
            <div className="flex flex-wrap items-center gap-6 animate-fadeInUp">
              <img
                src="https://ext.same-assets.com/2098755971/3299568500.png"
                alt="Financial Commission"
                className="h-12 w-auto transition-transform duration-500 hover:scale-110"
              />
              <img
                src="https://ext.same-assets.com/2098755971/2317567475.png"
                alt="SEC"
                className="h-12 w-auto transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* Regulatory Text */}
            <div className="text-sm text-gray-200 animate-fadeInUp delay-200">
              <p className="mb-4 transition duration-500 hover:text-white">
                Fortivia Capital is a member of{" "}
                <span className="font-semibold text-white">The Financial Commission</span>, 
                an international organization engaged in the resolution of disputes within 
                the financial services industry in the Forex market.
              </p>
              <p className="transition duration-500 hover:text-white">
                Fortivia Capital is regulated by the{" "}
                <span className="font-semibold text-white">US Securities and Exchange Commission (SEC)</span>. 
                The mission of the SEC is to protect investors, maintain fair and efficient markets, 
                and facilitate capital formation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700/80 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 animate-fadeInUp delay-300">
            <p className="text-sm text-gray-100 text-center md:text-left transition duration-500 hover:text-white">
              Copyright © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-white">Fortivia Capital</span>. All Rights Reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link to="/about" className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-y-1">About</Link>
              <Link to="/privacy" className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-y-1">Privacy Policy</Link>
              <Link to="/buy-digital-asset" className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-y-1">Buy Digital Currency</Link>
              <Link to="/legal" className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-y-1">Legals</Link>
              <Link to="/contact" className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-y-1">Contact</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind Custom Animations */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeInUp {
            animation: fadeInUp 1s ease-out forwards;
          }
          .delay-200 {
            animation-delay: 0.2s;
          }
          .delay-300 {
            animation-delay: 0.3s;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;
