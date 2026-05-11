"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-bg px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="font-cinzel text-5xl md:text-7xl gold-gradient-text mb-12">
            Visit Our <br /> Vault
          </h2>
          
          <div className="space-y-12 mb-16">
            <div>
              <span className="text-[0.6rem] tracking-[0.5em] text-gold uppercase mb-4 block">Address</span>
              <p className="font-cinzel text-xl md:text-2xl text-cream leading-relaxed">
                Near Lakad Mandi Road, Opp Haryana Bhavan,<br /> 
                Sri Ganganagar, Rajasthan
              </p>
            </div>
            
            <div>
              <span className="text-[0.6rem] tracking-[0.5em] text-gold uppercase mb-4 block">Phone</span>
              <p className="font-cinzel text-xl md:text-2xl text-cream">+91 96800 00009</p>
            </div>
          </div>

          <div className="h-[300px] w-full bg-black border border-gold/20 flex items-center justify-center">
            <span className="font-cinzel text-[0.6rem] tracking-[0.5em] text-gold/30 uppercase">Dark Styled Map Placeholder</span>
          </div>
        </div>

        <div className="glass p-12 md:p-16">
          <h3 className="font-cinzel text-2xl text-cream tracking-widest mb-10 uppercase">Wholesale Enquiry</h3>
          <form className="space-y-8">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-transparent border-b border-gold/20 py-4 text-cream focus:outline-none focus:border-gold transition-colors placeholder:text-cream/20"
              />
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Company Name" 
                className="w-full bg-transparent border-b border-gold/20 py-4 text-cream focus:outline-none focus:border-gold transition-colors placeholder:text-cream/20"
              />
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="City" 
                className="w-full bg-transparent border-b border-gold/20 py-4 text-cream focus:outline-none focus:border-gold transition-colors placeholder:text-cream/20"
              />
            </div>
            <div className="relative">
              <select className="w-full bg-transparent border-b border-gold/20 py-4 text-cream/40 focus:outline-none focus:border-gold transition-colors appearance-none">
                <option value="">Product Interest</option>
                <option value="bridal">Bridal Sets</option>
                <option value="wholesale">Bulk Chains/Bangles</option>
                <option value="designer">Designer Exclusives</option>
              </select>
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Approx Order Volume" 
                className="w-full bg-transparent border-b border-gold/20 py-4 text-cream focus:outline-none focus:border-gold transition-colors placeholder:text-cream/20"
              />
            </div>
            <button 
              type="submit" 
              className="w-full py-5 bg-gold text-bg font-bold uppercase tracking-[0.4em] text-[0.8rem] hover:bg-white transition-all duration-500"
            >
              Submit Enquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
