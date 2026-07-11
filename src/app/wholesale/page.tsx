"use client";

import { motion } from "framer-motion";
import { Building2, Mail, Phone } from "lucide-react";

export default function WholesalePage() {
  return (
    <main className="min-h-screen pt-16 pb-32 bg-prestige-gray">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-20"
        >
          <span className="inline-block text-prestige-bronze font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">Commercial</span>
          <h1 className="text-5xl md:text-6xl font-serif text-prestige-navy mb-6">Request Bulk Quote</h1>
          <p className="text-prestige-navy/60 max-w-2xl font-light text-lg">Submit your requirements to our commercial export team. We will provide detailed pricing, volume availability, and CIF shipping estimates within 24 hours.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-8 bg-white p-12 shadow-xl shadow-prestige-navy/5 border-t-4 border-prestige-navy"
          >
            <form className="space-y-10">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-[10px] font-bold text-prestige-navy/50 uppercase tracking-[0.2em] mb-3">First Name</label>
                  <input type="text" className="w-full bg-prestige-gray border border-prestige-navy/10 p-4 text-sm font-medium text-prestige-navy focus:outline-none focus:border-prestige-bronze focus:ring-1 focus:ring-prestige-bronze transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-prestige-navy/50 uppercase tracking-[0.2em] mb-3">Last Name</label>
                  <input type="text" className="w-full bg-prestige-gray border border-prestige-navy/10 p-4 text-sm font-medium text-prestige-navy focus:outline-none focus:border-prestige-bronze focus:ring-1 focus:ring-prestige-bronze transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-[10px] font-bold text-prestige-navy/50 uppercase tracking-[0.2em] mb-3">Corporate Email</label>
                  <input type="email" className="w-full bg-prestige-gray border border-prestige-navy/10 p-4 text-sm font-medium text-prestige-navy focus:outline-none focus:border-prestige-bronze focus:ring-1 focus:ring-prestige-bronze transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-prestige-navy/50 uppercase tracking-[0.2em] mb-3">Company Name</label>
                  <input type="text" className="w-full bg-prestige-gray border border-prestige-navy/10 p-4 text-sm font-medium text-prestige-navy focus:outline-none focus:border-prestige-bronze focus:ring-1 focus:ring-prestige-bronze transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-prestige-navy/50 uppercase tracking-[0.2em] mb-3">Tea Grades Required & Estimated Volume</label>
                <textarea rows={5} placeholder="e.g. 2000kg of CTC BP, 500kg of Orthodox TGFOP..." className="w-full bg-prestige-gray border border-prestige-navy/10 p-4 text-sm font-medium text-prestige-navy focus:outline-none focus:border-prestige-bronze focus:ring-1 focus:ring-prestige-bronze transition-all resize-none"></textarea>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-prestige-navy/50 uppercase tracking-[0.2em] mb-3">Target Port of Destination (CIF)</label>
                <input type="text" placeholder="Leave blank for FOB" className="w-full bg-prestige-gray border border-prestige-navy/10 p-4 text-sm font-medium text-prestige-navy focus:outline-none focus:border-prestige-bronze focus:ring-1 focus:ring-prestige-bronze transition-all" />
              </div>

              <button type="button" className="w-full py-5 bg-prestige-navy text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-prestige-bronze transition-colors duration-500">
                Submit Corporate Inquiry
              </button>

            </form>
          </motion.div>

          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-4"
          >
            <div className="bg-prestige-navy p-12 text-white sticky top-32">
              <h3 className="text-3xl font-serif mb-10 border-b border-white/10 pb-6 text-prestige-bronze">Corporate Directory</h3>
              
              <div className="space-y-10">
                <div className="flex flex-col gap-3">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-prestige-bronze font-bold">Headquarters</span>
                  <p className="text-sm text-white/70 font-light leading-relaxed">
                    Hollonghabi Tea Estate Pvt. Ltd.<br/>
                    South Amolapatty, Mohanaghat<br/>
                    Dibrugarh, Assam, India
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-prestige-bronze font-bold">Commercial Sales</span>
                  <p className="text-sm text-white/70 font-light leading-relaxed">
                    +91 (0) 373 200 0000
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-prestige-bronze font-bold">Export Inquiries</span>
                  <p className="text-sm text-prestige-bronze font-light leading-relaxed hover:text-white transition-colors cursor-pointer">
                    exports@hollonghabi.com
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
