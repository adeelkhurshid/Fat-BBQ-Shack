"use client";

import React, { useState, useEffect } from "react";
import { Phone, ShoppingCart, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down 300px
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 pointer-events-none">
          
          {/* Scroll to Top */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="w-11 h-11 bg-charcoal/80 hover:bg-orange-smoked border border-white/10 hover:border-orange-smoked rounded-full flex items-center justify-center text-cream transition-all duration-300 shadow-xl cursor-pointer pointer-events-auto"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>

          {/* Call Restaurant */}
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.05 }}
            href="tel:+14026398310"
            className="w-12 h-12 bg-charcoal border border-orange-smoked/30 rounded-full flex items-center justify-center text-orange-smoked hover:bg-orange-smoked hover:text-cream transition-all duration-300 shadow-xl cursor-pointer pointer-events-auto"
            aria-label="Call Diner"
          >
            <Phone className="h-5 w-5" />
          </motion.a>

          {/* Order Online */}
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.1 }}
            href="#order"
            className="w-14 h-14 bg-orange-smoked hover:bg-honey text-cream rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl shadow-orange-smoked/45 cursor-pointer pointer-events-auto relative hover:scale-105"
            aria-label="Order Online"
          >
            <ShoppingCart className="h-6 w-6" />
            {/* Pulsing indicator */}
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-honey border-2 border-orange-smoked rounded-full animate-ping" />
          </motion.a>

        </div>
      )}
    </AnimatePresence>
  );
}
