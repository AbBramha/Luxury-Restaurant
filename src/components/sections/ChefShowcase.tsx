"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ChefShowcase() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax text
      gsap.to(textRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Video scale parallax effect
      gsap.to(videoRef.current, {
        scale: 1.25,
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
      ref={container}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-32 w-full"
    >
      {/* Background Video at 100% visibility (No dark overlays) - Zoomed to 1.08 */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.08]"
        >
          <source src="/Videos/Cinematic_kitchen_loop_flames_dance.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Floating editorial text card matching the philosophy and signature dishes layout */}
      <div className="container relative z-10 mx-auto px-6 lg:px-12">
        <div
          ref={textRef}
          className="max-w-4xl mx-auto text-center p-8 sm:p-12 md:p-16 rounded-3xl bg-black/65 border border-primary/15 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        >
          <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.4em] mb-8 block font-medium">
            The Kitchen
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight mb-8 leading-[1.2] text-white tracking-tight">
            Precision in Every Flame.
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed mb-10">
            Witness the ballet of high-heat cooking and meticulous plating. A theatre where raw elements are transformed into Michelin-star masterpieces.
          </p>
          <div className="flex flex-col items-center">
            <div className="w-[1px] h-16 sm:h-20 bg-primary/45 mb-6" />
            <p className="text-xs sm:text-sm text-foreground/60 uppercase tracking-[0.3em] font-medium">
              Live Cooking Theatre
            </p>
          </div>
        </div>
      </div>

      {/* Exquisite golden laser-thin bottom divider (Fades out beautifully to transparent on left/right) */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20 shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
    </section>
  );
}

