import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-20 bg-bg border-t border-gold/10 px-6 text-center">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex justify-center">
          <img src="/logo.png" alt="Ambica Jewellers" className="h-20 w-auto" style={{ clipPath: "inset(3%)" }} />
        </div>
        
        <nav className="flex flex-wrap justify-center gap-10 mb-12">
          {["Privacy", "Terms", "Wholesale", "Instagram", "Facebook"].map((item) => (
            <Link 
              key={item} 
              href="#" 
              className="text-[0.7rem] uppercase tracking-[0.2em] text-cream/40 hover:text-gold transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>
        
        <p className="font-cormorant italic text-2xl text-cream/60 mb-12">
          Fine Designer Jewellery · Sri Ganganagar, Rajasthan
        </p>
        
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-8" />
        
        <p className="text-[0.6rem] tracking-[0.3em] text-cream/20 uppercase">
          &copy; 2024 Ambica Jewellers. Crafted for Eternity.
        </p>
      </div>
    </footer>
  );
}
