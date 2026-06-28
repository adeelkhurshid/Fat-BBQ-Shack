"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Heart, Sparkles, MapPin } from "lucide-react";

export default function About() {
  const highlights = [
    { title: "Slow-Smoked Meats", icon: Flame, text: "Smoking low and slow with oak and hickory logs daily." },
    { title: "Fresh Homemade Sides", icon: Sparkles, text: "Made from scratch every morning, from family recipes." },
    { title: "Family Atmosphere", icon: Heart, text: "A welcoming, cozy diner space for kids, families, and road-trippers." },
    { title: "Locally Loved", icon: MapPin, text: "The highest rated BBQ shack and breakfast spot in Lake George, CO." },
  ];

  return (
    <section id="about" className="py-24 bg-[#181818] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Storytelling */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-orange-smoked font-bold text-xs tracking-widest uppercase block mb-3">
                OUR STORY & HERITAGE
              </span>
              <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl tracking-wider text-cream leading-tight">
                A Hidden BBQ Gem in the <br />
                Heart of Lake George
              </h2>
              <div className="h-1 w-20 bg-orange-smoked my-6 rounded-full" />

              <p className="font-inter text-cream/80 text-base sm:text-lg leading-relaxed mb-6">
                Nestled along US Highway 24, <strong>Lake George Fat BBQ Shack & Breakfast Diner</strong> has become a legendary stop for weary travelers, campers, motorcyclists, and loyal locals alike. What started as a passion for authentic slow-smoked barbecue and country cooking has grown into one of Colorado’s highest-rated hidden culinary treasures.
              </p>
              <p className="font-inter text-cream/70 text-sm sm:text-base leading-relaxed mb-8">
                Our pitmasters pull all-nighters, monitoring the fires of our smoker to ensure every slab of brisket, rack of ribs, and shoulder of pork is smoked to juicy, meltingly-tender perfection. And when the sun rises, our diner kitchen comes alive, frying up crispy bacon, baking fluffy biscuits, and preparing thick, peppered country gravy for breakfast lovers seeking a hearty start to their Colorado mountain adventures.
              </p>

              {/* Highlights list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {highlights.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-orange-smoked/10 border border-orange-smoked/30 flex items-center justify-center text-orange-smoked mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bebas text-lg tracking-wide text-cream">
                          {item.title}
                        </h4>
                        <p className="font-inter text-cream/60 text-xs mt-0.5 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Image Composite Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Outer frame */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-10 group">
                <img
                  src="/images/diner_exterior.png"
                  alt="Lake George Fat BBQ Shack Exterior"
                  className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />

                {/* Floating Info inside Image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-charcoal/80 backdrop-blur-md border border-white/15 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-honey font-bold tracking-widest uppercase block">
                        ESTABLISHED SPOT
                      </span>
                      <span className="font-bebas text-cream text-lg tracking-wide">
                        38255 US-24, Lake George, CO
                      </span>
                    </div>
                    <div className="bg-orange-smoked text-cream font-bebas text-xs px-3 py-1 rounded">
                      WORTH THE DRIVE
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements behind image */}
              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-orange-smoked/40 rounded-tl-2xl pointer-events-none" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-honey/40 rounded-br-2xl pointer-events-none" />
              <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-smoked/10 rounded-full blur-[80px]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
