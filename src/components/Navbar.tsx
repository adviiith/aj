"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-10 py-6 md:py-8",
        scrolled ? "py-4 bg-bg/80 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="Ambica Jewellers" width={120} height={48} className="h-10 w-auto" style={{ clipPath: "inset(3%)" }} />
        </Link>
        <div className="hidden md:flex gap-10">
          {["Collections", "Wholesale", "The Craft", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-[0.7rem] uppercase tracking-[0.2em] text-cream hover:text-gold transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
        <Link 
          href="#contact" 
          className="px-6 py-2 border border-gold text-gold text-[0.7rem] uppercase tracking-widest hover:bg-gold hover:text-bg transition-all duration-400"
        >
          Enquire
        </Link>
      </div>
    </nav>
  );
}
