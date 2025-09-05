import React from "react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

type InvestmentCardProps = {
  rate: string;
  duration: string;
  title: string;
  min: string;
  max: string;
  withdrawal: string;
  bonus: string;
  buttonText?: string;
};

const InvestmentCard: React.FC<InvestmentCardProps> = ({
  rate,
  duration,
  title,
  min,
  max,
  withdrawal,
  bonus,
  buttonText = "SIGN UP",
}) => {
  const navigate = useNavigate();
  const handleSignup = () => {
    navigate("/signup");
  };

  return (
    <section className="py-8 px-6 mx-auto">
      <div className="relative shadow-2xl rounded-lg w-80 mx-auto overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 animated-color-gradient opacity-40"></div>

        {/* Cutout Notches */}
        <div className="absolute -top-3 left-6 w-6 h-6 bg-gray-900 rotate-45 z-20"></div>
        <div className="absolute -top-3 right-6 w-6 h-6 bg-gray-900 rotate-45 z-20"></div>

        {/* Top Ribbon */}
        <div className="bg-gradient-to-r from-gray-700 via-gray-600 to-gray-500 text-white text-center py-4 relative z-20">
          <h2 className="text-2xl font-bold">{rate}</h2>
          <p className="text-sm">{duration}</p>
        </div>

        {/* Title */}
        <div className="text-center my-6 relative z-20">
          <h3 className="text-2xl font-semibold text-gray-800">{title}</h3>
        </div>

        {/* Details */}
        <ul className="space-y-4 px-8 text-gray-800 relative z-20">
          <li className="flex items-center">
            <span className="w-3 h-3 border border-gray-400 mr-3"></span>
            <span className="font-bold">MIN:</span>&nbsp; {min}
          </li>
          <li className="flex items-center">
            <span className="w-3 h-3 border border-gray-400 mr-3"></span>
            <span className="font-bold">MAX:</span>&nbsp; {max}
          </li>
          <li className="flex items-center">
            <span className="w-3 h-3 border border-gray-400 mr-3"></span>
            {withdrawal}
          </li>
          <li className="flex items-center">
            <span className="w-3 h-3 border border-gray-400 mr-3"></span>
            {bonus}
          </li>
        </ul>

        {/* Reinvestment Note */}
        <div className="px-8 mt-6 text-center text-sm text-gray-700 font-medium relative z-20">
          ⚠️ Reinvestment is allowed only{" "}
          <span className="font-bold">once</span> on this plan.
        </div>

        {/* Button */}
        <div className="mt-6 relative z-20">
          {/* <button
            className="w-full py-4 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-500 
             text-white font-bold text-lg rounded-b-lg
             transition-all duration-300 ease-out 
             hover:scale-105 hover:shadow-lg hover:shadow-gray-400/50"
          >
            {buttonText}
          </button> */}
          <Button
            btnStyle="w-full py-4 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-500 
             text-white font-bold text-lg rounded-b-lg
             transition-all duration-300 ease-out cursor-pointer 
             hover:scale-105 hover:shadow-lg hover:shadow-gray-400/50"
            btnText={buttonText}
            onClick={handleSignup}
          />
        </div>
      </div>
    </section>
  );
};

export default InvestmentCard;
