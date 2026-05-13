"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setLoading(false),
    });

    tl.to(".loader-logo", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.5,
    })
    .to(".loader-line", {
      width: "180px",
      duration: 1.5,
      ease: "power2.inOut",
    }, "-=0.5")
    .to("#loader-bg", {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut",
      delay: 0.2,
    });
  }, []);

  if (!loading) return null;

  return (
    <div 
      id="loader-bg"
      className="fixed inset-0 bg-bg z-[10000] flex items-center justify-center overflow-hidden"
    >
      <div className="text-center">
        <div className="loader-logo opacity-0 translate-y-8 mb-4">
          <img src="/logo.png" alt="Ambica Jewellers" className="h-20 w-auto mx-auto" style={{ clipPath: "inset(3%)" }} />
        </div>
        <div className="loader-line h-px bg-gold mx-auto w-0" />
      </div>
    </div>
  );
}
