"use client";

import { motion } from "framer-motion";

const brands = [
  { name: "YUG (Tanvi Exports)", region: "Rajkot", logo: "/yug.png" },
  { name: "Surya Gold", region: "Mumbai", logo: "/surya.png" },
  { name: "Agrim Jewels", region: "Coimbatore", logo: "/agrim.png" },
  { name: "Indo Italian Jewellery", region: "Rajkot", logo: "/indo.png" },
  { name: "Machine Chain", region: "Mumbai", logo: "/machine.png" },
  { name: "Fancy Chain", region: "Mumbai", logo: "/fancy.png" },
];

export default function Wholesale() {
  return (
    <section id="wholesale" className="py-32 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="font-cinzel text-4xl md:text-6xl text-cream mb-6">
            Trusted by India&apos;s finest <br /> jewellery houses
          </h2>
          <p className="text-gold tracking-[0.2em] text-sm md:text-base">
            Ambica Jewellers distributes for leading brands across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {brands.map((brand, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-12 text-center group hover:border-gold transition-all duration-500"
            >
              <div className="h-20 flex items-center justify-center mb-8">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-full max-w-[160px] object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ clipPath: "inset(3%)" }}
                />
              </div>
              <h4 className="font-cinzel text-xl text-cream mb-2">{brand.name}</h4>
              <span className="text-[0.6rem] tracking-[0.3em] text-gold uppercase">{brand.region}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a 
            href="#contact" 
            className="inline-block px-10 py-4 bg-gold text-bg uppercase tracking-[0.3em] text-[0.8rem] hover:bg-white transition-all duration-500"
          >
            Become a Distribution Partner &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
