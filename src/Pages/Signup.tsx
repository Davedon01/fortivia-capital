import React from "react";
import vid from "../assets/fortivia-signup.mp4";
import logo from "../assets/Fortivia-logo.png";
import { Link, useNavigate } from "react-router-dom";
import Button from "../Components/Button";

function Signup() {
  const navigate = useNavigate();

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Simulate successful registration
    navigate("/signup-success");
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

      {/* Signup Card */}
      <div className="relative z-10 p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/20">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Fortivia Capital" className="w-20 sm:w-24" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 text-center">
          Create Your Account
        </h2>
        <p className="text-base sm:text-lg text-gray-300 mb-6 text-center">
          It’s free to signup and only takes a minute.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            "Full Name",
            "Username",
            "Password",
            "Retype Password",
            "E-mail Address",
            "Retype E-mail Address",
            "Bitcoin Wallet Address",
            "Ethereum Wallet Address",
            "USDT TRC20 Wallet Address",
            "USDT ERC20 Wallet Address",
            "BNB Wallet Address",
            "BNB Smartchain Wallet Address",
          ].map((placeholder, idx) => (
            <div key={idx}>
              <input
                type={
                  placeholder.toLowerCase().includes("password")
                    ? "password"
                    : placeholder.toLowerCase().includes("email")
                    ? "email"
                    : "text"
                }
                placeholder={`Enter your ${placeholder}`}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 border border-white/10"
              />
            </div>
          ))}

          {/* Terms */}
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <input
              id="terms"
              type="checkbox"
              required
              className="w-4 h-4 rounded border-gray-400 focus:ring-green-400"
            />
            <label htmlFor="terms">
              I agree with the{" "}
              <Link to='/terms-and-conditions' className="text-green-400 hover:underline">
                terms and conditions
              </Link>
            </label>
          </div>

          {/* Submit Button */}
          <Button
            btnText='Register New Account'
            type="submit"
            btnStyle="w-full py-3 cursor-pointer rounded-lg bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white font-semibold text-lg shadow-md hover:opacity-90 transition"
          />

          {/* Login Redirect */}
          <p className="text-gray-300 text-center mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-green-400 hover:underline">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
