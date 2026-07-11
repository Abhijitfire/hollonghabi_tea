"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Factory, Globe2, Leaf } from "lucide-react";
import { useRef } from "react";

export default function Home() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <main className="min-h-screen">
      
      {/* Enterprise Prestige Hero Section */}
      <section ref={ref} className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-prestige-navy">
        
        {/* Parallax Background */}
        <motion.div style={{ y: yImage }} className="absolute inset-0 w-full h-full z-0">
          <div className="absolute inset-0 bg-prestige-navy/70 z-10 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-prestige-navy via-prestige-navy/80 to-transparent z-10"></div>
          <img src="/corp_field.png" alt="Hollonghabi Tea Estate" className="w-full h-full object-cover" />
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-8 relative z-20 w-full">
          <motion.div 
            style={{ opacity: opacityText }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-block text-prestige-bronze font-sans text-xs tracking-[0.4em] uppercase font-bold mb-6 border-b border-prestige-bronze/30 pb-2">
              Established Excellence. Dibrugarh, Assam.
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05] mb-8 drop-shadow-2xl">
              Global Supply. <br/>
              <span className="text-white/90 italic">Uncompromising Quality.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-12 max-w-xl leading-relaxed font-light">
              Direct from our estate to the world. We supply high-volume, premium grade CTC and Orthodox Assam teas to industry-leading blenders and importers.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/wholesale" className="px-10 py-5 bg-prestige-bronze text-prestige-navy font-bold text-sm tracking-widest uppercase hover:bg-white transition-colors duration-500 shadow-xl flex items-center justify-center gap-3 group">
                Request Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Prestige Metrics */}
      <section className="bg-white py-24 relative z-30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 divide-x divide-prestige-navy/10">
            {[
              { stat: "ISO 9001", label: "Certified Quality System" },
              { stat: "1.2M+", label: "Kg Annual Capacity" },
              { stat: "Export", label: "Ready Global Logistics" },
              { stat: "100%", label: "Single Estate Sourced" }
            ].map((metric, i) => (
              <motion.div 
                key={metric.stat}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="px-6 text-center group cursor-default"
              >
                <span className="block text-4xl md:text-5xl font-serif text-prestige-navy mb-4 group-hover:text-prestige-bronze transition-colors duration-500">{metric.stat}</span>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-prestige-navy/50">{metric.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="py-32 bg-prestige-gray relative">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-prestige-navy mb-6">The Hollonghabi Advantage</h2>
            <div className="w-16 h-1 bg-prestige-bronze mx-auto mb-8"></div>
            <p className="text-prestige-navy/60 max-w-2xl mx-auto font-light text-lg">Delivering reliable supply chains, consistent grading, and stringent quality control for our elite B2B partners worldwide.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {[
              { 
                icon: Factory, 
                title: "Modern Infrastructure", 
                desc: "State-of-the-art dual manufacturing lines for both CTC and Orthodox production, ensuring optimal processing regardless of weather conditions."
              },
              { 
                icon: Leaf, 
                title: "Strict Quality Control", 
                desc: "Every batch undergoes rigorous in-house tasting and laboratory analysis to meet international food safety and pesticide residue standards."
              },
              { 
                icon: Globe2, 
                title: "Global Logistics", 
                desc: "Seamless handling of export documentation, specialized moisture-barrier bulk packaging, and FOB/CIF shipping arrangements."
              }
            ].map((feature, i) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-12 shadow-sm hover:shadow-2xl hover:shadow-prestige-navy/5 transition-all duration-500 group border-t-4 border-transparent hover:border-prestige-bronze"
              >
                <feature.icon strokeWidth={1} className="w-12 h-12 text-prestige-bronze mb-8 group-hover:scale-110 transition-transform duration-700" />
                <h3 className="text-2xl font-serif text-prestige-navy mb-4">{feature.title}</h3>
                <p className="text-prestige-navy/60 text-sm leading-loose font-light">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
