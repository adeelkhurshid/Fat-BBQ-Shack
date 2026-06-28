"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Clock, Heart, Award, ArrowUpRight, Scale, Check, Zap } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "14-Hour Slow Smoking",
      description: "We don't use electric smokers or liquid smoke. Our pitmaster slow-smokes all meats with local hardwood logs for deep wood-fired flavor.",
      icon: Flame,
    },
    {
      title: "Massive Portion Sizes",
      description: "No tiny tasting plates here. We serve true roadside portions. You will leave full, and you'll probably have a box to go.",
      icon: Scale,
    },
    {
      title: "Breakfast & BBQ Under One Roof",
      description: "Fuel your mornings with fluffy country biscuits and eggs, then return at noon for succulent burnt ends. We run two kitchens in perfect harmony.",
      icon: Zap,
    },
    {
      title: "Friendly Family Owners",
      description: "Locally owned and operated by friendly folks who greet every customer by name and make travelers feel right at home.",
      icon: Heart,
    },
    {
      title: "The Perfect Highway Stop",
      description: "Conveniently located right off US Highway 24. Easy pull-off parking for trailers, campers, motorcycles, and RVs with drive-through service.",
      icon: Clock,
    },
    {
      title: "Hometown Fresh Daily",
      description: "Everything is prepped fresh every morning. No reheating frozen commercial foods. When we run out of BBQ for the day, we close the smoker!",
      icon: Award,
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-[#181818] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-smoked/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Summary Title */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-orange-smoked font-bold text-xs tracking-widest uppercase block mb-3">
                THE FAT BBQ DIFFERENCE
              </span>
              <h2 className="font-bebas text-4xl sm:text-5xl tracking-wider text-cream leading-tight">
                Why Travelers & Locals Keep Coming Back
              </h2>
              <div className="h-1 w-20 bg-orange-smoked my-6" />
              <p className="font-inter text-cream/70 text-sm sm:text-base leading-relaxed mb-8">
                Lake George is home to beautiful nature, but when it comes to dining, there&apos;s only one spot locals recommend above all else. Here is why we are worth the drive.
              </p>

              {/* Mini Compare Table */}
              <div className="bg-charcoal border border-white/10 p-6 rounded-2xl">
                <h4 className="font-bebas text-lg tracking-wide text-honey mb-4 flex items-center">
                  <Check className="h-4 w-4 text-orange-smoked mr-2" /> Our Promise
                </h4>
                <ul className="space-y-3 text-xs sm:text-sm font-inter text-cream/80">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-orange-smoked rounded-full" />
                    <span>Real Hickory and Oak Logs Only</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-orange-smoked rounded-full" />
                    <span>No Preservatives or Additives</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-orange-smoked rounded-full" />
                    <span>Generous, Hearty Sized Meals</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-orange-smoked rounded-full" />
                    <span>Warm Roadside diner hospitality</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Right: Points Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {points.map((point, idx) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-6 bg-charcoal/40 border border-white/[0.07] hover:border-orange-smoked/35 hover:bg-charcoal/80 rounded-2xl transition-all duration-300 group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-orange-smoked/10 border border-orange-smoked/20 text-orange-smoked flex items-center justify-center flex-shrink-0 group-hover:bg-orange-smoked group-hover:text-cream transition-colors duration-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bebas text-xl tracking-wider text-cream flex items-center group-hover:text-orange-smoked transition-colors">
                          {point.title}
                          <ArrowUpRight className="h-3.5 w-3.5 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="font-inter text-cream/65 text-xs sm:text-sm mt-2 leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
