"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 bg-bg px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2 relative group">
          <div className="absolute inset-0 border border-gold/20 translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/1.png" 
            alt="Ambica Heritage" 
            className="relative z-10 w-full h-[400px] md:h-[600px] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
          />
        </div>
        
        <div className="lg:w-1/2">
          <span className="text-[0.6rem] tracking-[0.6em] text-gold uppercase mb-8 block">Our Story</span>
          <h2 className="font-cinzel text-4xl md:text-6xl text-cream mb-10 leading-tight">
            Crafting Legacy <br /> in the heart of <br /> Rajasthan.
          </h2>
          <div className="space-y-6 text-cream/60 font-jost text-lg leading-relaxed font-light">
            <p>
              Established in Sri Ganganagar, Ambica Jewellers has stood as a beacon of purity and designer excellence for over three decades. 
            </p>
            <p>
              What started as a boutique retail house has grown into one of the region&apos;s most trusted wholesale distributors, supplying India&apos;s finest jewellery to leading houses across Rajasthan and Punjab.
            </p>
            <p>
              Our philosophy is simple: Fine jewellery isn&apos;t just an accessory; it&apos;s an heirloom. From intricate Kundan sets to modern designer rings, every piece is a testament to our commitment to the craft.
            </p>
          </div>
          <div className="mt-12 flex gap-10 items-center">
            <div>
              <div className="font-cinzel text-3xl text-gold">1995</div>
              <div className="text-[0.6rem] tracking-widest uppercase text-cream/40">Established</div>
            </div>
            <div className="w-px h-10 bg-gold/20" />
            <div>
              <div className="font-cinzel text-3xl text-gold">500+</div>
              <div className="text-[0.6rem] tracking-widest uppercase text-cream/40">Retail Partners</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
