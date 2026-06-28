"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { X, ZoomIn, Flame, Coffee } from "lucide-react";

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const galleryItems = [
    {
      src: "/images/hero_bbq_smoker.png",
      title: "Wood-Fired Smoker Pit",
      category: "pit",
      span: "md:col-span-2 md:row-span-2",
      description: "Our hickory-fed offset smoker where the magic happens low and slow.",
    },
    {
      src: "/images/pitmaster_sandwich.png",
      title: "The Pitmaster Sandwich",
      category: "bbq",
      span: "md:col-span-1 md:row-span-1",
      description: "Brisket, pulled pork, and coleslaw layered high on brioche.",
    },
    {
      src: "/images/biscuits_gravy.png",
      title: "Country Biscuits & Gravy",
      category: "breakfast",
      span: "md:col-span-1 md:row-span-1",
      description: "Fluffy buttermilk biscuits smothered in savory sausage gravy.",
    },
    {
      src: "/images/breakfast_platter.png",
      title: "The Diner Breakfast Platter",
      category: "breakfast",
      span: "md:col-span-1 md:row-span-2",
      description: "Sunny side eggs, crispy bacon, golden hashbrowns, and fresh coffee.",
    },
    {
      src: "/images/smoked_brisket_plate.png",
      title: "Texas-Style Smoked Brisket",
      category: "bbq",
      span: "md:col-span-2 md:row-span-1",
      description: "Thick-sliced brisket with perfect peppery bark and smoke ring.",
    },
    {
      src: "/images/diner_exterior.png",
      title: "Cozy Log-Cabin Diner",
      category: "interior",
      span: "md:col-span-1 md:row-span-1",
      description: "Our rustic roadside shack welcoming travelers off Highway 24.",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-[#181818] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-smoked font-bold text-xs tracking-widest uppercase block mb-3">
            VISUAL FEAST
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl tracking-wider text-cream">
            Inside the Pit & Diner
          </h2>
          <div className="h-1 w-20 bg-orange-smoked mx-auto my-4 rounded-full" />
          <p className="font-inter text-cream/70 text-base leading-relaxed">
            Take a look at how we craft our authentic recipes. Warning: Do not browse on an empty stomach!
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImage(item.src)}
              className={`relative overflow-hidden rounded-2xl border border-white/10 group cursor-pointer shadow-lg ${item.span}`}
            >
              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Zoom Button Icon */}
              <div className="absolute top-4 right-4 bg-charcoal/80 border border-white/15 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="h-4 w-4 text-cream" />
              </div>

              {/* Title and Category info */}
              <div className="absolute bottom-6 left-6 right-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center space-x-2 mb-1.5">
                  {item.category === "breakfast" ? (
                    <Coffee className="h-3.5 w-3.5 text-honey" />
                  ) : (
                    <Flame className="h-3.5 w-3.5 text-orange-smoked" />
                  )}
                  <span className="text-[9px] font-bold uppercase tracking-widest text-honey">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-bebas text-2xl tracking-wide text-cream">
                  {item.title}
                </h3>
                <p className="font-inter text-[11px] sm:text-xs text-cream/70 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 p-4 transition-all duration-300">
            {/* Close trigger backdrop */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveImage(null)} />
            
            {/* Close button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 z-110 w-12 h-12 bg-white/10 hover:bg-white/20 border border-white/15 rounded-full flex items-center justify-center text-cream transition-colors cursor-pointer"
              aria-label="Close image modal"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Modal Image container */}
            <div className="relative max-w-5xl max-h-[85vh] z-110 rounded-xl overflow-hidden border border-white/10">
              <img
                src={activeImage}
                alt="Selected Gallery Item"
                className="max-w-full max-h-[85vh] object-contain"
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
