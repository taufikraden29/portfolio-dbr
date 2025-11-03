import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Career from "./components/Career";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-inter bg-[#0B0F19] text-gray-100 scroll-smooth selection:bg-[#00FFC6]/30">
      <Navbar />
      <div className="pt-20 space-y-24">
        <Hero />
        <About />
        <Education />
        <Career />
        <Portfolio />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
