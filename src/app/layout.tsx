import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Hollonghabi Tea Estate | Premium Bulk Export",
  description: "Global B2B supplier of premium Assam CTC and Orthodox teas. Direct from our Dibrugarh estate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased selection:bg-prestige-bronze selection:text-white font-sans bg-prestige-gray`}>
        
        <Navbar />

        {/* Content pushed down by fixed navbar */}
        <div className="pt-[100px]">
          {children}
        </div>
        
        {/* Prestige Footer */}
        <footer className="bg-prestige-navy text-white pt-24 pb-12 mt-32 border-t-4 border-prestige-bronze">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
            <div>
              <div className="flex flex-col mb-8">
                <span className="font-serif text-3xl text-white leading-none tracking-tight mb-2">Hollonghabi</span>
                <span className="font-sans text-[10px] text-prestige-bronze tracking-[0.3em] uppercase">Tea Estate Pvt. Ltd.</span>
              </div>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                Premium Assam tea directly from our estate in Dibrugarh. A legacy of quality, trusted by global blenders and importers.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg text-prestige-bronze mb-6">Infrastructure</h4>
              <ul className="space-y-4 text-sm text-white/70 font-light">
                <li className="hover:text-white transition-colors cursor-pointer">Manufacturing Capacity</li>
                <li className="hover:text-white transition-colors cursor-pointer">Quality Certifications</li>
                <li className="hover:text-white transition-colors cursor-pointer">Global Logistics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg text-prestige-bronze mb-6">Our Products</h4>
              <ul className="space-y-4 text-sm text-white/70 font-light">
                <li className="hover:text-white transition-colors cursor-pointer">CTC Bulk Grades</li>
                <li className="hover:text-white transition-colors cursor-pointer">Orthodox Selection</li>
                <li className="hover:text-white transition-colors cursor-pointer">Export Packaging</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg text-prestige-bronze mb-6">Corporate Office</h4>
              <ul className="space-y-4 text-sm text-white/70 font-light">
                <li>South Amolapatty, Mohanaghat<br/>Dibrugarh, Assam, India</li>
                <li className="text-prestige-bronze hover:text-white transition-colors cursor-pointer">exports@hollonghabi.com</li>
                <li>+91 (0) 373 200 0000</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-8 mt-24 pt-8 border-t border-white/10 text-center text-xs text-white/40 font-light uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Hollonghabi Tea Estate Pvt. Ltd. All Rights Reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
