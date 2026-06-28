"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, Award } from "lucide-react";

interface Review {
  quote: string;
  author: string;
  source: string;
  rating: number;
  type: string;
}

export default function Reviews() {
  const reviews: Review[] = [
    {
      quote: "The Pitmaster Sandwich was the best BBQ sandwich I've ever had in my life. The combination of pulled pork and brisket with that sweet slaw was absolute perfection.",
      author: "Johnathan M.",
      source: "Google Local Guide",
      rating: 5,
      type: "Road Tripper",
    },
    {
      quote: "One of the best BBQ restaurants I've ever eaten at, and trust me, I'm from Texas! The smoke ring on the brisket was beautiful, and the bark was packed with peppery flavor.",
      author: "Sarah D.",
      source: "Yelp Reviewer",
      rating: 5,
      type: "BBQ Enthusiast",
    },
    {
      quote: "The owners made us feel right at home the moment we walked in. Incredible breakfast diner plates in the morning, and the kid-friendly atmosphere was perfect for our family.",
      author: "The Miller Family",
      source: "TripAdvisor",
      rating: 5,
      type: "Colorado Tourist",
    },
    {
      quote: "Worth every single mile and every minute of the wait! The smoked brisket burnt ends are like candy. Make sure to try their scratch Mac & Cheese too!",
      author: "Robert K.",
      source: "Google Reviewer",
      rating: 5,
      type: "Motorcycle Rider",
    },
  ];

  const [current, setCurrent] = useState(0);

  const handleNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const handlePrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <section id="reviews" className="py-24 bg-charcoal relative overflow-hidden">
      {/* Background Graphic elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-orange-smoked/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-honey/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Aggregated Rating Card */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-[#181818] border border-white/10 p-8 rounded-3xl shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-smoked/10 rounded-bl-full pointer-events-none" />
              <span className="text-orange-smoked font-bold text-xs tracking-widest uppercase block mb-3">
                GUEST REVIEWS
              </span>
              <h2 className="font-bebas text-4xl sm:text-5xl tracking-wider text-cream">
                Loved by Hundreds of Travelers
              </h2>
              <div className="h-1 w-20 bg-orange-smoked my-6 mx-auto lg:mx-0 rounded-full" />
              
              <div className="flex flex-col items-center lg:items-start space-y-4">
                <div className="flex items-baseline space-x-2">
                  <span className="text-6xl sm:text-7xl font-bebas text-cream">4.6</span>
                  <span className="text-2xl font-bebas text-cream/40">/ 5</span>
                </div>

                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-honey fill-honey" />
                  ))}
                </div>

                <p className="font-inter text-cream/70 text-sm leading-relaxed">
                  Based on over <strong>550+ authentic reviews</strong> across Google Maps, Yelp, and TripAdvisor. We pride ourselves on consistent high quality and warm hospitality.
                </p>

                <div className="pt-4 flex items-center space-x-3 w-full border-t border-white/[0.07] justify-center lg:justify-start">
                  <Award className="h-5 w-5 text-honey animate-pulse" />
                  <span className="text-xs uppercase tracking-widest font-semibold text-honey">
                    Highest-Rated BBQ in Lake George, CO
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Carousel */}
          <div className="lg:col-span-7 flex flex-col justify-between min-h-[350px]">
            <div className="relative">
              <Quote className="absolute -top-12 -left-8 h-20 w-20 text-orange-smoked/10 pointer-events-none" />

              <div className="min-h-[220px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="font-inter"
                  >
                    {/* Stars */}
                    <div className="flex space-x-1 mb-6">
                      {[...Array(reviews[current].rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-honey fill-honey" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-xl sm:text-2xl font-playfair italic text-cream leading-relaxed font-light">
                      &ldquo;{reviews[current].quote}&rdquo;
                    </p>

                    {/* Author & Source */}
                    <div className="mt-8 flex items-center space-x-4">
                      <div className="w-10 h-10 bg-orange-smoked/10 border border-orange-smoked/20 text-orange-smoked font-bebas text-lg flex items-center justify-center rounded-full">
                        {reviews[current].author[0]}
                      </div>
                      <div>
                        <h4 className="font-bebas text-lg tracking-wide text-cream">
                          {reviews[current].author}
                        </h4>
                        <p className="text-xs text-cream/50 uppercase tracking-widest mt-0.5">
                          {reviews[current].type} • <span className="text-honey font-bold">{reviews[current].source}</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Slider Navigation */}
            <div className="flex items-center space-x-4 mt-8 justify-center lg:justify-start">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-white/10 bg-[#181818] hover:bg-orange-smoked hover:border-orange-smoked text-cream transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-white/10 bg-[#181818] hover:bg-orange-smoked hover:border-orange-smoked text-cream transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="text-xs text-cream/40 font-inter ml-2">
                {current + 1} / {reviews.length}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
