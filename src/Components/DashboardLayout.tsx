// src/pages/DashboardLayout.tsx
import React, { useState, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import {
  Home,
  Wallet,
  List,
  User,
  Settings,
  Handshake,
  LogOut,
  Menu,
  X,
  Shield,
  Edit3,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile slide
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // collapse/expand
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mocked username (backend placeholder)
  const username = "JohnDoe"; // <- Replace with backend data later

  // update live time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <Home size={20} /> },
    {
      name: "Make a Deposit",
      path: "/dashboard/make-deposit",
      icon: <Wallet size={20} />,
    },
    {
      name: "Withdrawal",
      path: "/dashboard/withdrawal",
      icon: <List size={20} />,
    },
    {
      name: "Active Deposit",
      path: "/dashboard/active-deposit",
      icon: <User size={20} />,
    },
    {
      name: "Account History",
      path: "/dashboard/account-history",
      icon: <Settings size={20} />,
    },
    {
      name: "Referral Program",
      path: "/dashboard/referral-program",
      icon: <Handshake size={20} />,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-900 text-gray-200">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 bg-gray-800 shadow-lg transform transition-transform duration-300 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static md:flex-shrink-0 
        ${sidebarCollapsed ? "w-20" : "w-64"}`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-700">
          {!sidebarCollapsed && (
            <h2 className="text-xl font-bold text-teal-600">Fortivia</h2>
          )}
          <button
            className="hidden md:block text-gray-300"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? (
              <ChevronsRight size={24} />
            ) : (
              <ChevronsLeft size={24} />
            )}
          </button>
          <button
            className="md:hidden text-gray-300"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* Sidebar Nav */}
        <nav className="mt-6 space-y-2">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="flex items-center gap-3 px-6 py-3 text-gray-300 hover:bg-teal-600 hover:text-white transition rounded-lg"
              onClick={() => setSidebarOpen(false)}
            >
              {item.icon}
              {!sidebarCollapsed && <span>{item.name}</span>}
            </Link>
          ))}

          <button className="flex items-center gap-3 px-6 py-3 text-gray-300 hover:bg-red-600 hover:text-white transition rounded-lg w-full text-left">
            <LogOut size={20} /> {!sidebarCollapsed && "Logout"}
          </button>
        </nav>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Top Navbar */}
        <header className="flex items-center justify-between px-6 py-4 bg-gray-800 shadow-md">
          {/* Sidebar toggle (mobile) */}
          <button
            className="md:hidden text-gray-200"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={24} />
          </button>

          {/* Live Date & Time */}
          <h1 className="text-lg font-semibold text-gray-100">
            {currentTime.toLocaleDateString()}{" "}
            {currentTime.toLocaleTimeString()}
          </h1>

          {/* Profile with Dropdown */}
          <div className="relative flex items-center gap-2">
            <img
              src="https://via.placeholder.com/40"
              alt="User"
              className="w-10 h-10 rounded-full border border-gray-500 cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />
            <span
              className="text-gray-100 font-medium cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {username}
            </span>
            <button
              className="text-gray-300"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {dropdownOpen ? (
                <ChevronUp size={20} />
              ) : (
                <ChevronDown size={20} />
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-12 w-52 bg-gray-700 border border-gray-600 rounded-lg shadow-lg py-2 z-50">
                <Link
                  to="/dashboard/edit-account"
                  className="flex items-center gap-2 w-full px-4 py-2 text-gray-200 hover:bg-gray-600"
                  onClick={() => setDropdownOpen(false)}
                >
                  <Edit3 size={18} /> Edit Account
                </Link>
                <Link
                  to="/dashboard/twofa"
                  className="flex items-center gap-2 w-full px-4 py-2 text-gray-200 hover:bg-gray-600"
                  onClick={() => setDropdownOpen(false)}
                >
                  <Shield size={18} /> 2FA Security
                </Link>
                <button className="flex items-center gap-2 w-full px-4 py-2 text-red-400 hover:bg-red-600 hover:text-white">
                  <LogOut size={18} /> Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {/* Placeholder: Backend data injection here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
