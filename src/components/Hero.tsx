"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const necklaceRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Canvas Bokeh Effect
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);
    resize();

    const init = () => {
      particles = [];
      for (let i = 0; i < 60; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 4 + 1,
          speedX: Math.random() * 0.4 - 0.2,
          speedY: Math.random() * 0.4 - 0.2,
          opacity: Math.random() * 0.5,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          p.x = Math.random() * canvas.width;
          p.y = Math.random() * canvas.height;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity})`;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };

    init();
    animate();

    // Parallax Effect
    const handleParallax = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;
      gsap.to(necklaceRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleParallax);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleParallax);
    };
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-bg">
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
      
      <div className="relative z-10 text-center px-4 pt-20">
        <div className="mb-8 relative inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            ref={necklaceRef}
            src="/1.png" 
            alt="Ambica Signature Necklace" 
            className="w-[280px] md:w-[450px] lg:w-[500px] h-auto drop-shadow-[0_0_50px_rgba(201,168,76,0.25)] animate-float"
          />
        </div>

        <h1 className="font-cinzel text-3xl sm:text-4xl md:text-7xl lg:text-8xl text-cream leading-[1.2] mb-6 font-normal">
          IN EVERY SPARKLE, <br />
          <span className="font-cormorant italic font-light lowercase text-5xl sm:text-6xl md:text-8xl block mt-2">
            there&apos;s a reflection of her love.
          </span>
        </h1>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
          <a 
            href="#collections" 
            className="px-8 py-4 bg-gold text-bg uppercase tracking-[0.2em] text-[0.75rem] hover:bg-white transition-all duration-500 w-full sm:w-auto"
          >
            Explore Collections
          </a>
          <a 
            href="#wholesale" 
            className="px-8 py-4 border border-gold text-gold uppercase tracking-[0.2em] text-[0.75rem] hover:bg-gold hover:text-bg transition-all duration-500 w-full sm:w-auto"
          >
            Wholesale Enquiry
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
        <div className="w-px h-16 bg-gradient-to-b from-gold to-transparent" />
        <span className="text-[0.6rem] tracking-[0.5em] text-gold uppercase">Scroll</span>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
