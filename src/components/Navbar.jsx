import React, { useEffect, useRef, useState } from "react";
import Logo from "../assets/PF_MAURII_LOGO.svg";
import Hamburger from "../assets/PF_MAURII_HB.svg";
import { gsap } from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (menuRef.current) {
      if (isOpen) {
        gsap.to(menuRef.current, {
          height: "auto",
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
        });
      } else {
        gsap.to(menuRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.7,
          ease: "power2.in",
        });
      }
    }
  }, [isOpen]);

  return (
    <nav className="bg-white dark:bg-black text-black dark:text-white fixed w-full z-50">
      {/* Top Row */}
      <div className="flex justify-between items-center h-20 px-4">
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
          <a href="#" className="hover:text-gray-500">
            Home
          </a>
          <a href="#" className="hover:text-gray-500">
            About
          </a>
          <a href="#" className="hover:text-gray-500">
            Services
          </a>
          <a href="#" className="hover:text-orange-500">
            Contact
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className="md:hidden overflow-hidden"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="px-4 pb-4 space-y-2">
          <a href="#" className="block text-l hover:text-orange-500">
            Home
          </a>
          <a href="#" className="block text-l hover:text-orange-500">
            About
          </a>
          <a href="#" className="block text-l hover:text-orange-500">
            Projects
          </a>
          <a href="#" className="block text-l text-orange-500">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
