import React from 'react'
import logo from '../assets/Fortivia-logo.png'
import { MailOpenIcon } from 'lucide-react'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'

function Header() {
  const navigate = useNavigate();

  const login = () => {
    navigate("/login"); // 👈 make sure you have this route in your Router
  };
  return (
    <div className="hidden md:flex justify-between items-center bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400 h-20 p-4">
      {/* Logo */}
      <section>
        <Link to="/">
          <img 
          src={logo} 
          alt="Fortivia Capital" 
          className="w-14 h-14"
        />
        </Link>
      </section>

      {/* Contact + Button */}
      <section>
        <div className="flex items-center gap-4 p-4 text-white">
          <MailOpenIcon />
          <h1>
            support@fortiviacapital.com 
            <span className="block text-sm text-gray-200">Send us mail</span>
          </h1>
          <div className="h-10 w-[1px] bg-gray-300"></div>
          <Button 
            btnText="Login" 
            btnStyle="bg-white cursor-pointer text-gray-800 font-bold px-4 py-2 rounded-lg hover:bg-gray-200 transition duration-300"
            onClick={login}
          />
        </div>
      </section>
    </div>
  )
}

export default Header
