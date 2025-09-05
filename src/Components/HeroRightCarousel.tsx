import React, { useState, useEffect } from "react";
import img1 from "../assets/replacement for right caro.jpg";
import img2 from "../assets/heroCaroucel2.jpg";
import img3 from "../assets/heroCaroucel3.jpg";

const images = [img1, img2, img3];

export default function HeroRightCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden md:block w-[65%] relative fle items-center justify-center">
      <div className="w-full h-[80vh] rounded-l-full overflow-hidden relative">
        {/* Slider container */}
        <div
          className="flex w-full h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((src, index) => (
            <div key={index} className="w-full h-full flex-shrink-0 relative">
              <img
                src={src}
                alt={`Slide ${index}`}
                className="w-full h-full object-cover"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 "></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
