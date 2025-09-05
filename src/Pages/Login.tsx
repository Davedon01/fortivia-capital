import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import vid from "../assets/fortivia-signup.mp4";
import logo from "../assets/Fortivia-logo.png";
import Button from "../Components/Button";

function Login() {
  const navigate = useNavigate();

  // Temporary state for username and password
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Handle form submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // 🔹 PLACEHOLDER FOR BACKEND LOGIN CALL
    // Example: axios.post("/api/login", { username, password })
    //   .then(res => {
    //     // store token in localStorage/sessionStorage
    //     navigate("/dashboard");
    //   })
    //   .catch(err => alert("Invalid credentials"));

    if (username && password) {
      // Simulate success for now
      navigate("/dashboard");
    } else {
      alert("Please enter your username and password");
    }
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-800/70 to-gray-900/90"></div>

      {/* Login Card */}
      <div className="relative z-10 p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Fortivia Capital" className="w-20 sm:w-24" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 text-center">
          Welcome Back
        </h2>
        <p className="text-base sm:text-lg text-gray-300 mb-6 text-center">
          Login to your Fortivia account
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Username */}
          <div>
            <input
              type="text"
              placeholder="Enter your Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 border border-white/10"
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 border border-white/10"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-sm text-green-400 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <Button
            btnText='Login'
            type="submit"
            btnStyle="w-full cursor-pointer py-3 rounded-lg bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white font-semibold text-lg shadow-md hover:opacity-90 transition"
          />

          {/* Create Account Link */}
          <p className="text-gray-300 text-center mt-4">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-green-400 hover:underline">
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
