import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ 
  subsets: ["latin"], 
  variable: "--font-cinzel",
  weight: ["400", "700"] 
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  variable: "--font-cormorant",
  weight: ["300", "500"],
  style: ["italic", "normal"]
});

const jost = Jost({ 
  subsets: ["latin"], 
  variable: "--font-jost",
  weight: ["300", "400", "700"] 
});

export const metadata: Metadata = {
  title: "Ambica Jewellers | Fine Designer Jewellery",
  description: "Retail & Wholesale distributor based in Sri Ganganagar, Rajasthan. Experience opulent Indian craftsmanship.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${jost.variable} scroll-smooth`}>
      <body className="antialiased">
        <div className="film-grain" />
        {children}
      </body>
    </html>
  );
}
