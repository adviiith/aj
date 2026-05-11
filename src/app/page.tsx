import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Collections from "@/components/Collections";
import HorizontalScroll from "@/components/HorizontalScroll";
import Wholesale from "@/components/Wholesale";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-bg">
      <CustomCursor />
      <Preloader />
      <Navbar />
      
      <Hero />
      <Marquee />
      <About />
      <Collections />
      <HorizontalScroll />
      <Wholesale />
      <WhyChooseUs />
      
      {/* Signature Statement Section */}
      <section className="py-64 bg-bg text-center px-6">
        <p className="font-cormorant italic text-4xl md:text-6xl text-cream/30 hover:text-cream/100 transition-opacity duration-1000 ease-in-out cursor-none">
          &quot;A woman who wears gold wears her story.&quot;
        </p>
      </section>

      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
