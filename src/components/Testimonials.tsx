"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Aditi Sharma",
    quote: "The craftsmanship at Ambica is unparalleled. Their bridal set made my special day feel like a royal celebration. Truly Rajasthan's finest.",
  },
  {
    name: "Rajesh Mehta",
    quote: "As a boutique owner, Ambica's wholesale quality and distribution speed are the best in the region. Their designs sell themselves.",
  },
  {
    name: "Priyanka Kaur",
    quote: "Pure gold, pure trust. I've been coming here for 10 years, and every piece I've bought still shines as bright as the first day.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-bg relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((rev, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            viewport={{ once: true }}
            className="glass p-12 relative"
          >
            <span className="font-cinzel text-8xl text-gold opacity-10 absolute -top-4 left-6">&quot;</span>
            <p className="font-cormorant italic text-2xl text-cream/80 mb-10 leading-relaxed pt-10">
              {rev.quote}
            </p>
            <div className="font-cinzel text-[0.7rem] tracking-[0.4em] text-gold uppercase">
              {rev.name}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
