import React from "react";
import vid from "../assets/fortivia-signup.mp4";
import logo from "../assets/Fortivia-logo.png";
import { Link } from "react-router-dom";

function SignupSuccess() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center">
      {/* Background Video */}
      <video
        src={vid}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay with gray gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-800/70 to-gray-900/90"></div>

      {/* Success Card */}
      <div className="relative z-10 p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Fortivia Capital" className="w-20 sm:w-24" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-500">
          Account Created Successfully 🎉
        </h2>

        <p className="text-base sm:text-lg text-gray-300 mb-6">
          Your Fortivia account has been created. You can now log in and start investing with us.
        </p>

        {/* Login Link */}
        <Link
          to="/login"
          className="inline-block py-3 px-6 rounded-lg bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white font-semibold text-lg shadow-md hover:opacity-90 transition"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}

export default SignupSuccess;
