"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EXPERIENCES = [
  {
    title: "Luxury Dining",
    video: "/Videos/Luxury_dining_room_loop.mp4",
    desc: "Intimate elegance for your most exclusive gatherings.",
  },
  {
    title: "Rooftop Evenings",
    video: "/Videos/Luxury_rooftop_dining_animation.mp4",
    desc: "Dine under the stars with breathtaking city views.",
  },
  {
    title: "Wine Collection",
    video: "/Videos/Luxury_bar_animation_bartender.mp4",
    desc: "Curated vintages from the world's finest estates.",
  },
  {
    title: "VIP Experiences",
    video: "/Videos/Infinite_cinematic_loop.mp4",
    desc: "Bespoke service tailored to your absolute desires.",
  },
];

export default function Experiences() {
  const container = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current?.children as unknown as Element[],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 70%",
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-12 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-medium">
              Curated Moments
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.1] text-white">
              Unforgettable <br />
              Experiences.
            </h2>
          </div>
          <button className="mt-8 md:mt-0 pb-2 border-b border-primary/45 text-primary uppercase tracking-[0.2em] text-xs hover:text-white hover:border-white transition-colors duration-300 font-medium">
            View All Experiences
          </button>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden mb-6 rounded-3xl border border-primary/10">
                {/* Thin glassmorphic layer */}
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors duration-700 z-10" />
                
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                >
                  <source src={exp.video} type="video/mp4" />
                </video>
              </div>
              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-2xl font-light mb-2 text-white group-hover:text-primary transition-colors duration-300">
                    {exp.title}
                  </h3>
                  <p className="text-foreground/60 text-sm font-light leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-background transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 text-primary group-hover:text-background" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
