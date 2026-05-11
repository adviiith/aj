"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Gem, CircleDollarSign, Truck } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Certified Purity",
    desc: "Every piece comes with a certificate of authenticity and hallmark.",
  },
  {
    icon: <Gem className="w-8 h-8" />,
    title: "Designer Exclusives",
    desc: "In-house designs that you won't find anywhere else in the region.",
  },
  {
    icon: <CircleDollarSign className="w-8 h-8" />,
    title: "Wholesale Pricing",
    desc: "Unbeatable rates for retail partners and bulk distributors.",
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: "Pan-India Distribution",
    desc: "Seamless delivery network across Rajasthan, Punjab and beyond.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 bg-bg px-6 border-t border-gold/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {features.map((f, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="text-center group"
          >
            <div className="text-gold mb-6 flex justify-center group-hover:scale-110 transition-transform duration-500">
              {f.icon}
            </div>
            <h4 className="font-cinzel text-lg text-cream mb-4 tracking-widest">{f.title}</h4>
            <p className="text-cream/40 text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
