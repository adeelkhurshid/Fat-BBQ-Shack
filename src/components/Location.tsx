"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Car, Compass } from "lucide-react";

export default function Location() {
  const amenities = [
    { text: "Spacious Free Parking (RVs & trailers welcome)", icon: Car },
    { text: "Easy US-24 Highway Access", icon: Compass },
    { text: "Drive-through window open for fast ordering", icon: MapPin },
  ];

  return (
    <section id="location" className="py-24 bg-[#181818] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-orange-smoked font-bold text-xs tracking-widest uppercase block mb-3">
                FIND US & CONTACT
              </span>
              <h2 className="font-bebas text-4xl sm:text-5xl tracking-wider text-cream leading-tight">
                Stop by the Diner & Pit
              </h2>
              <div className="h-1 w-20 bg-orange-smoked my-6" />

              <p className="font-inter text-cream/70 text-sm sm:text-base leading-relaxed mb-8">
                Located right off US-24 in Lake George, Colorado. We are the perfect pitstop for breakfast before a hike, or slow-smoked BBQ on your drive home.
              </p>

              {/* Information Cards */}
              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-smoked/10 border border-orange-smoked/20 text-orange-smoked flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bebas text-lg tracking-wider text-cream">ADDRESS</h4>
                    <p className="font-inter text-cream/80 text-sm mt-1">
                      38255 US-24, Lake George, CO 80827
                    </p>
                    <span className="text-honey text-[11px] font-bold uppercase tracking-wider block mt-0.5">
                      Easy Highway 24 Pull-Off
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-smoked/10 border border-orange-smoked/20 text-orange-smoked flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bebas text-lg tracking-wider text-cream">PHONE</h4>
                    <a
                      href="tel:+14026398310"
                      className="font-inter text-cream/80 text-sm mt-1 hover:text-orange-smoked transition-colors block"
                    >
                      +1 (402) 639-8310
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-smoked/10 border border-orange-smoked/20 text-orange-smoked flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bebas text-lg tracking-wider text-cream">OPENING HOURS</h4>
                    <div className="font-inter text-cream/80 text-sm mt-1 space-y-1">
                      <div className="flex justify-between w-48">
                        <span className="font-semibold text-honey">Thu - Sun:</span>
                        <span>7:00 AM - 8:00 PM</span>
                      </div>
                      <div className="flex justify-between w-48 text-cream/40">
                        <span>Mon - Wed:</span>
                        <span>Closed (Pit Resting)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Amenities bullet points */}
              <div className="mt-8 pt-8 border-t border-white/[0.07] space-y-3">
                {amenities.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-center space-x-2.5 text-xs text-cream/70 font-inter">
                      <Icon className="h-4 w-4 text-orange-smoked flex-shrink-0" />
                      <span>{item.text}</span>
                    </div>
                  );
                })}
              </div>

            </motion.div>
          </div>

          {/* Right Column: Embedded Styled Map */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative h-[450px] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-charcoal group"
            >
              {/* Dark Styled Map Iframe */}
              <iframe
                title="Lake George Fat BBQ Shack Google Maps Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3111.4593952796225!2d-105.3554888241857!3d38.9806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8714b9b7754f9a0f%3A0x67db2cc4e976db57!2s38255%20US-24%2C%20Lake%20George%2C%20CO%2080827!5e0!3m2!1sen!2sus!4v1703812300000!5m2!1sen!2sus"
                className="w-full h-full border-0 transition-opacity duration-300"
                style={{
                  filter: "grayscale(1) invert(0.92) contrast(1.2) sepia(0.15) hue-rotate(335deg)",
                }}
                allowFullScreen
                loading="lazy"
              />

              {/* Map Floating label overlay */}
              <div className="absolute top-4 left-4 bg-charcoal/90 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xl pointer-events-none">
                <span className="text-[9px] text-honey font-bold tracking-widest uppercase block">
                  ROUTE GUIDE
                </span>
                <span className="font-bebas text-cream text-sm tracking-wide">
                  West of Colorado Springs on Highway 24
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
