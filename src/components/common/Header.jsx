// src/components/Header.jsx
import React from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/images/wellness-logo.png";
import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Osywin Logo" className="h-10 w-auto" />
          <span className="font-bold text-xl text-gray-900">
            OSYWIN Healthcare Services Limited
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600 transition">Home</Link>

          <a href="#winn" className="hover:text-blue-600 transition">
            WINN Psychiatry
          </a>

          <a href="#renewed" className="hover:text-blue-600 transition">
            Renewed Wellness
          </a>

          <a href="#programs" className="hover:text-blue-600 transition">
            Programs
          </a>

          <Link to="/about-us" className="hover:text-blue-600 transition">
            About OSYWIN
          </Link>

          <a href="#contact" className="hover:text-blue-600 transition">
            Contact
          </a>
        </nav>

        {/* Mobile Menu */}
        <button className="md:hidden p-2 rounded-md hover:bg-gray-200">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}
