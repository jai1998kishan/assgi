import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
          >
            MyApp
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                  isActive
                    ? "bg-white/20 backdrop-blur-sm font-semibold shadow-lg scale-105"
                    : "hover:bg-white/10 hover:backdrop-blur-sm"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                  isActive
                    ? "bg-white/20 backdrop-blur-sm font-semibold shadow-lg scale-105"
                    : "hover:bg-white/10 hover:backdrop-blur-sm"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                  isActive
                    ? "bg-white/20 backdrop-blur-sm font-semibold shadow-lg scale-105"
                    : "hover:bg-white/10 hover:backdrop-blur-sm"
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <span
                className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              ></span>
              <span
                className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen ? "max-h-48 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-2 space-y-2 border-t border-white/20 pt-4">
            <NavLink
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-300 transform hover:translate-x-2 ${
                  isActive
                    ? "bg-white/20 backdrop-blur-sm font-semibold border-l-4 border-white"
                    : "hover:bg-white/10 hover:backdrop-blur-sm"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-300 transform hover:translate-x-2 ${
                  isActive
                    ? "bg-white/20 backdrop-blur-sm font-semibold border-l-4 border-white"
                    : "hover:bg-white/10 hover:backdrop-blur-sm"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-300 transform hover:translate-x-2 ${
                  isActive
                    ? "bg-white/20 backdrop-blur-sm font-semibold border-l-4 border-white"
                    : "hover:bg-white/10 hover:backdrop-blur-sm"
                }`
              }
            >
              Contact
            </NavLink>
          </div>
        </div>
      </div>

      {/* Active Link Indicator Animation */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"></div>
    </nav>
  );
}
