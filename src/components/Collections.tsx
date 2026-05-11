"use client";

import { motion } from "framer-motion";

const categories = [
  { id: "bridal", name: "Bridal Sets", img: "/2.png", span: "row-span-2" },
  { id: "necklaces", name: "Necklaces", img: "/1.png", span: "" },
  { id: "earrings", name: "Earrings", img: "/3.png", span: "" },
  { id: "bangles", name: "Bangles", img: "/4.png", span: "col-span-2" },
  { id: "rings", name: "Rings", img: "/5.png", span: "" },
];

export default function Collections() {
  return (
    <section id="collections" className="py-32 bg-bg px-0">
      <div className="text-center mb-20 px-6">
        <span className="text-[0.6rem] tracking-[0.6em] text-gold uppercase">The Collections</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[400px] w-full">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className={`relative group overflow-hidden cursor-none bg-black border-[0.5px] border-gold/10 ${cat.span}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={cat.img} 
              alt={cat.name} 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] p-10 flex items-end">
              <h3 className="font-cinzel text-2xl text-gold tracking-widest">{cat.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
