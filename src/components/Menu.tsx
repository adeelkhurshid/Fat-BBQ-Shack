"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Award } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
  isPopular?: boolean;
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState<"bbq" | "breakfast" | "sides">("bbq");

  const menuData: Record<"bbq" | "breakfast" | "sides", MenuItem[]> = {
    bbq: [
      {
        name: "The Pitmaster Sandwich",
        description: "Stacked high with slow-smoked pulled pork, brisket, creamy coleslaw, pickles, and our signature dark BBQ sauce on a toasted brioche bun.",
        price: "$16.99",
        image: "/images/pitmaster_sandwich.png",
        badge: "Legendary",
        isPopular: true,
      },
      {
        name: "Slow-Smoked Brisket Plate",
        description: "14-hour smoked beef brisket sliced thick, showing a perfect pink smoke ring and dark peppery bark. Served with pickles, onions, and garlic toast.",
        price: "$19.99",
        image: "/images/smoked_brisket_plate.png",
        badge: "Best Seller",
        isPopular: true,
      },
      {
        name: "Baby Back Ribs",
        description: "Fall-off-the-bone baby back pork ribs glazed with our honey smoked orange glaze. Served as a half rack or full rack.",
        price: "$18.99",
        image: "/images/hero_bbq_smoker.png",
      },
      {
        name: "Pulled Pork Sandwich",
        description: "Tender hickory-smoked pulled pork shoulder, hand-shredded and piled high with tangy vinegar coleslaw and sweet barbecue sauce.",
        price: "$13.99",
        image: "/images/pitmaster_sandwich.png",
      },
      {
        name: "Crispy Burnt Ends",
        description: "Double-smoked brisket point cubes tossed in sweet honey orange BBQ sauce and caramelized on the grill. Melt-in-your-mouth flavor.",
        price: "$17.49",
        image: "/images/hero_bbq_smoker.png",
        badge: "Pitmaster Choice",
      },
      {
        name: "The Three Meat Plate",
        description: "A colossal BBQ feast! Choose any three smoked meats (Brisket, Pulled Pork, Ribs, or Burnt Ends) served with two scratch sides.",
        price: "$24.99",
        image: "/images/smoked_brisket_plate.png",
      },
    ],
    breakfast: [
      {
        name: "Biscuits & Sausage Gravy",
        description: "Fluffy, freshly baked split buttermilk biscuits smothered in a rich, creamy, black peppered country sausage gravy.",
        price: "$10.99",
        image: "/images/biscuits_gravy.png",
        badge: "Diner Classic",
        isPopular: true,
      },
      {
        name: "The Country Breakfast Platter",
        description: "Two farm-fresh eggs cooked to order, crispy thick-cut applewood smoked bacon strips, skillet-seared hashbrowns, and buttered sourdough toast.",
        price: "$12.99",
        image: "/images/breakfast_platter.png",
        badge: "Morning Favorite",
        isPopular: true,
      },
      {
        name: "Giant Breakfast Burrito",
        description: "A warm flour tortilla stuffed with scrambled eggs, hashbrowns, melted cheddar cheese, and house-made smoked brisket. Smothered in green chili.",
        price: "$11.49",
        image: "/images/breakfast_platter.png",
      },
      {
        name: "The Mountain Man Feast",
        description: "Three eggs, two bacon strips, two sausage links, choice of hashbrowns or home fries, and a half order of biscuits and gravy. Fuel for the hike!",
        price: "$15.99",
        image: "/images/biscuits_gravy.png",
      },
    ],
    sides: [
      {
        name: "Gourmet Mac & Cheese",
        description: "Elbow macaroni baked in a rich, creamy five-cheese sauce topped with a golden, buttery panko breadcrumb crust.",
        price: "$4.99",
        image: "/images/hero_bbq_smoker.png",
        isPopular: true,
      },
      {
        name: "Southern Potato Salad",
        description: "Creamy red potatoes tossed with hard-boiled eggs, celery, red onions, sweet relish, and a classic mustard-mayo dressing.",
        price: "$3.99",
        image: "/images/pitmaster_sandwich.png",
      },
      {
        name: "Pit-Smoked Baked Beans",
        description: "Slow-baked navy beans infused with smoked brisket burnt ends, brown sugar, molasses, and smoked orange BBQ sauce.",
        price: "$4.49",
        image: "/images/smoked_brisket_plate.png",
        isPopular: true,
      },
      {
        name: "Crispy Fried Okra",
        description: "Fresh sliced okra cornmeal-breaded and fried golden brown. Served with a side of house cajun remoulade sauce.",
        price: "$4.99",
        image: "/images/diner_exterior.png",
      },
      {
        name: "Beer-Battered Onion Rings",
        description: "Thick-cut sweet onions dipped in a local craft beer batter and fried to light, extra-crispy perfection.",
        price: "$4.99",
        image: "/images/diner_exterior.png",
      },
    ],
  };

  const tabs = [
    { id: "bbq", label: "Featured BBQ" },
    { id: "breakfast", label: "Diner Breakfast" },
    { id: "sides", label: "Legendary Sides" },
  ] as const;

  return (
    <section id="menu" className="py-24 bg-charcoal relative">
      {/* Background accents */}
      <div className="absolute top-1/3 left-1/10 w-80 h-80 bg-orange-smoked/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/10 w-80 h-80 bg-honey/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-smoked font-bold text-xs tracking-widest uppercase block mb-3">
            SMOKED TO PERFECTION
          </span>
          <h2 className="font-bebas text-4xl sm:text-6xl tracking-wider text-cream">
            Explore Our Legendary Menu
          </h2>
          <div className="h-1 w-20 bg-orange-smoked mx-auto my-4 rounded-full" />
          <p className="font-inter text-cream/70 text-base leading-relaxed">
            Whether you&apos;re craving 14-hour smoked brisket at sunset or stack-high country biscuits at sunrise, we&apos;ve got a plate with your name on it.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-[#1a1a1a] p-1.5 rounded-full border border-white/10 shadow-inner">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 relative ${
                  activeTab === tab.id
                    ? "text-cream"
                    : "text-cream/50 hover:text-cream/80"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-orange-smoked rounded-full -z-10 shadow-lg shadow-orange-smoked/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {menuData[activeTab].map((item) => (
              <motion.div
                layout
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-[#181818] border border-white/10 hover:border-orange-smoked/40 rounded-2xl overflow-hidden flex flex-col justify-between group shadow-xl transition-all duration-300"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative h-56 overflow-hidden bg-charcoal">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Dark gradient inside image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    {/* Badge */}
                    {item.badge && (
                      <div className="absolute top-4 left-4 bg-orange-smoked text-cream text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded">
                        {item.badge}
                      </div>
                    )}

                    {/* Star badge for popular */}
                    {item.isPopular && (
                      <div className="absolute top-4 right-4 bg-honey/90 backdrop-blur-sm text-charcoal text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded flex items-center">
                        <Award className="h-3 w-3 mr-1 fill-charcoal" /> POPULAR
                      </div>
                    )}

                    {/* Price Tag Overlay */}
                    <div className="absolute bottom-4 right-4">
                      <span className="font-bebas text-cream text-2xl tracking-wider px-3 py-1 bg-charcoal/80 backdrop-blur-md rounded border border-white/15">
                        {item.price}
                      </span>
                    </div>
                  </div>

                  {/* Card details */}
                  <div className="p-6">
                    <h3 className="font-bebas text-2xl tracking-wide text-cream group-hover:text-orange-smoked transition-colors">
                      {item.name}
                    </h3>
                    <p className="font-inter text-cream/70 text-xs sm:text-sm mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Card CTA */}
                <div className="px-6 pb-6 pt-2 border-t border-white/[0.05] flex items-center justify-between">
                  <span className="text-[10px] text-cream/40 uppercase tracking-widest font-semibold">
                    Dine-in / Takeout
                  </span>
                  <a
                    href="#order"
                    className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-cream bg-orange-smoked/10 hover:bg-orange-smoked border border-orange-smoked/20 hover:border-orange-smoked px-4 py-2.5 rounded-full transition-all duration-300"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Order Now</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Small Notice */}
        <div className="text-center mt-12">
          <p className="text-cream/40 text-xs font-inter italic">
            * Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
          </p>
        </div>
      </div>
    </section>
  );
}
