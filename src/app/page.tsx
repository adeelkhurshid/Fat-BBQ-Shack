import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import Menu from "@/components/Menu";
import WhyChooseUs from "@/components/WhyChooseUs";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import OrderCTA from "@/components/OrderCTA";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatButtons from "@/components/FloatButtons";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
        <About />
        <Menu />
        <WhyChooseUs />
        <Reviews />
        <Gallery />
        <OrderCTA />
        <Location />
        <FAQ />
      </main>
      <Footer />
      <FloatButtons />
    </>
  );
}
