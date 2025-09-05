import React, { useState } from "react";
import vid from "../assets/3597399755-preview.mp4";
import logo from "../assets/Fortivia-logo.png";
import Button from "../Components/Button";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!email) return;

    // Simulate sending reset link
    setMessage("Password reset link has been sent to your email.");
    setEmail(""); // clear input
  };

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

      {/* Forgot Password Card */}
      <div className="relative z-10 p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Fortivia Capital" className="w-20 sm:w-24" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 text-center">
          Reset Password
        </h2>
        <p className="text-base sm:text-lg text-gray-300 mb-6 text-center">
          Enter your email and we’ll send you a link to reset your password
        </p>

        {/* Success Message */}
        {message && (
          <div className="mb-4 text-center text-green-400 font-medium">
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Email Address"
              required
              className="w-full px-4 py-3 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 border border-white/10"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            btnText='Send Reset Link'
            btnStyle="w-full py-3 cursor-pointer rounded-lg bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white font-semibold text-lg shadow-md hover:opacity-90 transition"
          />

          {/* Back to Login */}
          <p className="text-gray-300 text-center mt-4">
            Remembered your password?{" "}
            <a href="/login" className="text-green-400 hover:underline">
              Back to Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
