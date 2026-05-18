"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOP_DISHES = [
  {
    name: "Imperial Gold Duck Confit",
    desc: "Slow-rendered duck confit finished with gold leaf, served atop silky root vegetable purée, wild mushrooms, and seasonal floral garnishes.",
    price: "$450",
    label: "Signature",
    image: "/Images/dish image 1.jpeg",
  },
  {
    name: "A5 Wagyu Noir Experience",
    desc: "Premium A5 Wagyu seared to perfection with roasted asparagus, truffle potato purée, and rich black garlic reduction, finished with edible gold.",
    price: "$850",
    label: "Reserve Required",
    image: "/Images/wagyu tenderloin dish.jpeg",
  },
  {
    name: "Saffron Truffle Linguine Royale",
    desc: "Handcrafted linguine folded through a saffron cream emulsion, crowned with butter-poached lobster, shaved black truffle, and aged parmesan crisp.",
    price: "$320",
    label: "Chef Recommendation",
    image: "/Images/saffron truffle linguine dish.jpeg",
  },
];

const LUXURY_CARDS = [
  {
    name: "Hokkaido Scallop Crudo",
    desc: "Yuzu kosho, finger lime, shiso oil.",
    price: "$120",
    label: "Seasonal",
  },
  {
    name: "Foie Gras Parfait",
    desc: "Fig compote, toasted brioche, aged balsamic.",
    price: "$145",
  },
  {
    name: "Wild Turbot",
    desc: "Champagne velouté, white asparagus, sea bean.",
    price: "$210",
    label: "Signature",
  },
  {
    name: "Dry-Aged Duck Breast",
    desc: "Cherry jus, endive, spiced pistachio.",
    price: "$180",
  },
  {
    name: "Truffle Risotto",
    desc: "Acquerello rice, alba white truffle, parmesan 36 months.",
    price: "$280",
    label: "Seasonal",
  },
  {
    name: "Valrhona Chocolate Soufflé",
    desc: "Madagascar vanilla bean ice cream, gold dust.",
    price: "$95",
  },
  {
    name: "Artisan Cheese Trolley",
    desc: "Selection of raw milk cheeses, honeycomb, quince.",
    price: "$110",
  },
];

export default function Menu() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".dish-card").forEach((el: any) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-12 lg:py-16 bg-background relative overflow-hidden" id="menu">
      
      {/* Opulent Architectural Horizontal Collage Background (100% Opacity, fully visible) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none flex flex-col">
        
        {/* Band 1 - Flooring 1 */}
        <div className="relative w-full h-[20%] border-b border-primary/20 overflow-hidden bg-muted/20">
          <img
            src="/Images/restaurant floorings 1.jpeg"
            alt="Flooring texture 1"
            className="w-full h-full object-cover scale-[1.02]"
          />
        </div>
        
        {/* Band 2 - Flooring 2 */}
        <div className="relative w-full h-[20%] border-b border-primary/20 overflow-hidden bg-muted/20">
          <img
            src="/Images/restaurant floorings 2.jpeg"
            alt="Flooring texture 2"
            className="w-full h-full object-cover scale-[1.02]"
          />
        </div>

        {/* Band 3 - Flooring 3 */}
        <div className="relative w-full h-[20%] border-b border-primary/20 overflow-hidden bg-muted/20">
          <img
            src="/Images/restaurant floorings 3.jpeg"
            alt="Flooring texture 3"
            className="w-full h-full object-cover scale-[1.02]"
          />
        </div>

        {/* Band 4 - Flooring 4 */}
        <div className="relative w-full h-[20%] border-b border-primary/20 overflow-hidden bg-muted/20">
          <img
            src="/Images/restaurant floorings 4.jpeg"
            alt="Flooring texture 4"
            className="w-full h-full object-cover scale-[1.02]"
          />
        </div>

        {/* Band 5 - Flooring 5 */}
        <div className="relative w-full h-[20%] overflow-hidden bg-muted/20">
          <img
            src="/Images/restaurant floorings 5.jpeg"
            alt="Flooring texture 5"
            className="w-full h-full object-cover scale-[1.02]"
          />
        </div>

      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-12 w-full">
        {/* Giant Floating Glassmorphic Menu Card for high contrast and luxury theme */}
        <div className="max-w-6xl mx-auto p-6 sm:p-12 md:p-16 rounded-3xl bg-black/65 border border-primary/15 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.4em] mb-6 block font-medium">
              The Collection
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.15] text-white tracking-tight">
              A Symphony of <br />
              Taste & Texture.
            </h2>
          </div>

          {/* Top 3 Dishes */}
          <div className="flex flex-col space-y-20 mb-24">
            {TOP_DISHES.map((dish, idx) => (
              <div
                key={idx}
                className={cn(
                  "dish-card flex flex-col md:flex-row items-center gap-8 lg:gap-16 group pb-12 border-b border-white/5 last:border-0 last:pb-0",
                  idx % 2 !== 0 && "md:flex-row-reverse"
                )}
              >
                {/* Gold rimmed image container */}
                <div className="w-full md:w-1/2 overflow-hidden aspect-[4/3] relative rounded-2xl border border-primary/10">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute top-6 left-6 z-20">
                    <span className="bg-background/80 backdrop-blur-md border border-primary/20 px-4 py-2 text-[10px] uppercase tracking-widest text-primary font-medium">
                      {dish.label}
                    </span>
                  </div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center px-2">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl md:text-3xl font-light text-white group-hover:text-primary transition-colors duration-300">
                      {dish.name}
                    </h3>
                    <span className="text-xl md:text-2xl font-light text-primary">{dish.price}</span>
                  </div>
                  <div className="w-full h-[1px] bg-primary/20 mb-6" />
                  <p className="text-foreground/70 font-light text-base leading-relaxed mb-8">
                    {dish.desc}
                  </p>
                  <button className="self-start uppercase text-xs tracking-widest border-b border-primary text-primary pb-1 hover:text-white hover:border-white transition-colors duration-300 font-medium">
                    Add Pairing +$150
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Remaining 7 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 max-w-5xl mx-auto pt-12 border-t border-primary/20">
            {LUXURY_CARDS.map((dish, idx) => (
              <div key={idx} className="dish-card group border-b border-white/5 pb-6 last:border-0 md:even:border-l md:even:border-white/5 md:even:pl-8">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-lg md:text-xl font-light text-white group-hover:text-primary transition-colors duration-300">
                      {dish.name}
                    </h4>
                    {dish.label && (
                      <span className="text-primary text-[9px] uppercase tracking-[0.2em] font-medium mt-1 block">
                        • {dish.label}
                      </span>
                    )}
                  </div>
                  <span className="text-base md:text-lg font-light text-primary">{dish.price}</span>
                </div>
                <p className="text-foreground/50 text-sm font-light mt-4 leading-relaxed">
                  {dish.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
