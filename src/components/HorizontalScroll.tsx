"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    title: "Heritage",
    desc: "Rooted in the royal aesthetics of Rajasthan, every piece tells a story of centuries-old craftsmanship.",
  },
  {
    title: "Design",
    desc: "Modern silhouettes meet traditional soul. Our designer exclusives are crafted for the contemporary woman.",
  },
  {
    title: "Purity",
    desc: "Every gram of gold is certified, every stone is ethically sourced. Trust is our most precious asset.",
  },
];

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = gsap.fromTo(
      containerRef.current,
      { x: 0 },
      {
        x: "-200vw",
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "2000 top",
          scrub: 0.6,
          pin: true,
          snap: 1 / (panels.length - 1),
        },
      }
    );

    return () => {
      pin.kill();
    };
  }, []);

  return (
    <section id="the-craft" ref={triggerRef} className="overflow-hidden bg-bg">
      <div ref={containerRef} className="flex w-[300vw] h-screen">
        {panels.map((panel, idx) => (
          <div 
            key={idx} 
            className="w-screen h-full flex items-center justify-center px-6 md:px-32 relative"
          >
            <div className="absolute inset-8 md:inset-20 border border-gold/10 pointer-events-none" />
            <div className="max-w-3xl text-center">
              <h2 className="font-cinzel text-4xl md:text-8xl gold-gradient-text mb-6 md:mb-10 uppercase tracking-tighter sm:tracking-normal">
                {panel.title}
              </h2>
              <p className="font-jost text-base md:text-2xl text-cream/60 leading-relaxed font-light px-4">
                {panel.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
