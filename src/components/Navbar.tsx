"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Flame, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Menu", href: "#menu" },
    { name: "About Us", href: "#about" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Reviews", href: "#reviews" },
    { name: "Gallery", href: "#gallery" },
    { name: "Location & FAQ", href: "#location" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-charcoal/90 backdrop-blur-md border-b border-orange-smoked/20 py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2 group">
              <Flame className="h-8 w-8 text-orange-smoked animate-pulse group-hover:text-honey transition-colors" />
              <div className="flex flex-col">
                <span className="font-bebas text-2xl tracking-wider text-cream group-hover:text-orange-smoked transition-colors">
                  LAKE GEORGE FAT BBQ
                </span>
                <span className="font-playfair text-[10px] tracking-widest text-honey leading-none uppercase">
                  Shack & Breakfast Diner
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-inter text-sm font-medium tracking-wide text-cream/80 hover:text-orange-smoked transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-smoked hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="tel:+14026398310"
                className="flex items-center space-x-2 text-cream/90 hover:text-orange-smoked font-medium text-sm transition-colors"
              >
                <Phone className="h-4 w-4 text-orange-smoked" />
                <span>(402) 639-8310</span>
              </a>
              <a
                href="#order"
                className="bg-orange-smoked hover:bg-honey text-cream font-bold px-6 py-2.5 rounded-full text-xs tracking-wider uppercase transition-all duration-300 transform hover:scale-105 shadow-md shadow-orange-smoked/20"
              >
                Order Online
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-cream hover:text-orange-smoked transition-colors focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />

            {/* Sidebar panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-charcoal border-l border-orange-smoked/20 z-50 p-6 flex flex-col justify-between shadow-2xl md:hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-10">
                  <span className="font-bebas text-2xl tracking-wider text-orange-smoked">
                    MENU
                  </span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-cream hover:text-orange-smoked transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="flex flex-col space-y-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="font-playfair text-xl text-cream hover:text-orange-smoked transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-4 pt-6 border-t border-cream/10">
                <a
                  href="tel:+14026398310"
                  className="flex items-center justify-center space-x-2 text-cream hover:text-orange-smoked font-medium text-base transition-colors py-2"
                >
                  <Phone className="h-5 w-5 text-orange-smoked" />
                  <span>(402) 639-8310</span>
                </a>
                <a
                  href="#order"
                  onClick={() => setIsOpen(false)}
                  className="bg-orange-smoked hover:bg-honey text-cream font-bold text-center py-3 rounded-full text-sm tracking-wider uppercase transition-all duration-300 shadow-md shadow-orange-smoked/20"
                >
                  Order Online
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
