"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Coffee, Salad, Smile } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Flame,
      title: "Slow-Smoked BBQ",
      description: "Low and slow for up to 14 hours for unforgettable, tender hickory flavor.",
      accent: "from-orange-smoked/20 to-orange-smoked/5",
      iconColor: "text-orange-smoked",
    },
    {
      icon: Coffee,
      title: "Breakfast Served",
      description: "Start your day with hearty diner plates, country biscuits, and fresh coffee.",
      accent: "from-honey/20 to-honey/5",
      iconColor: "text-honey",
    },
    {
      icon: Salad,
      title: "Fresh Daily",
      description: "All meats and signature sides prepared fresh daily in our kitchen.",
      accent: "from-forest/20 to-forest/5",
      iconColor: "text-forest",
    },
    {
      icon: Smile,
      title: "Friendly Hospitality",
      description: "Hometown diner service that makes every traveler and local feel like family.",
      accent: "from-amber-600/20 to-amber-600/5",
      iconColor: "text-amber-500",
    },
  ];

  return (
    <section id="features" className="py-24 bg-charcoal relative">
      {/* Decorative smoky blob in background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-smoked/5 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-honey/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-bebas text-4xl sm:text-5xl tracking-wider text-cream">
            The Secrets to Our Roadside Legend
          </h2>
          <div className="h-1 w-20 bg-orange-smoked mx-auto my-4 rounded-full" />
          <p className="font-inter text-cream/70 text-base sm:text-lg leading-relaxed">
            We don&apos;t cut corners. From our slow-smoked pit barbecue to our piping-hot breakfast diner staples,
            we take the time to do things right.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                whileHover={{ y: -8 }}
                className="relative bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-orange-smoked/50 rounded-2xl p-8 transition-colors duration-300 shadow-xl"
              >
                {/* Accent glow on top-left of card */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`} />

                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-charcoal border border-white/10 flex items-center justify-center mb-6`}>
                    <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="font-bebas text-2xl tracking-wide text-cream mb-3">
                    {feature.title}
                  </h3>
                  <p className="font-inter text-cream/65 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
