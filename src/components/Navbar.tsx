"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  // Shrink the navbar slightly on scroll
  const headerHeight = useTransform(scrollY, [0, 100], ["100px", "70px"]);
  const headerBg = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0.95)", "rgba(255, 255, 255, 0.98)"]);
  const headerShadow = useTransform(scrollY, [0, 100], ["none", "0 4px 30px rgba(10, 25, 47, 0.05)"]);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (v) => setIsScrolled(v > 50));
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.header 
      style={{ height: headerHeight, backgroundColor: headerBg, boxShadow: headerShadow }}
      className="fixed top-0 left-0 w-full z-50 flex items-center border-b border-prestige-navy/5 backdrop-blur-xl transition-all"
    >
      <div className="max-w-7xl mx-auto px-8 w-full flex justify-between items-center">
        
        {/* Prestige Typographic Logo */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="flex flex-col">
            <span className="font-serif text-3xl md:text-4xl text-prestige-navy leading-none tracking-tight group-hover:text-prestige-bronze transition-colors duration-500">Hollonghabi</span>
            <span className="font-sans text-[9px] md:text-[10px] text-prestige-navy/60 tracking-[0.3em] uppercase mt-1">Tea Estate Pvt. Ltd.</span>
          </div>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10 font-sans text-xs tracking-widest uppercase font-semibold text-prestige-navy/80">
          <Link href="/" className="hover:text-prestige-bronze transition-colors">Home</Link>
          <Link href="/estate" className="hover:text-prestige-bronze transition-colors">Infrastructure</Link>
          <Link href="/catalog" className="hover:text-prestige-bronze transition-colors">Specifications</Link>
          <Link href="/wholesale" className="px-6 py-3 bg-prestige-navy text-white hover:bg-prestige-bronze hover:shadow-lg hover:shadow-prestige-bronze/20 transition-all duration-300">
            Request Quote
          </Link>
        </div>

      </div>
    </motion.header>
  );
}
