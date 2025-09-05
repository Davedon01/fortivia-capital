import React from "react";
import vid from "../assets/3597399755-preview.mp4";
import logo from '../assets/Fortivia-logo.png'

function SignUp() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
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
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Signup Card */}
      <div>
        <section>
          <img src={logo} alt="Fortivia Capital" />
        </section>
      </div>
    </div>
  );
}

export default SignUp;
