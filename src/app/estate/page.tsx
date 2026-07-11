"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function EstatePage() {
  return (
    <main className="min-h-screen bg-prestige-gray pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-20 text-center"
        >
          <span className="inline-block text-prestige-bronze font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">Operations</span>
          <h1 className="text-5xl md:text-6xl font-serif text-prestige-navy mb-6">Estate & Infrastructure</h1>
          <div className="w-16 h-px bg-prestige-bronze mx-auto mb-6"></div>
          <p className="text-prestige-navy/60 max-w-2xl mx-auto font-light text-lg">Detailed specifications of our Dibrugarh manufacturing facility and estate capabilities.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Main Image */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-7 bg-white p-4 shadow-2xl shadow-prestige-navy/5 h-[600px] relative group"
          >
             <img 
              src="/corp_factory.png" 
              alt="Hollonghabi Factory Interior" 
              className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
            />
             <div className="absolute inset-4 ring-1 ring-white/20 pointer-events-none mix-blend-overlay"></div>
          </motion.div>

          {/* Specs Data */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="bg-white p-10 shadow-lg border-t-2 border-prestige-bronze"
            >
              <h2 className="text-2xl font-serif text-prestige-navy mb-8">Facility Specifications</h2>
              <ul className="space-y-8">
                {[
                  { title: "Location", desc: "South Amolapatty, Mohanaghat, Dibrugarh, Assam, India." },
                  { title: "Processing Lines", desc: "Dual line processing: State-of-the-art CTC manufacturing unit alongside a dedicated Orthodox processing floor." },
                  { title: "Annual Production Capacity", desc: "Exceeding 1.2 Million Kilograms of made tea." },
                  { title: "Management", desc: "Led by Directors Ranjit Kumar Baruah and Rumjhum Borooah. Recognized for excellent labor relations." }
                ].map((item, i) => (
                  <motion.li 
                    key={item.title}
                    initial={{ opacity: 0, opacity: 0 }}
                    animate={{ opacity: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 + (i * 0.15) }}
                    className="flex items-start gap-5"
                  >
                    <CheckCircle2 strokeWidth={1.5} className="w-5 h-5 text-prestige-bronze shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-prestige-navy text-sm uppercase tracking-wider mb-2 font-semibold">{item.title}</strong>
                      <span className="text-prestige-navy/70 text-sm font-light leading-relaxed block">{item.desc}</span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="bg-prestige-navy p-10 shadow-xl text-white relative"
            >
              <h2 className="text-2xl font-serif mb-6 text-prestige-bronze">Certifications</h2>
              <p className="text-sm text-white/70 font-light mb-8 leading-relaxed">
                Operating under strict agricultural and manufacturing guidelines to ensure global compliance for export.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="border border-white/20 p-6 text-center hover:bg-white/5 transition-colors">
                  <span className="block font-serif text-2xl mb-2 text-white">ISO 9001</span>
                  <span className="text-[10px] text-prestige-bronze tracking-[0.2em] uppercase">Quality Mgt</span>
                </div>
                <div className="border border-white/20 p-6 text-center hover:bg-white/5 transition-colors">
                  <span className="block font-serif text-2xl mb-2 text-white">FSSAI</span>
                  <span className="text-[10px] text-prestige-bronze tracking-[0.2em] uppercase">Food Safety</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </main>
  );
}
