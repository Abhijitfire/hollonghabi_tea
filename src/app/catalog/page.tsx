"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

const ctcGrades = [
  { grade: "BOP", name: "Broken Orange Pekoe", specs: "Primary grade, granular, heavy cup.", moq: "500 Kg" },
  { grade: "BP", name: "Broken Pekoe", specs: "Popular grade, slightly larger than BOP, good strength.", moq: "500 Kg" },
  { grade: "OF", name: "Orange Fannings", specs: "Smaller granular size, very quick infusion, strong liquor.", moq: "1000 Kg" },
  { grade: "PD", name: "Pekoe Dust", specs: "Fine grains, excellent for teabag production.", moq: "1000 Kg" },
];

const orthodoxGrades = [
  { grade: "TGFOP", name: "Tippy Golden Flowery Orange Pekoe", specs: "Top grade, lots of golden tips, highly aromatic.", moq: "100 Kg" },
  { grade: "GFOP", name: "Golden Flowery Orange Pekoe", specs: "High quality whole leaf with fewer tips than TGFOP.", moq: "250 Kg" },
  { grade: "FBOP", name: "Flowery Broken Orange Pekoe", specs: "Broken orthodox leaf, strong flavor, sweet aroma.", moq: "250 Kg" },
];

export default function CatalogPage() {
  return (
    <main className="min-h-screen pt-16 pb-32 bg-prestige-gray">

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10"
        >
          <div>
            <span className="inline-block text-prestige-bronze font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">Portfolio</span>
            <h1 className="text-4xl md:text-6xl font-serif text-prestige-navy mb-6">Product Specifications</h1>
            <p className="text-prestige-navy/60 max-w-2xl font-light text-lg">Standard export grades available for wholesale allocation. Custom blending available upon request.</p>
          </div>
          <button className="flex items-center justify-center gap-4 px-8 py-4 bg-prestige-navy text-white hover:bg-prestige-bronze font-sans text-xs uppercase tracking-widest font-semibold transition-colors duration-500 group">
            <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" /> Download Catalog
          </button>
        </motion.div>

        {/* CTC Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="bg-white shadow-sm border-t-4 border-prestige-navy mb-16"
        >
          <div className="bg-prestige-navy p-10 text-white">
            <h2 className="text-3xl font-serif mb-2">CTC (Crush, Tear, Curl)</h2>
            <p className="text-sm text-white/60 font-light">High-volume production, ideal for strong blends and tea bags.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-prestige-gray border-b border-prestige-navy/10">
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">Grade</th>
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">Nomenclature</th>
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">Specifications</th>
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">MOQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-prestige-navy/5">
                {ctcGrades.map((item) => (
                  <tr key={item.grade} className="hover:bg-prestige-gray/50 transition-colors">
                    <td className="p-8 font-serif text-xl font-bold text-prestige-navy">{item.grade}</td>
                    <td className="p-8 text-prestige-navy text-sm font-medium">{item.name}</td>
                    <td className="p-8 text-prestige-navy/60 text-sm font-light">{item.specs}</td>
                    <td className="p-8 text-prestige-bronze font-semibold text-sm">{item.moq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Orthodox Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="bg-white shadow-sm border-t-4 border-prestige-bronze mb-24"
        >
          <div className="bg-prestige-bronze p-10 text-prestige-navy">
            <h2 className="text-3xl font-serif mb-2">Orthodox Grades</h2>
            <p className="text-sm text-prestige-navy/70 font-light">Premium whole and broken leaves, carefully rolled to preserve flavor complexity.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-prestige-gray border-b border-prestige-navy/10">
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">Grade</th>
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">Nomenclature</th>
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">Specifications</th>
                  <th className="p-8 text-xs font-bold text-prestige-navy uppercase tracking-[0.2em]">MOQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-prestige-navy/5">
                {orthodoxGrades.map((item) => (
                  <tr key={item.grade} className="hover:bg-prestige-gray/50 transition-colors">
                    <td className="p-8 font-serif text-xl font-bold text-prestige-navy">{item.grade}</td>
                    <td className="p-8 text-prestige-navy text-sm font-medium">{item.name}</td>
                    <td className="p-8 text-prestige-navy/60 text-sm font-light">{item.specs}</td>
                    <td className="p-8 text-prestige-bronze font-semibold text-sm">{item.moq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Packaging Info */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="bg-prestige-navy text-white p-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <h3 className="text-3xl font-serif text-prestige-bronze mb-8">Export Packaging</h3>
            <p className="text-white/70 text-sm leading-loose mb-6 font-light">
              All bulk orders are packed in standard multi-wall paper sacks with moisture-barrier inner liners to guarantee absolute freshness during sea freight. Standard bag weight varies between 20-30kg strictly dependent on the volumetric weight of the specific tea grade.
            </p>
            <p className="text-white/70 text-sm leading-loose font-light">
              Full palletization and shrink-wrapping are available upon request. We handle FOB Kolkata or direct CIF delivery to your designated port globally.
            </p>
          </div>
          <div className="h-[350px] shadow-2xl relative">
            <div className="absolute inset-0 bg-prestige-navy/30 mix-blend-multiply"></div>
            <img src="/corp_sacks.png" alt="Bulk Tea Packaging" className="w-full h-full object-cover filter grayscale-[10%]" />
          </div>
        </motion.div>

      </div>
    </main>
  );
}
