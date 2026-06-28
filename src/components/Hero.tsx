"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Flame, Users, Award } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background Image with Parallax & Zoom Effect */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 ease-out scale-105"
          style={{
            backgroundImage: "url('/images/hero_bbq_smoker.png')",
          }}
        />
        {/* Cinematic dark gradients overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-transparent to-charcoal/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Tagline Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-orange-smoked/15 border border-orange-smoked/30 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm"
          >
            <Flame className="h-4 w-4 text-orange-smoked animate-bounce" />
            <span className="text-honey font-bold text-xs tracking-widest uppercase">
              Where every road trip deserves unforgettable BBQ
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-8xl font-bebas tracking-wide text-cream max-w-5xl leading-[0.95]"
          >
            Authentic Slow-Smoked BBQ <br />
            <span className="text-orange-smoked drop-shadow-lg">Worth Every Mile</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-base sm:text-lg md:text-xl text-cream/80 max-w-3xl font-inter font-light leading-relaxed"
          >
            From legendary Pitmaster sandwiches to hearty country breakfasts, every meal is crafted
            with slow-smoked perfection and served with genuine Colorado hospitality.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto"
          >
            <a
              href="#order"
              className="w-full sm:w-auto bg-orange-smoked hover:bg-honey text-cream font-bold px-10 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-105 shadow-xl shadow-orange-smoked/30 text-center"
            >
              Order Online
            </a>
            <a
              href="#menu"
              className="w-full sm:w-auto border border-cream/30 hover:border-orange-smoked bg-white/5 hover:bg-white/10 text-cream font-bold px-10 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-105 backdrop-blur-sm text-center"
            >
              View Menu
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={itemVariants}
            className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 pt-8 border-t border-cream/10 w-full max-w-5xl"
          >
            {/* Badge 1 */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex items-center text-honey mb-1">
                <Star className="h-5 w-5 fill-honey" />
                <span className="font-bebas text-lg ml-1">4.6 RATING</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-cream/50">Google & Yelp Reviews</span>
            </div>

            {/* Badge 2 */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex items-center text-honey mb-1">
                <Users className="h-5 w-5" />
                <span className="font-bebas text-lg ml-1">550+ GUESTS</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-cream/50">Happy Dining Reviews</span>
            </div>

            {/* Badge 3 */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex items-center text-honey mb-1">
                <Award className="h-5 w-5" />
                <span className="font-bebas text-lg ml-1">LOCAL FAVORITE</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-cream/50">Lake George, CO</span>
            </div>

            {/* Badge 4 */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex items-center text-honey mb-1">
                <Flame className="h-5 w-5" />
                <span className="font-bebas text-lg ml-1">100% SLOW-SMOKED</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-cream/50">Texas Style Pit BBQ</span>
            </div>

            {/* Badge 5 */}
            <div className="hidden md:flex flex-col items-center justify-center text-center col-span-1">
              <div className="flex items-center text-honey mb-1">
                <span className="font-bebas text-lg">DRIVE-THRU</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-cream/50">Quick Highway Stop</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
        <a href="#features" className="flex flex-col items-center text-cream/50 hover:text-orange-smoked">
          <span className="text-[9px] uppercase tracking-widest font-semibold mb-2">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-orange-smoked rounded-full"
          />
        </a>
      </div>
    </section>
  );
}
