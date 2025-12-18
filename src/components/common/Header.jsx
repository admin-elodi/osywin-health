import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/images/wellness-logo.png";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/programs", label: "Programs" },
    { path: "/winn", label: "WINN Psychiatry" },
    { path: "/renewed", label: "Renewed Wellness" },
    { path: "/about-us", label: "About OSYWIN" },
  ];

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Contact link: #contact on home, /#contact elsewhere
  const contactLink = location.pathname === "/" ? "#contact" : "/#contact";

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <img src={logo} alt="Osywin Logo" className="h-10 w-auto" />
          <span className="font-bold text-xl text-gray-900">
            OSYWIN Healthcare Services Limited
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`transition ${
                  isActive
                    ? "text-blue-600 font-bold"
                    : "hover:text-blue-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to={contactLink}
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-md hover:bg-gray-200 transition"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X size={28} className="text-gray-800" />
          ) : (
            <Menu size={28} className="text-gray-800" />
          )}
        </button>
      </div>

      {/* Backdrop Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeMenu}
      />

      {/* Mobile Dropdown Menu - drops down from header */}
      <div
        className={`absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md shadow-2xl z-50 overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          isOpen
            ? "max-h-screen opacity-100 py-6"
            : "max-h-0 opacity-0 py-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-8 px-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`text-2xl font-semibold transition-colors ${
                  isActive
                    ? "text-blue-500"
                    : "text-white hover:text-blue-400"
                }`}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            to={contactLink}
            className="text-2xl font-semibold text-white hover:text-blue-400 transition-colors"
            onClick={closeMenu}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}