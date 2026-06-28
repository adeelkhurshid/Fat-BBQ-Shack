"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FAQItem[] = [
    {
      question: "Do you serve breakfast?",
      answer: "Yes, we serve hearty diner breakfasts from 7:00 AM to 11:30 AM, Thursday through Sunday. Our morning favorites include freshly baked split buttermilk biscuits and country sausage gravy, breakfast burritos smothered in green chili, and classic skillet breakfast platters.",
    },
    {
      question: "Do you offer takeout?",
      answer: "Absolutely! You can call us ahead to place your order or order directly online through our website interface for quick packaging. We package all meats in butcher paper or hot-foil containers to preserve moisture and heat for your drive.",
    },
    {
      question: "Do you have drive-through?",
      answer: "Yes, we feature a convenient drive-through window right off US Highway 24. It is perfect for travelers, truck drivers, campers, or locals who want delicious slow-smoked BBQ or hot coffee and breakfast burritos without leaving their vehicles.",
    },
    {
      question: "What are your most popular BBQ items?",
      answer: "Our absolute legends are the Pitmaster Sandwich (pulled pork, smoked brisket, coleslaw, pickles, and sauce on brioche) and our 14-Hour Slow-Smoked Brisket Plate. For dessert-like BBQ, our caramelized burnt ends are highly recommended!",
    },
    {
      question: "Are large group orders and catering available?",
      answer: "Yes, we offer bulk meats by the pound (brisket, pulled pork, ribs) and giant side pans for family gatherings, weddings, camping trips, and local events. Please contact us at least 48 hours in advance for group orders exceeding 15 guests.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-charcoal relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-smoked font-bold text-xs tracking-widest uppercase block mb-3">
            QUESTIONS & ANSWERS
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl tracking-wider text-cream">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-20 bg-orange-smoked mx-auto my-4 rounded-full" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#181818] border border-white/10 hover:border-white/15 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between text-cream font-playfair hover:text-orange-smoked transition-colors focus:outline-none"
                >
                  <span className="font-semibold text-base sm:text-lg flex items-center">
                    <HelpCircle className="h-5 w-5 text-orange-smoked mr-3 flex-shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-cream/50 transition-transform duration-300 ${
                      isOpen ? "transform rotate-180 text-orange-smoked" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 font-inter text-cream/70 text-xs sm:text-sm leading-relaxed border-t border-white/[0.04]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
