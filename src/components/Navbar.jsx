import React, { useState } from "react";
import Logo from "../assets/PF_MAURII_LOGO.svg";
import Hamburger from "../assets/PF_MAURII_HB.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white text-black fixed w-full z-50">
      {/* Top Row */}
      <div className="flex justify-between items-center h-25 px-4">
        {/* Logo */}
        <div className="flex items-center">
          <img src={Logo} alt="Logo" className="h-12" />
        </div>

        {/* Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            <img src={Hamburger} alt="Menu" className="w-9" />
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <a href="#" className="hover:text-gray-700">
            Home
          </a>
          <a href="#" className="hover:text-gray-700">
            About
          </a>
          <a href="#" className="hover:text-gray-700">
            Services
          </a>
          <a href="#" className="hover:text-gray-700">
            Contact
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-1500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 space-y-2">
          <a
            href="#"
            className="block px-2 py-1 text-xl hover:bg-blue-500 rounded"
          >
            Home
          </a>
          <a
            href="#"
            className="block px-2 py-1 text-xl hover:bg-blue-500 rounded"
          >
            About
          </a>
          <a
            href="#"
            className="block px-2 py-1 text-xl hover:bg-blue-500 rounded"
          >
            Services
          </a>
          <a
            href="#"
            className="block px-2 py-1 text-xl hover:bg-blue-500 rounded text-orange-500"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
