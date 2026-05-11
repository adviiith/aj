"use client";

export default function Marquee() {
  const items = [
    "FINE DESIGNER JEWELLERY",
    "EST. SRI GANGANAGAR",
    "RETAIL & WHOLESALE",
    "CRAFTED IN GOLD",
    "SINCE 1995",
  ];

  return (
    <section className="py-6 bg-black border-y border-gold/20 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex shrink-0 items-center">
            {items.map((item, index) => (
              <span 
                key={index} 
                className="font-cinzel text-xs md:text-lg text-gold/40 tracking-[0.4em] mx-6 md:mx-12"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
