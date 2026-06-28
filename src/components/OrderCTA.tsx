"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Phone, Flame } from "lucide-react";

export default function OrderCTA() {
  return (
    <section id="order" className="py-20 bg-charcoal relative overflow-hidden">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* Decorative smoky blobs */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-smoked/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 p-8 sm:p-12 md:p-16 rounded-3xl text-center relative overflow-hidden shadow-2xl backdrop-blur-md"
        >
          {/* Decorative flame icon on background */}
          <Flame className="absolute -top-10 -right-10 h-40 w-40 text-orange-smoked/5 pointer-events-none rotate-12" />
          
          <div className="max-w-2xl mx-auto">
            <span className="text-honey font-bold text-xs tracking-widest uppercase block mb-4">
              BRING THE BBQ HOME
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wider text-cream leading-tight">
              Ready to Feast? <br />
              <span className="text-orange-smoked">Order Online in Minutes</span>
            </h2>
            <p className="font-inter text-cream/80 text-sm sm:text-base md:text-lg mt-6 leading-relaxed">
              Craving our melt-in-your-mouth ribs or a giant breakfast burrito? Place your order online for fast pickup, or use our convenient US-24 highway drive-through window.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto">
              <a
                href="#order"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-orange-smoked hover:bg-honey text-cream font-bold px-10 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-105 shadow-xl shadow-orange-smoked/30"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Order Online Now</span>
              </a>
              <a
                href="tel:+14026398310"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 border border-cream/30 hover:border-orange-smoked bg-white/5 hover:bg-white/10 text-cream font-bold px-10 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
              >
                <Phone className="h-4 w-4 text-orange-smoked" />
                <span>Call (402) 639-8310</span>
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center space-x-6 text-xs text-cream/50 uppercase tracking-widest font-semibold font-inter">
              <span>⚡ Fresh Pickup</span>
              <span>•</span>
              <span>🚗 Drive-through Ready</span>
              <span>•</span>
              <span>📦 Large Group Catering</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
