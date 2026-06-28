"use client";

import React from "react";
import { Flame, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      {/* Flame glow behind logo */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-smoked/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/[0.07]">
          
          {/* Column 1: Brand Info */}
          <div className="flex flex-col space-y-4">
            <a href="#" className="flex items-center space-x-2 group">
              <Flame className="h-8 w-8 text-orange-smoked group-hover:text-honey transition-colors" />
              <div className="flex flex-col">
                <span className="font-bebas text-2xl tracking-wider text-cream">
                  LAKE GEORGE FAT BBQ
                </span>
                <span className="font-playfair text-[10px] tracking-widest text-honey leading-none uppercase">
                  Shack & Breakfast Diner
                </span>
              </div>
            </a>
            <p className="font-inter text-cream/60 text-xs sm:text-sm leading-relaxed pt-2">
              Serving up Colorado&apos;s finest slow-smoked Texas-style barbecue and home-style breakfast plates with true roadside diner hospitality. Worth every mile.
            </p>
            {/* Stars rating badge */}
            <div className="pt-2 flex items-center space-x-2">
              <div className="flex text-honey">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-honey" />
                ))}
              </div>
              <span className="text-xs font-semibold text-cream">
                4.6 / 5.0 Rating (550+)
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="font-bebas text-lg tracking-wider text-honey mb-6">NAVIGATION</h4>
            <ul className="space-y-3 text-xs sm:text-sm font-inter text-cream/70">
              <li>
                <a href="#menu" className="hover:text-orange-smoked transition-colors">Our Menu</a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-smoked transition-colors">Story & Heritage</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-orange-smoked transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-orange-smoked transition-colors">Guest Reviews</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-orange-smoked transition-colors">Diner Gallery</a>
              </li>
              <li>
                <a href="#location" className="hover:text-orange-smoked transition-colors">Location & Hours</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Info */}
          <div>
            <h4 className="font-bebas text-lg tracking-wider text-honey mb-6">OPENING HOURS</h4>
            <div className="space-y-4 text-xs sm:text-sm font-inter text-cream/70">
              <div>
                <span className="font-semibold text-cream block">Thursday - Sunday</span>
                <span className="text-xs text-cream/50 mt-1 block">Breakfast: 7:00 AM - 11:30 AM</span>
                <span className="text-xs text-cream/50 block">BBQ Menu: 11:30 AM - 8:00 PM</span>
              </div>
              <div>
                <span className="font-semibold text-cream/40 block">Monday - Wednesday</span>
                <span className="text-xs text-cream/40 block">Closed (Smoker Maintenance)</span>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-bebas text-lg tracking-wider text-honey mb-2">GET IN TOUCH</h4>
            <div className="text-xs sm:text-sm font-inter text-cream/70 space-y-2">
              <p>
                <strong>Address:</strong> 38255 US-24, Lake George, CO 80827
              </p>
              <p>
                <strong>Phone:</strong> <a href="tel:+14026398310" className="hover:text-orange-smoked transition-colors">+1 (402) 639-8310</a>
              </p>
            </div>
            
            {/* Social media icons */}
            <div className="pt-2 flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-orange-smoked text-cream transition-colors flex items-center justify-center border border-white/10"
                aria-label="Facebook Link"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-orange-smoked text-cream transition-colors flex items-center justify-center border border-white/10"
                aria-label="Instagram Link"
              >
                <svg className="h-4 w-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-orange-smoked text-cream transition-colors flex items-center justify-center border border-white/10"
                aria-label="Twitter Link"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/40 font-inter space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Lake George Fat BBQ Shack & Breakfast Diner. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-orange-smoked transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-orange-smoked transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-orange-smoked transition-colors">Catering Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
