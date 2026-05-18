"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Reservation() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax text
      gsap.to(textRef.current, {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Background image scale parallax effect
      gsap.to(bgRef.current, {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reservations"
      ref={container}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-32 w-full"
    >
      {/* Immersive background image (luxury interior 2.jpeg) at 100% visibility - Zoomed to 1.08 with scroll scale */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none select-none">
        <img
          ref={bgRef}
          src="/Images/luxury interior 2.jpeg"
          alt="Luxury Restaurant Interior"
          className="w-full h-full object-cover scale-[1.08]"
        />
      </div>
      
      {/* Floating editorial text card matching the other luxury sections */}
      <div className="container relative z-10 mx-auto px-6 lg:px-12">
        <div
          ref={textRef}
          className="max-w-4xl mx-auto text-center p-8 sm:p-12 md:p-16 rounded-3xl bg-black/65 border border-primary/15 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col items-center"
        >
          <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.4em] mb-8 block font-medium">
            Join Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight mb-8 leading-[1.2] text-white tracking-tight">
            Reserve An <br className="hidden md:block" />
            <span className="italic text-primary">Extraordinary</span> Evening.
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed mb-10">
            Reservations open 60 days in advance. For exclusive private dining requests, please contact our concierge directly.
          </p>
          
          <button className="px-10 py-4 bg-primary text-background font-semibold tracking-widest uppercase text-xs hover:bg-white hover:text-black transition-colors duration-500 flex items-center gap-4 group rounded-full">
            Begin Reservation
            <div className="w-6 h-[1px] bg-background group-hover:w-10 group-hover:bg-black transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Decorative vertical top line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-gradient-to-b from-primary/50 to-transparent z-10" />

      {/* Exquisite golden laser-thin bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20 shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
    </section>
  );
}
