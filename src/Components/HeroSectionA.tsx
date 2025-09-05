import React, { useState, useEffect } from 'react';
import herobg from '../assets/fortivia-capital-bg.mp4';
import { ArrowLeft, ArrowRight, Mail, Phone } from 'lucide-react';
import RightCarousel from './HeroRightCarousel';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

// Crypto Investment Carousel Slides
const slides = [
  {
    title: "Smart Crypto Investments",
    description: "Secure, transparent, and growth-focused strategies for the future of finance.",
    button: "Start Investing →",
    route: "/signup", // signup page
  },
  {
    title: "Diversify Your Portfolio",
    description: "Explore opportunities in Bitcoin, Ethereum, and emerging digital assets.",
    button: "View Assets →",
    route: "/login", // login page
  },
  {
    title: "24/7 Market Insights",
    description: "Stay ahead with real-time analysis and expert guidance.",
    button: "Get Insights →",
    route: "/contact", // contact page
  },
  {
    title: "Trusted by Investors Worldwide",
    description: "Join a global community of forward-thinking crypto investors.",
    button: "Join Us →",
    route: "/signup", // signup page again
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);
  const navigate = useNavigate();

  const prevSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setFade(true);
    }, 300);
  };

  const nextSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setFade(true);
    }, 300);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Handle button click → navigate to route
  const handleButtonClick = () => {
    navigate(slides[current].route);
  };

  return (
    <div className="relative h-screen text-white overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={herobg}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-1 items-center h-full md:flex-row flex-col">
        {/* Left Section */}
        <div className="w-full md:w-[45%] h-[80vh] bg-black/60 flex flex-col justify-center px-12 py-4 relative mt-20 md:mt-0">
          {/* Contact Info */}
          <div className="hidden md:flex absolute left-0 flex-row items-center gap-4 rotate-180 [writing-mode:vertical-lr] text-gray-200 text-xs">
            <div className="flex items-center gap-2 -rotate-180">
              <Phone /> +00 (123) 456
            </div>
            <div className="flex items-center gap-2 -rotate-180">
              <Mail /> support@fortiviacapital.com
            </div>
          </div>

          {/* Carousel Content */}
          <div
            className={`transition-opacity duration-500 px-6 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
            key={current}
          >
            <div className="flex flex-col items-center justify-center text-center h-full">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-wide">
                {slides[current].title}
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mt-4 font-medium max-w-xl">
                {slides[current].description}
              </p>

              {/* CTA Button → navigate on click */}
              <Button
                btnText={slides[current].button}
                onClick={handleButtonClick}
                btnStyle="mt-8 bg-[#ffffff] text-black px-8 py-4 text-lg font-bold rounded-lg shadow-md hover:bg-gray-300 transition flex items-center gap-2"
              />

              {/* Arrows */}
              <div className="flex gap-6 mt-10">
                <Button
                  btnText={<ArrowLeft size={20} />}
                  onClick={prevSlide}
                  btnStyle="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center hover:bg-gray-800 hover:border-gray-700 transition"
                />
                <Button
                  btnText={<ArrowRight size={20} />}
                  onClick={nextSlide}
                  btnStyle="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center hover:bg-gray-800 hover:border-gray-600 transition"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <RightCarousel />
      </div>
    </div>
  );
}
